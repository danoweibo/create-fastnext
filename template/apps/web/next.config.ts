import "@{{APP_NAME_LOWER}}/env/web";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactCompiler: true,
	reactStrictMode: true,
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
