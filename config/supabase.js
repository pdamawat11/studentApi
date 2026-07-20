const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = "https://ersfaxbdofxpudinezqb.supabase.co/rest/v1/";
const supabaseKey = "sb_publishable_vWR-xIJOn8BhWYuU_1MH3A_lSpFeTMV";

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;