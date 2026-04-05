import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vuruvzdwduqlconybgdi.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1cnV2emR3ZHVxbGNvbnliZ2RpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzOTE5MjIsImV4cCI6MjA5MDk2NzkyMn0.FibX7YTf2IDh05P0TluWk2pSwzzI8lhJbLguwGgX-Gg'

export const supabase = createClient(supabaseUrl, supabaseKey)