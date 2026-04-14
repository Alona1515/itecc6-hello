import { createClient } from '@supabase/supabase-js'
 const supabaseUrl = 'https://your-project-url.supabase.co'
 const supabaseKey = 'sb_publishable_onlLz7EEVA2HLYo2bRgpMw_fiAHascA'
 export const supabase = createClient(supabaseUrl, supabaseKey)