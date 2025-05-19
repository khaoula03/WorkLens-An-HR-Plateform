// import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = "https://qygsjzgabismjogcyysl.supabase.co";
// const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;
// const supabase = createClient(supabaseUrl, supabaseKey);

// export default supabase;

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qygsjzgabismjogcyysl.supabase.co/";
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: sessionStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});

export default supabase;
