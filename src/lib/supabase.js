import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ejocgocaihkttbmitsxj.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVqb2Nnb2NhaWhrdHRibWl0c3hqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIzNzk5OTYsImV4cCI6MjA4Nzk1NTk5Nn0.t8ldZ92BfVAB6cigFIbzUM4vuF631orioTlu-_MGaAg"
);