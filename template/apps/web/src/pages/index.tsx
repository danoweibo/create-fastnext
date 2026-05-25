import Link from "next/link";

const TITLE_TEXT = `███████╗ █████╗ ███████╗████████╗███╗   ██╗███████╗██╗  ██╗████████╗
██╔════╝██╔══██╗██╔════╝╚══██╔══╝████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝
█████╗  ███████║███████╗   ██║   ██╔██╗ ██║█████╗   ╚███╔╝    ██║   
██╔══╝  ██╔══██║╚════██║   ██║   ██║╚██╗██║██╔══╝   ██╔██╗    ██║   
██║     ██║  ██║███████║   ██║   ██║ ╚████║███████╗██╔╝ ██╗   ██║   
╚═╝     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  `;

export default function Home() {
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
						web
					</code>{" "}
					route, with signup and signin.
				</p>
				<div className="flex gap-3">
					<Link
						href="/signin"
						className="flex h-10 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background text-sm transition-colors hover:bg-foreground/80"
					>
						Sign In
					</Link>
					<Link
						href="/signup"
						className="flex h-10 items-center justify-center rounded-full border border-foreground/20 px-6 font-medium text-foreground text-sm transition-colors hover:bg-foreground/5"
					>
						Sign Up
					</Link>
				</div>
			</main>
		</div>
	);
}
