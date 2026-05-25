import { expoClient } from "@better-auth/expo/client";
import type { auth } from "@{{APP_NAME_LOWER}}/auth";
import { env } from "@{{APP_NAME_LOWER}}/env/mobile";
import {
	inferAdditionalFields,
	usernameClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
	baseURL: env.EXPO_PUBLIC_SERVER_URL,
	fetchOptions: {
		credentials: "include",
	},
	plugins: [
		expoClient({
			scheme: Constants.expoConfig?.scheme as string,
			storagePrefix: Constants.expoConfig?.scheme as string,
			storage: SecureStore,
		}),
		inferAdditionalFields<typeof auth>(),
		usernameClient(),
	],
});
