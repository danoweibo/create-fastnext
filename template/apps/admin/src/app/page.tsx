import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth";

const TITLE_TEXT = `
███████╗ █████╗ ███████╗████████╗███╗   ██╗███████╗██╗  ██╗████████╗
██╔════╝██╔══██╗██╔════╝╚══██╔══╝████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝
█████╗  ███████║███████╗   ██║   ██╔██╗ ██║█████╗   ╚███╔╝    ██║   
██╔══╝  ██╔══██║╚════██║   ██║   ██║╚██╗██║██╔══╝   ██╔██╗    ██║   
██║     ██║  ██║███████║   ██║   ██║ ╚████║███████╗██╔╝ ██╗   ██║   
╚═╝     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  
`;

export default async function Home() {
	const { data: session } = await authClient.getSession({
		fetchOptions: { headers: await headers() },
	});

	if (session?.user) {
		redirect("/dashboard");
	}

	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
			<pre
				className="mb-8 overflow-x-auto whitespace-pre text-foreground leading-tight"
				style={{ fontFamily: "monospace", fontSize: "0.75rem" }}
			>
				{TITLE_TEXT}
			</pre>
			<main className="flex flex-col items-center gap-6 text-center">
				<p className="max-w-sm text-foreground/60 text-lg">
					<code className="rounded-md border bg-background px-1 py-0.5 text-foreground text-sm dark:bg-foreground dark:text-background">
						admin
					</code>{" "}
					route, with only signin.
				</p>
				<div className="flex gap-3">
					<Link
						href="/signin"
						className="flex h-10 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background text-sm transition-colors hover:bg-foreground/80"
					>
						Continue
					</Link>
				</div>
			</main>
		</div>
	);
}
