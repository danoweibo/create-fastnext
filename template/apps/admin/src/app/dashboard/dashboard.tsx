"use client";

import { Button } from "@{{APP_NAME_LOWER}}/ui/components/button";
import { Input } from "@{{APP_NAME_LOWER}}/ui/components/input";
import { Label } from "@{{APP_NAME_LOWER}}/ui/components/label";
import { useState } from "react";
import type { authClient } from "@/lib/auth";

async function apiFetch(path: string, options?: RequestInit) {
	const response = await fetch(path, {
		credentials: "include",
		headers: { "Content-Type": "application/json" },
		...options,
	});
	return response.json();
}

type Result = Record<string, unknown> | null;

export default function Dashboard({
	session,
}: {
	session: typeof authClient.$Infer.Session;
}) {
	const [createValue, setCreateValue] = useState("");
	const [updateValue, setUpdateValue] = useState("");
	const [results, setResults] = useState<Record<string, Result>>({});
	const [loading, setLoading] = useState<Record<string, boolean>>({});

	const setResult = (key: string, value: Result) =>
		setResults((prev) => ({ ...prev, [key]: value }));

	const setLoad = (key: string, value: boolean) =>
		setLoading((prev) => ({ ...prev, [key]: value }));

	const handleCreate = async () => {
		setLoad("create", true);
		const data = await apiFetch("/api/testadmin/create", {
			method: "POST",
			body: JSON.stringify({ name: createValue }),
		});
		setResult("create", data);
		setLoad("create", false);
	};

	const handleRead = async () => {
		setLoad("read", true);
		const data = await apiFetch("/api/testadmin/read");
		setResult("read", data);
		setLoad("read", false);
	};

	const handleUpdate = async () => {
		setLoad("update", true);
		const data = await apiFetch("/api/testadmin/update", {
			method: "PUT",
			body: JSON.stringify({ name: updateValue }),
		});
		setResult("update", data);
		setLoad("update", false);
	};

	const handleDelete = async () => {
		setLoad("delete", true);
		const data = await apiFetch("/api/testadmin/delete", {
			method: "DELETE",
		});
		setResult("delete", data);
		setLoad("delete", false);
	};

	return (
		<div className="min-h-screen bg-background">
			<header className="border-foreground/10 border-b px-6 py-4">
				<div className="mx-auto flex max-w-3xl items-center justify-between">
					<h1 className="font-bold text-xl">Admin Dashboard</h1>
					<span className="text-foreground/60 text-sm">
						{session.user.email}
					</span>
				</div>
			</header>

			<main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
				<div>
					<h2 className="font-semibold text-2xl">Test Admin API</h2>
					<p className="mt-1 text-foreground/60 text-sm">
						These endpoints are accessible by admins only.
					</p>
				</div>

				{/* CREATE */}
				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">POST /api/testadmin/create</h3>
					<div className="space-y-2">
						<Label>Name</Label>
						<Input
							value={createValue}
							onChange={(e) => setCreateValue(e.target.value)}
							placeholder="Enter a value to create"
						/>
					</div>
					<Button onClick={handleCreate} disabled={loading.create}>
						{loading.create ? "Creating..." : "Create"}
					</Button>
					{results.create && (
						<pre className="mt-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-xs">
							{JSON.stringify(results.create, null, 2)}
						</pre>
					)}
				</div>

				{/* READ */}
				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">GET /api/testadmin/read</h3>
					<Button onClick={handleRead} disabled={loading.read}>
						{loading.read ? "Reading..." : "Read"}
					</Button>
					{results.read && (
						<pre className="mt-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-xs">
							{JSON.stringify(results.read, null, 2)}
						</pre>
					)}
				</div>

				{/* UPDATE */}
				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">PUT /api/testadmin/update</h3>
					<div className="space-y-2">
						<Label>Name</Label>
						<Input
							value={updateValue}
							onChange={(e) => setUpdateValue(e.target.value)}
							placeholder="Enter a value to update"
						/>
					</div>
					<Button onClick={handleUpdate} disabled={loading.update}>
						{loading.update ? "Updating..." : "Update"}
					</Button>
					{results.update && (
						<pre className="mt-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-xs">
							{JSON.stringify(results.update, null, 2)}
						</pre>
					)}
				</div>

				{/* DELETE */}
				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">DELETE /api/testadmin/delete</h3>
					<Button
						variant="destructive"
						onClick={handleDelete}
						disabled={loading.delete}
					>
						{loading.delete ? "Deleting..." : "Delete"}
					</Button>
					{results.delete && (
						<pre className="mt-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-xs">
							{JSON.stringify(results.delete, null, 2)}
						</pre>
					)}
				</div>
			</main>
		</div>
	);
}
