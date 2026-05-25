import type { auth } from "@{{APP_NAME_LOWER}}/auth";
import { env } from "@{{APP_NAME_LOWER}}/env/admin";
import {
	adminClient,
	inferAdditionalFields,
	usernameClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
	baseURL: env.NEXT_PUBLIC_BASE_URL,
	fetchOptions: {
		credentials: "include",
	},
	plugins: [
		inferAdditionalFields<typeof auth>(),
		adminClient(),
		usernameClient(),
	],
});
