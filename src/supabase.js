import { createClient } from "@supabase/supabase-js";

const projectUrl = "https://asqxifhosgyvlijrxmli.supabase.co";
const secretKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzcXhpZmhvc2d5dmxpanJ4bWxpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczNDcxMjQsImV4cCI6MjA3MjkyMzEyNH0.OmDAmQ1KM_QQCsooSLwOpFI98tvIIWPubjp8VtTKcEo";

export const supabase = createClient(projectUrl, secretKey);
