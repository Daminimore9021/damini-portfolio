import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://davbwnwuyogmydsopxpc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhdmJ3bnd1eW9nbXlkc29weHBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5OTk4ODMsImV4cCI6MjA5MTU3NTg4M30.GjmRAjckDjlQQfld_m8Gqeaf1ZXhIbLZGDCwUo7EU0U';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testFetch() {
    console.log("Fetching...");
    const { data, error } = await supabase.from('feedbacks').select('*');
    if (error) {
        console.error("Error:", error);
    } else {
        console.log("Data:", data);
    }
}

testFetch();
