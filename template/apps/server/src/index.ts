import fastifyCors from "@fastify/cors";
import { auth } from "@{{APP_NAME_LOWER}}/auth";
import { env } from "@{{APP_NAME_LOWER}}/env/server";
import Fastify, { type FastifyRequest } from "fastify";

const fastify = Fastify({ logger: true });

fastify.register(fastifyCors, {
	origin: env.CORS_ORIGIN,
	methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
	credentials: true,
	maxAge: 86400,
});

// ─── Auth session helper ──────────────────────────────────────────────────────

async function getSession(request: FastifyRequest) {
	const url = new URL(
		"/api/auth/get-session",
		`http://${request.headers.host}`,
	);
	const headers = new Headers();
	for (const [key, value] of Object.entries(request.headers)) {
		if (value) headers.append(key, value.toString());
	}
	const req = new Request(url.toString(), { headers });
	const response = await auth.handler(req);
	if (!response.ok) return null;
	const data = (await response.json()) as { user?: { role?: string } } | null;
	return data;
}

// ─── Auth handler ─────────────────────────────────────────────────────────────

fastify.route({
	method: ["GET", "POST"],
	url: "/api/auth/*",
	async handler(request, reply) {
		try {
			const url = new URL(request.url, `http://${request.headers.host}`);
			const headers = new Headers();
			for (const [key, value] of Object.entries(request.headers)) {
				if (value) headers.append(key, value.toString());
			}
			const req = new Request(url.toString(), {
				method: request.method,
				headers,
				body: request.body ? JSON.stringify(request.body) : undefined,
			});
			const response = await auth.handler(req);
			reply.status(response.status);
			for (const [key, value] of response.headers.entries()) {
				reply.header(key, value);
			}
			reply.send(response.body ? await response.text() : null);
		} catch (error) {
			fastify.log.error({ err: error }, "Authentication Error:");
			reply.status(500).send({
				error: "Internal authentication error",
				code: "AUTH_FAILURE",
			});
		}
	},
});

// ─── /api/test/* — public ─────────────────────────────────────────────────────

fastify.get("/api/test/items", async (_request, reply) => {
	reply.send({ items: [{ id: 1, name: "Sample Item" }] });
});

// ─── /api/testuser/* — authenticated users ────────────────────────────────────

fastify.post("/api/testuser/create", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	reply
		.status(201)
		.send({ message: "User resource created", data: request.body });
});

fastify.get("/api/testuser/read", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	reply.send({ message: "User resource", data: { id: 1, value: "hello" } });
});

fastify.put("/api/testuser/update", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	reply.send({ message: "User resource updated", data: request.body });
});

fastify.delete("/api/testuser/delete", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	reply.send({ message: "User resource deleted" });
});

// ─── /api/testadmin/* — admin only ───────────────────────────────────────────

fastify.post("/api/testadmin/create", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	if (session.user.role !== "admin")
		return reply.status(403).send({ error: "Forbidden" });
	reply
		.status(201)
		.send({ message: "Admin resource created", data: request.body });
});

fastify.get("/api/testadmin/read", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	if (session.user.role !== "admin")
		return reply.status(403).send({ error: "Forbidden" });
	reply.send({
		message: "Admin resource",
		data: { id: 1, value: "admin-only data" },
	});
});

fastify.put("/api/testadmin/update", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	if (session.user.role !== "admin")
		return reply.status(403).send({ error: "Forbidden" });
	reply.send({ message: "Admin resource updated", data: request.body });
});

fastify.delete("/api/testadmin/delete", async (request, reply) => {
	const session = await getSession(request);
	if (!session?.user) return reply.status(401).send({ error: "Unauthorized" });
	if (session.user.role !== "admin")
		return reply.status(403).send({ error: "Forbidden" });
	reply.send({ message: "Admin resource deleted" });
});

// ─── Health check ─────────────────────────────────────────────────────────────

fastify.get("/", async () => "OK");

// ─── Start ────────────────────────────────────────────────────────────────────

fastify.listen({ port: env.PORT, host: "0.0.0.0" }, (err) => {
	if (err) {
		fastify.log.error(err);
		process.exit(1);
	}
	fastify.log.info(`Server running on port ${env.PORT}`);
});
