import { expo } from "@better-auth/expo";
import { createDb } from "@{{APP_NAME_LOWER}}/db";
import * as schema from "@{{APP_NAME_LOWER}}/db/schema/auth";
import { env } from "@{{APP_NAME_LOWER}}/env/server";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, bearer, openAPI, username } from "better-auth/plugins";

export function createAuth() {
	const db = createDb();

	return betterAuth({
		database: drizzleAdapter(db, {
			provider: "pg",
			schema,
		}),
		trustedOrigins: [
			...env.CORS_ORIGIN,
			"{{APP_NAME_LOWER}}://",
			...(env.NODE_ENV === "development"
				? [
						"exp://",
						"exp://**",
						"exp://192.168.*.*:*/**",
						"http://localhost:8081",
					]
				: []),
		],
		emailAndPassword: {
			enabled: true,
		},
		secret: env.BETTER_AUTH_SECRET,
		baseURL: env.BETTER_AUTH_URL,
		advanced: {
			defaultCookieAttributes: {
				sameSite: "none",
				secure: true,
				httpOnly: true,
			},
			crossSubDomainCookies: {
				enabled: false,
			},
			useSecureCookies: true,
		},
		plugins: [
			expo(),
			username({
				minUsernameLength: 3,
				maxUsernameLength: 20,
				usernameValidator: (username) => {
					const reserved = [
						"admin",
						"administrator",
						"root",
						"system",
						"support",
						"moderator",
					];
					return !reserved.includes(username.toLowerCase());
				},
				displayUsernameValidator: (displayUsername) => {
					return /^[a-zA-Z0-9_-]+$/.test(displayUsername);
				},
				usernameNormalization: (username) => {
					return username.toLowerCase();
				},
			}),
			admin({
				bannedUserMessage:
					"Your account has been suspended due to an outstanding payment. Please resolve your balance to regain access.",
			}),
			openAPI(),
			bearer(),
		],
	});
}

export const auth = createAuth();
export type Auth = typeof auth;
