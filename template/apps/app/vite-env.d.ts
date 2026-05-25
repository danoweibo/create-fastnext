/// <reference types="vite/client" />
/** biome-ignore-all lint/correctness/noUnusedVariables: false positive */

interface ImportMetaEnv {
	readonly VITE_SERVER_URL: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
