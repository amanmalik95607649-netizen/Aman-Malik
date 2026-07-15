// AMAN ELITE — Public configuration
// IMPORTANT: Only keys that are SAFE to expose in the browser go here.
// The Razorpay Key Secret and Supabase service_role key must NEVER be
// placed in this file — they live only in Netlify's server-side
// environment variables, used inside netlify/functions/*.js.

window.APP_CONFIG = {
  SUPABASE_URL: "https://jynduwvegtuioznxhpot.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_u1TVXz4a-YAD78DO3kNQkw_Ssb2jtA5",
  RAZORPAY_KEY_ID: "rzp_test_TCvkjUa63S1pyF",
  WHATSAPP_NUMBER: "919205417408",
  SITE_URL: "https://aman-malik.vercel.app",
  META_PIXEL_ID: "YOUR_PIXEL_ID_HERE",
  // SHA-256 hash of the admin password (never store the plain password here).
  ADMIN_PASSWORD_HASH: "c21feab3ac5c49f18ebf7a0791d998ff1057c29854eca13b99d7f1b4e84ae0b8",
};
