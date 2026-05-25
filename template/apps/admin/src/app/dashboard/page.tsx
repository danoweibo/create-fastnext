import { betterFetch } from "@better-fetch/fetch";
import { env } from "@{{APP_NAME_LOWER}}/env/admin";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import type { authClient } from "@/lib/auth";
import Dashboard from "./dashboard";

export default async function DashboardPage() {
	const headersList = await headers();

	const { data: session } = await betterFetch<typeof authClient.$Infer.Session>(
		"/api/auth/get-session",
		{
			baseURL: env.NEXT_PUBLIC_SERVER_URL,
			headers: {
				cookie: headersList.get("cookie") ?? "",
			},
		},
	);

	if (!session?.user) {
		redirect("/login");
	}

	return <Dashboard session={session} />;
}
