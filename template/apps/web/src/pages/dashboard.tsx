import { Button } from "@{{APP_NAME_LOWER}}/ui/components/button";
import { Input } from "@{{APP_NAME_LOWER}}/ui/components/input";
import { Label } from "@{{APP_NAME_LOWER}}/ui/components/label";
import { useState } from "react";

import { authClient } from "@/lib/auth";

async function apiFetch(path: string, options?: RequestInit) {
	const response = await fetch(path, {
		credentials: "include",
		headers: { "Content-Type": "application/json" },
		...options,
	});
	return response.json();
}

type Result = Record<string, unknown> | null;

export default function DashboardPage() {
	const { data: session, isPending } = authClient.useSession();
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
		const data = await apiFetch("/api/testuser/create", {
			method: "POST",
			body: JSON.stringify({ name: createValue }),
		});
		setResult("create", data);
		setLoad("create", false);
	};

	const handleRead = async () => {
		setLoad("read", true);
		const data = await apiFetch("/api/testuser/read");
		setResult("read", data);
		setLoad("read", false);
	};

	const handleUpdate = async () => {
		setLoad("update", true);
		const data = await apiFetch("/api/testuser/update", {
			method: "PUT",
			body: JSON.stringify({ name: updateValue }),
		});
		setResult("update", data);
		setLoad("update", false);
	};

	const handleDelete = async () => {
		setLoad("delete", true);
		const data = await apiFetch("/api/testuser/delete", {
			method: "DELETE",
		});
		setResult("delete", data);
		setLoad("delete", false);
	};

	if (isPending) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-background">
				<p className="text-foreground/60 text-sm">Loading...</p>
			</div>
		);
	}

	const user = session?.user;

	return (
		<div className="min-h-screen bg-background">
			<header className="border-foreground/10 border-b px-6 py-4">
				<div className="mx-auto flex max-w-3xl items-center justify-between">
					<h1 className="font-bold text-xl">Dashboard</h1>
					<div className="flex items-center gap-4">
						<span className="text-foreground/60 text-sm">{user?.email}</span>
						<Button
							variant="outline"
							onClick={() =>
								authClient.signOut({
									fetchOptions: {
										onSuccess: () => {
											void window.location.replace("/");
										},
									},
								})
							}
						>
							Sign Out
						</Button>
					</div>
				</div>
			</header>

			<main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
				{/* User info */}
				<div className="divide-y divide-foreground/10 rounded-xl border border-foreground/10">
					<div className="flex items-center justify-between px-5 py-4">
						<span className="text-foreground/60 text-sm">Full Name</span>
						<span className="font-medium text-sm">{user?.name}</span>
					</div>
					<div className="flex items-center justify-between px-5 py-4">
						<span className="text-foreground/60 text-sm">Username</span>
						<span className="font-medium text-sm">@{user?.username}</span>
					</div>
					<div className="flex items-center justify-between px-5 py-4">
						<span className="text-foreground/60 text-sm">Email</span>
						<span className="font-medium text-sm">{user?.email}</span>
					</div>
					<div className="flex items-center justify-between px-5 py-4">
						<span className="text-foreground/60 text-sm">Email Verified</span>
						<span
							className={`font-medium text-sm ${user?.emailVerified ? "text-green-600" : "text-red-500"}`}
						>
							{user?.emailVerified ? "Verified" : "Not Verified"}
						</span>
					</div>
					<div className="flex items-center justify-between px-5 py-4">
						<span className="text-foreground/60 text-sm">Member Since</span>
						<span className="font-medium text-sm">
							{user?.createdAt
								? new Date(user.createdAt).toLocaleDateString("en-US", {
										year: "numeric",
										month: "long",
										day: "numeric",
									})
								: "—"}
						</span>
					</div>
				</div>

				<div>
					<h2 className="font-semibold text-2xl">Test User API</h2>
					<p className="mt-1 text-foreground/60 text-sm">
						These endpoints are accessible by any authenticated user.
					</p>
				</div>

				{/* CREATE */}
				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">POST /api/testuser/create</h3>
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
					<h3 className="font-medium">GET /api/testuser/read</h3>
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
					<h3 className="font-medium">PUT /api/testuser/update</h3>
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
					<h3 className="font-medium">DELETE /api/testuser/delete</h3>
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
