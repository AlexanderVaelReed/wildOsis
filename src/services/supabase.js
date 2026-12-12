import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://jmfkunvcsoypdqqxeifi.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptZmt1bnZjc295cGRxcXhlaWZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMjEzNjcsImV4cCI6MjExMTY5NzM2N30.Gg1xDRajkX8GuvjwX2kenS7M0kjbGdbXHD0NjmJo50g"
 
export const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

