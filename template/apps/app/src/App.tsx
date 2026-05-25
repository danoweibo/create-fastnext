import { useState } from "react";

const SERVER_URL = import.meta.env.VITE_SERVER_URL as string;

const TITLE_TEXT = `███████╗ █████╗ ███████╗████████╗███╗   ██╗███████╗██╗  ██╗████████╗
██╔════╝██╔══██╗██╔════╝╚══██╔══╝████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝
█████╗  ███████║███████╗   ██║   ██╔██╗ ██║█████╗   ╚███╔╝    ██║   
██╔══╝  ██╔══██║╚════██║   ██║   ██║╚██╗██║██╔══╝   ██╔██╗    ██║   
██║     ██║  ██║███████║   ██║   ██║ ╚████║███████╗██╔╝ ██╗   ██║   
╚═╝     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  `;

async function apiFetch(path: string) {
	const response = await fetch(`${SERVER_URL}${path}`);
	return response.json();
}

type Result = Record<string, unknown> | null;

function App() {
	const [result, setResult] = useState<Result>(null);
	const [loading, setLoading] = useState(false);

	const handleRead = async () => {
		setLoading(true);
		const data = await apiFetch("/api/test/items");
		setResult(data);
		setLoading(false);
	};

	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-foreground">
			<div className="w-full max-w-lg space-y-6">
				<pre
					className="overflow-x-auto whitespace-pre text-foreground leading-tight"
					style={{ fontFamily: "monospace", fontSize: "0.75rem" }}
				>
					{TITLE_TEXT}
				</pre>

				<div>
					<h1 className="font-bold text-3xl">Single Page App</h1>
					<p className="mt-1 text-foreground/60 text-sm">
						Public endpoint — no authentication required.
					</p>
				</div>

				<div className="space-y-3 rounded-xl border border-foreground/10 p-5">
					<h3 className="font-medium">GET /api/test/items</h3>
					<p className="text-foreground/60 text-sm">
						Accessible by anyone, including unauthenticated users.
					</p>
					<button
						type="button"
						onClick={handleRead}
						disabled={loading}
						className="rounded-full bg-foreground px-6 py-2 font-medium text-background text-sm transition-colors hover:bg-foreground/80 disabled:opacity-50"
					>
						{loading ? "Fetching..." : "Fetch Items"}
					</button>
					{result && (
						<pre className="mt-2 overflow-x-auto rounded-lg bg-foreground/5 p-3 text-xs">
							{JSON.stringify(result, null, 2)}
						</pre>
					)}
				</div>
			</div>
		</div>
	);
}

export default App;
