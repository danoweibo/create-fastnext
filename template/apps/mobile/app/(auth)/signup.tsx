import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { Container } from "@/components/container";
import { SignUp } from "@/components/sign-up";
import { authClient } from "@/lib/auth";

export default function SignUpScreen() {
	const { data: session } = authClient.useSession();

	if (session?.user) {
		router.replace("/(drawer)");
		return null;
	}

	return (
		<Container>
			<ScrollView
				contentContainerClassName="flex-grow justify-center p-6"
				keyboardShouldPersistTaps="handled"
			>
				<View className="mb-8">
					<Text className="font-bold text-4xl text-foreground">{{APP_NAME}}</Text>
					<Text className="mt-2 text-muted text-sm">Create your account</Text>
				</View>

				<SignUp />

				<View className="mt-4 flex-row items-center justify-center gap-1">
					<Text className="text-muted text-sm">Already have an account?</Text>
					<Text
						className="font-medium text-foreground text-sm underline"
						onPress={() => router.push("/(auth)/signin")}
					>
						Sign In
					</Text>
				</View>
			</ScrollView>
		</Container>
	);
}
