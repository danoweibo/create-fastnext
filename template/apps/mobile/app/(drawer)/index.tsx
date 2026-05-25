import { router } from "expo-router";
import { Card } from "heroui-native";
import { Pressable, Text, View } from "react-native";

import { Container } from "@/components/container";
import { authClient } from "@/lib/auth";

export default function Home() {
	const { data: session } = authClient.useSession();
	const user = session?.user;

	return (
		<Container className="p-6">
			<View className="mb-6 py-4">
				<Text className="mb-1 font-bold text-4xl text-foreground">
					Welcome back
				</Text>
				{user?.name && (
					<Text className="text-base text-muted">{user.name}</Text>
				)}
			</View>

			<Card variant="secondary" className="mb-6 p-4">
				<Card.Title className="mb-4 text-lg">Account</Card.Title>
				<View className="gap-3">
					<View className="flex-row items-center justify-between">
						<Text className="text-muted text-sm">Name</Text>
						<Text className="font-medium text-foreground text-sm">
							{user?.name}
						</Text>
					</View>
					<View className="flex-row items-center justify-between">
						<Text className="text-muted text-sm">Username</Text>
						<Text className="font-medium text-foreground text-sm">
							@{user?.username}
						</Text>
					</View>
					<View className="flex-row items-center justify-between">
						<Text className="text-muted text-sm">Email</Text>
						<Text className="font-medium text-foreground text-sm">
							{user?.email}
						</Text>
					</View>
				</View>
			</Card>

			<Pressable
				className="rounded-lg bg-danger px-4 py-3 active:opacity-70"
				onPress={() => {
					authClient.signOut({
						fetchOptions: {
							onSuccess: () => {
								router.replace("/(auth)/signin");
							},
						},
					});
				}}
			>
				<Text className="text-center font-medium text-foreground">
					Sign Out
				</Text>
			</Pressable>
		</Container>
	);
}
