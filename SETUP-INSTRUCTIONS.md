# AMAN ELITE — Backend Setup Guide (Payments + Orders + Admin + Tracking)

Ye guide bataata hai ki ab website ko live karne ke liye kya-kya karna hai.
**Purana "drag-and-drop" tarika ab kaam nahi karega** — kyunki ab website ke
peeche real backend code (Razorpay + Database) hai.

---

## PART 1 — Supabase mein Storage Bucket banana (photo upload ke liye)

1. supabase.com pe apne project mein jao
2. Left menu mein **"Storage"** pe click karo
3. **"New Bucket"** pe click karo
4. Naam do: `tracking-photos`
5. **"Public bucket"** ka toggle **ON** kar do (taaki customer tracking page pe photo dikh sake)
6. **"Create bucket"** dabao

Bas itna hi — orders table pehle se ban chuki hai.

### Zaroori: RLS (Row Level Security) check karo

1. **"Table Editor"** → `orders` table kholo
2. Upar dekho agar **"RLS enabled"** likha hua hai
3. Agar RLS **ON** hai, to **OFF** kar do (chhota toggle/switch hoga "..." menu mein) —
   isse website order save/read/update kar payegi.

   *(Note: Ye ek chhoti si business ke liye simple/practical setup hai. Isका
   matlab hai ki agar koi aapki website ka "anon key" dekh le (jo public hi
   hota hai), to wo bhi orders table access kar sakta hai. Bade business ke
   liye isse aur secure banaya ja sakta hai, lekin abhi ke liye ye theek hai.)*

---

## PART 2 — GitHub pe code upload karna (bina command line ke)

1. [github.com](https://github.com) pe login karo
2. **"New repository"** banao (naam: `aman-elite-website`, **Private** rakho)
3. Us naye (khaali) repository ke andar, **"uploading an existing file"** link pe click karo
4. Is poore folder (jo maine di hai) ki **saari files aur folders** (netlify folder samet)
   drag-and-drop karke upload kar do
5. Neeche **"Commit changes"** dabao

---

## PART 3 — Netlify ko GitHub se connect karna

1. Netlify dashboard mein apni purani website (jo drag-drop se bani thi) ke
   settings mein jao — **ya** ek naya site banao "Import from Git" se
2. **"Add new site"** → **"Import an existing project"** → **"GitHub"** choose karo
3. Apna `aman-elite-website` repository select karo
4. Build settings poochega:
   - **Build command:** khaali chhod do
   - **Publish directory:** `.` (ek dot)
5. **"Deploy"** dabao

Netlify ab khud-ba-khud `netlify/functions` folder ko dekh kar Razorpay wale
functions bhi deploy kar dega.

### Environment Variables daalna (bahut zaroori — secret keys yahan jaati hain)

1. Netlify mein us site ke **"Site configuration"** → **"Environment variables"** pe jao
2. **"Add a variable"** se ye 2 variables add karo:

   | Key | Value |
   |---|---|
   | `RAZORPAY_KEY_ID` | `rzp_test_TCvkjUa63S1pyF` |
   | `RAZORPAY_KEY_SECRET` | `II0ImRB9WlHG39qC0i38HyWv` |

3. Save karo, phir site ko **"Trigger deploy"** karo (taaki naye variables load ho jaayein)

---

## PART 4 — Meta Pixel ID daalna

`config.js` file kholo (Notepad se), isme ye line dhundo:
```
META_PIXEL_ID: "YOUR_PIXEL_ID_HERE",
```
`YOUR_PIXEL_ID_HERE` ki jagah apna asli Pixel ID daal do (Meta Business Suite
→ Events Manager se milega), phir GitHub pe file update kar do.

---

## PART 5 — Testing (Razorpay Test Mode)

Jab website live ho jaaye:
1. `/order.html` page kholo, koi bhi suit select karo
2. "Pay Online Now" choose karo, apni details bhar ke "Place Order" dabao
3. Razorpay ka test checkout khulega — test card use karo:
   - Card number: `4111 1111 1111 1111`
   - Koi bhi future expiry date, koi bhi CVV
4. Payment "success" hoga (real paisa nahi katega, Test Mode hai)
5. Order confirm hoke Supabase mein save ho jayega

`/admin.html` pe jao (apna password daal ke), order dikhega. AWB number daal
ke, photo upload karke "Mark as Shipped" try karo.

`/track.html` pe jao, wahi Order ID ya phone number daal ke check karo ki
status sahi dikh raha hai.

---

## PART 6 — Jab Razorpay Live ho jaye

Jab aapka Razorpay account "Live" mode allow kare:
1. Razorpay dashboard se **Live Key ID** aur **Live Key Secret** nikalo
2. Netlify Environment Variables mein `RAZORPAY_KEY_ID` aur
   `RAZORPAY_KEY_SECRET` ko **naye Live keys se replace** kar do
3. `config.js` mein bhi `RAZORPAY_KEY_ID` ko Live wale se replace karo
4. Site redeploy karo — ab real payments chalengi

---

## Baaki sab kaam kar raha hai already
- WhatsApp button aur "Order Online" dono saath mein hain
- Order confirm hone par customer ko WhatsApp confirmation + tracking link milta hai
- Mobile-friendly design
- Admin panel se AWB + photo update karke "Shipped"/"Delivered" mark kar sakte ho
