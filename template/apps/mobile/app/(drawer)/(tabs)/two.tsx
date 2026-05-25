import { env } from "@{{APP_NAME_LOWER}}/env/mobile";
import { Button, Card, Input, Label, Spinner, TextField } from "heroui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { Container } from "@/components/container";
import { authClient } from "@/lib/auth";

type Result = Record<string, unknown> | null;

async function apiFetch(path: string, options?: RequestInit) {
	const session = await authClient.getSession();
	const token = session?.data?.session?.token;

	const response = await fetch(`${env.EXPO_PUBLIC_SERVER_URL}${path}`, {
		headers: {
			"Content-Type": "application/json",
			...(token && { Authorization: `Bearer ${token}` }),
		},
		...options,
	});
	return response.json();
}

export default function UserApiTab() {
	const { data: session } = authClient.useSession();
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

	return (
		<Container>
			<ScrollView
				contentContainerClassName="p-6 gap-4"
				keyboardShouldPersistTaps="handled"
			>
				<View>
					<Text className="font-bold text-2xl text-foreground">User API</Text>
					<Text className="mt-1 text-muted text-sm">
						Authenticated as {session?.user.email}
					</Text>
				</View>

				{/* CREATE */}
				<Card variant="secondary" className="gap-3 p-4">
					<Card.Title>POST /api/testuser/create</Card.Title>
					<TextField>
						<Label>Name</Label>
						<Input
							value={createValue}
							onChangeText={setCreateValue}
							placeholder="Enter a value"
						/>
					</TextField>
					<Button onPress={handleCreate} isDisabled={loading.create}>
						{loading.create ? (
							<Spinner size="sm" color="default" />
						) : (
							<Button.Label>Create</Button.Label>
						)}
					</Button>
					{results.create && (
						<Text
							className="rounded-lg bg-foreground/5 p-3 font-mono text-foreground text-xs"
							selectable
						>
							{JSON.stringify(results.create, null, 2)}
						</Text>
					)}
				</Card>

				{/* READ */}
				<Card variant="secondary" className="gap-3 p-4">
					<Card.Title>GET /api/testuser/read</Card.Title>
					<Button onPress={handleRead} isDisabled={loading.read}>
						{loading.read ? (
							<Spinner size="sm" color="default" />
						) : (
							<Button.Label>Read</Button.Label>
						)}
					</Button>
					{results.read && (
						<Text
							className="rounded-lg bg-foreground/5 p-3 font-mono text-foreground text-xs"
							selectable
						>
							{JSON.stringify(results.read, null, 2)}
						</Text>
					)}
				</Card>

				{/* UPDATE */}
				<Card variant="secondary" className="gap-3 p-4">
					<Card.Title>PUT /api/testuser/update</Card.Title>
					<TextField>
						<Label>Name</Label>
						<Input
							value={updateValue}
							onChangeText={setUpdateValue}
							placeholder="Enter a value"
						/>
					</TextField>
					<Button onPress={handleUpdate} isDisabled={loading.update}>
						{loading.update ? (
							<Spinner size="sm" color="default" />
						) : (
							<Button.Label>Update</Button.Label>
						)}
					</Button>
					{results.update && (
						<Text
							className="rounded-lg bg-foreground/5 p-3 font-mono text-foreground text-xs"
							selectable
						>
							{JSON.stringify(results.update, null, 2)}
						</Text>
					)}
				</Card>

				{/* DELETE */}
				<Card variant="secondary" className="gap-3 p-4">
					<Card.Title>DELETE /api/testuser/delete</Card.Title>
					<Button
						onPress={handleDelete}
						isDisabled={loading.delete}
						className="bg-red-600 active:bg-red-700"
					>
						{loading.delete ? (
							<Spinner size="sm" color="default" />
						) : (
							<Button.Label>Delete</Button.Label>
						)}
					</Button>
					{results.delete && (
						<Text
							className="rounded-lg bg-foreground/5 p-3 font-mono text-foreground text-xs"
							selectable
						>
							{JSON.stringify(results.delete, null, 2)}
						</Text>
					)}
				</Card>
			</ScrollView>
		</Container>
	);
}
