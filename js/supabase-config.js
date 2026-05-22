const SUPABASE_URL = "https://uiddtjlvpbkssccazvli.supabase.co";

const SUPABASE_KEY = "sb_publishable_8vg2d09L5VqOYsjcO3yHpQ_feyhZBLY";

window.supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);