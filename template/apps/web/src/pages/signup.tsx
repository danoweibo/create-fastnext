"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@{{APP_NAME_LOWER}}/ui/components/button";
import { Input } from "@{{APP_NAME_LOWER}}/ui/components/input";
import { Label } from "@{{APP_NAME_LOWER}}/ui/components/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import z from "zod";

import { authClient } from "@/lib/auth";

export default function SignUpPage() {
	const router = useRouter();

	const form = useForm({
		defaultValues: {
			name: "",
			username: "",
			email: "",
			password: "",
		},
		onSubmit: async ({ value }) => {
			await authClient.signUp.email(
				{
					name: value.name,
					email: value.email,
					password: value.password,
					username: value.username,
				},
				{
					onSuccess: () => {
						window.location.href = "/dashboard";
					},
					onError: (error) => {
						form.setErrorMap({
							onSubmit: {
								message: error.error.message || error.error.statusText,
							} as never,
						});
					},
				},
			);
		},
		validators: {
			onSubmit: z.object({
				name: z.string().min(2, "Name must be at least 2 characters"),
				username: z
					.string()
					.min(3, "Username must be at least 3 characters")
					.max(20, "Username must be at most 20 characters")
					.regex(
						/^[a-zA-Z0-9_-]+$/,
						"Only letters, numbers, underscores and hyphens",
					),
				email: z.email("Invalid email address"),
				password: z.string().min(8, "Password must be at least 8 characters"),
			}),
		},
	});

	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="w-full max-w-md p-6">
				<h1 className="mb-6 text-center font-bold text-3xl">Create Account</h1>

				<form
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
						form.handleSubmit();
					}}
					className="space-y-4"
				>
					<form.Field name="name">
						{(field) => (
							<div className="space-y-2">
								<Label htmlFor={field.name}>Full Name</Label>
								<Input
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
								/>
								{field.state.meta.errors.map((error) => (
									<p key={error?.message} className="text-red-500 text-sm">
										{error?.message}
									</p>
								))}
							</div>
						)}
					</form.Field>

					<form.Field name="username">
						{(field) => (
							<div className="space-y-2">
								<Label htmlFor={field.name}>Username</Label>
								<Input
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
								/>
								{field.state.meta.errors.map((error) => (
									<p key={error?.message} className="text-red-500 text-sm">
										{error?.message}
									</p>
								))}
							</div>
						)}
					</form.Field>

					<form.Field name="email">
						{(field) => (
							<div className="space-y-2">
								<Label htmlFor={field.name}>Email</Label>
								<Input
									id={field.name}
									name={field.name}
									type="email"
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
								/>
								{field.state.meta.errors.map((error) => (
									<p key={error?.message} className="text-red-500 text-sm">
										{error?.message}
									</p>
								))}
							</div>
						)}
					</form.Field>

					<form.Field name="password">
						{(field) => (
							<div className="space-y-2">
								<Label htmlFor={field.name}>Password</Label>
								<Input
									id={field.name}
									name={field.name}
									type="password"
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
								/>
								{field.state.meta.errors.map((error) => (
									<p key={error?.message} className="text-red-500 text-sm">
										{error?.message}
									</p>
								))}
							</div>
						)}
					</form.Field>

					<form.Subscribe
						selector={(state) => ({
							canSubmit: state.canSubmit,
							isSubmitting: state.isSubmitting,
							errors: state.errors,
						})}
					>
						{({ canSubmit, isSubmitting, errors }) => (
							<div className="space-y-2">
								{errors.length > 0 && (
									<p className="text-red-500 text-sm">{String(errors[0])}</p>
								)}
								<Button
									type="submit"
									className="w-full"
									disabled={!canSubmit || isSubmitting}
								>
									{isSubmitting ? "Creating account..." : "Sign Up"}
								</Button>
							</div>
						)}
					</form.Subscribe>
				</form>

				<p className="mt-4 text-center text-foreground/60 text-sm">
					Already have an account?{" "}
					<Link
						href="/signin"
						className="text-foreground underline underline-offset-4"
					>
						Sign In
					</Link>
				</p>
			</div>
		</div>
	);
}
