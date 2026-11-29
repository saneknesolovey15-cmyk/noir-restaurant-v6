import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigin = Deno.env.get("BOOKING_ALLOWED_ORIGIN") ?? "";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") return response({ error: "Method not allowed" }, 405);
  if (!allowedOrigin || req.headers.get("origin") !== allowedOrigin) {
    return response({ error: "Origin not allowed" }, 403);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return response({ error: "Invalid JSON" }, 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const date = typeof payload.date === "string" ? payload.date : "";
  const time = typeof payload.time === "string" ? payload.time : "";
  const guests = Number(payload.guests);
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const timePattern = /^(18:00|18:30|19:00|19:30|20:00|20:30|21:00)$/;

  if (name.length < 2 || name.length > 100) return response({ error: "Please enter a valid name." }, 400);
  if (email.length > 254 || !emailPattern.test(email)) return response({ error: "Please enter a valid email address." }, 400);
  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  const validCalendarDate = datePattern.test(date) && !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
  if (!validCalendarDate || date <= new Date().toISOString().slice(0, 10)) {
    return response({ error: "Please choose a valid future date." }, 400);
  }
  if (!timePattern.test(time)) return response({ error: "Please choose an available time." }, 400);
  if (!Number.isInteger(guests) || guests < 1 || guests > 6) return response({ error: "Guest count must be between 1 and 6." }, 400);
  if (message.length > 1000) return response({ error: "Message is too long." }, 400);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceKey) return response({ error: "Booking service is not configured." }, 503);

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { error } = await supabase.from("booking_requests").insert({
    customer_name: name,
    customer_email: email,
    booking_date: date,
    booking_time: time,
    guests,
    message,
  });

  if (error) {
    console.error("Booking request insert failed:", error.message);
    return response({ error: "We could not submit your request. Please try again later." }, 500);
  }

  return response({
    ok: true,
    message: "Your request has been received. The restaurant will contact you to confirm the reservation.",
  }, 201);
});
