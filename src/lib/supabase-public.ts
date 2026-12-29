export const SUPABASE_URL = "https://qenobhmetbarxepggocx.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_U3jXC6vggzC_bqHJxmAoEA_riJcQh29";
// Public legacy anon JWT is required by the currently JWT-verified public email function.
export const SUPABASE_ANON_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlbm9iaG1ldGJhcnhlcGdnb2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ2Mzk4MzIsImV4cCI6MjExMDIxNTgzMn0.5Qs4Gov3S8CnSolOIGq_KDzUEiGFn8gfDa2xSpEJcvc";

export const supabaseHeaders = {
  apikey: SUPABASE_PUBLISHABLE_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_JWT}`,
  "Content-Type": "application/json"
};
