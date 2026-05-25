import { env } from "@{{APP_NAME_LOWER}}/env/mobile";
import { Button, Card, Spinner } from "heroui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { Container } from "@/components/container";

type Result = Record<string, unknown> | null;

export default function PublicTab() {
	const [result, setResult] = useState<Result>(null);
	const [loading, setLoading] = useState(false);

	const handleRead = async () => {
		setLoading(true);
		try {
			const response = await fetch(
				`${env.EXPO_PUBLIC_SERVER_URL}/api/test/items`,
			);
			const data = await response.json();
			setResult(data);
		} catch (e) {
			setResult({ error: String(e) });
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container>
			<ScrollView
				contentContainerClassName="p-6 gap-4"
				keyboardShouldPersistTaps="handled"
			>
				<View>
					<Text className="font-bold text-2xl text-foreground">Public API</Text>
					<Text className="mt-1 text-muted text-sm">
						No authentication required.
					</Text>
				</View>

				<Card variant="secondary" className="gap-3 p-4">
					<Card.Title>GET /api/test/items</Card.Title>
					<Text className="text-muted text-sm">
						Accessible by anyone, including unauthenticated users.
					</Text>
					<Button onPress={handleRead} isDisabled={loading}>
						{loading ? (
							<Spinner size="sm" color="default" />
						) : (
							<Button.Label>Fetch Items</Button.Label>
						)}
					</Button>
					{result && (
						<Text
							className="rounded-lg bg-foreground/5 p-3 font-mono text-foreground text-xs"
							selectable
						>
							{JSON.stringify(result, null, 2)}
						</Text>
					)}
				</Card>
			</ScrollView>
		</Container>
	);
}
