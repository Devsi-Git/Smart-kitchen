import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://hczxryeswjqlhpmrtsdp.supabase.co";
const supabaseKey = "sb_publishable_ljTktw7jyt3O09PGHhP7Ng_bpTCODIW";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
