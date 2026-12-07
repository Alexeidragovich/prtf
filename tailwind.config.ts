import type { Config } from "tailwindcss";
export default { content:["./src/**/*.{ts,tsx}"], theme:{extend:{colors:{bg:"#0A0A0A",accent:"#00FF88",cyan:"#00D4FF",ink:"#E5E5E5",panel:"#111413"},fontFamily:{sans:["var(--font-inter)"],mono:["var(--font-mono)"]}}}, plugins:[] } satisfies Config;
