"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@{{APP_NAME_LOWER}}/ui/components/button";
import { Input } from "@{{APP_NAME_LOWER}}/ui/components/input";
import { Label } from "@{{APP_NAME_LOWER}}/ui/components/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import z from "zod";

import { authClient } from "@/lib/auth";

export default function SignInPage() {
	const router = useRouter();

	const form = useForm({
		defaultValues: {
			email: "",
			password: "",
		},
		onSubmit: async ({ value }) => {
			await authClient.signIn.email(
				{
					email: value.email,
					password: value.password,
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
				email: z.email("Invalid email address"),
				password: z.string().min(8, "Password must be at least 8 characters"),
			}),
		},
	});

	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="w-full max-w-md p-6">
				<h1 className="mb-6 text-center font-bold text-3xl">Sign In</h1>

				<form
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
						form.handleSubmit();
					}}
					className="space-y-4"
				>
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
									{isSubmitting ? "Signing in..." : "Sign In"}
								</Button>
							</div>
						)}
					</form.Subscribe>
				</form>

				<p className="mt-4 text-center text-foreground/60 text-sm">
					Don't have an account?{" "}
					<Link
						href="/signup"
						className="text-foreground underline underline-offset-4"
					>
						Sign Up
					</Link>
				</p>
			</div>
		</div>
	);
}
