import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://invalid.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "invalid", { auth: { persistSession: false } });
export type Project = { id:number; title:string; description:string; category:string|null; tech_stack:string[]|null; github_link:string|null; live_link:string|null; is_case_study:boolean };
