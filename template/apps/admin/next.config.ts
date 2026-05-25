import "@{{APP_NAME_LOWER}}/env/admin";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactCompiler: true,
	async rewrites() {
		return [
			{
				source: "/api/:path*",
				destination: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/:path*`,
			},
		];
	},
};

export default nextConfig;
