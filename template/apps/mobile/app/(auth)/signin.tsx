import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { Container } from "@/components/container";
import { SignIn } from "@/components/sign-in";
import { authClient } from "@/lib/auth";

const TITLE_TEXT = `
███████╗ █████╗ ███████╗████████╗███╗   ██╗███████╗██╗  ██╗████████╗
██╔════╝██╔══██╗██╔════╝╚══██╔══╝████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝
█████╗  ███████║███████╗   ██║   ██╔██╗ ██║█████╗   ╚███╔╝    ██║   
██╔══╝  ██╔══██║╚════██║   ██║   ██║╚██╗██║██╔══╝   ██╔██╗    ██║   
██║     ██║  ██║███████║   ██║   ██║ ╚████║███████╗██╔╝ ██╗   ██║   
╚═╝     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  
`;

export default function SignInScreen() {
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
					<Text
						style={{ fontFamily: "monospace", fontSize: 6, lineHeight: 8 }}
						className="text-foreground"
					>
						{TITLE_TEXT}
					</Text>
					<Text className="mt-4 text-muted text-sm">
						Sign in to your account!
					</Text>
				</View>

				<SignIn />

				<View className="mt-4 flex-row items-center justify-center gap-1">
					<Text className="text-muted text-sm">Don't have an account?</Text>
					<Text
						className="font-medium text-foreground text-sm underline"
						onPress={() => router.push("/(auth)/signup")}
					>
						Sign Up
					</Text>
				</View>
			</ScrollView>
		</Container>
	);
}
