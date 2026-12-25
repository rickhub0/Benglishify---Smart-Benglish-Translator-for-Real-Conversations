import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
export default defineConfig({plugins:[cloudflare()],publicDir:false,build:{outDir:".cf-build",emptyOutDir:true}});
