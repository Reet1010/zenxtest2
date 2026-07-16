# zenX BlisS — React (Vite) Website

Premium single-page spa website. React + Vite. Saara content ek hi file mein:
**`src/data.js`** — sirf wahi kholni hai kuch bhi badalne ke liye.

---

## 1) Computer pe chalane ke liye (ek baar setup)

1. **Node.js install karo** — https://nodejs.org se "LTS" version.
2. Is folder ko **VS Code** mein kholo (https://code.visualstudio.com).
3. Terminal kholo (menu: Terminal -> New Terminal) aur type karo:

   ```
   npm install
   npm run dev
   ```

4. Browser mein jo local link aaye (jaise `http://localhost:5173`) wo kholo —
   website dikhne lagegi. Jo bhi `src` mein change karoge, turant dikhega.

---

## 2) Kuch badalna ho? Sirf `src/data.js` kholo

| Kya badalna hai            | Kahan (data.js mein)        |
|----------------------------|-----------------------------|
| Phone / WhatsApp / Address | `CONTACT`                   |
| **Payment (UPI ID / QR)**  | `PAYMENT`  ⬅ important       |
| Service / price            | `SERVICE_TABS`              |
| Membership plans           | `MEMBERSHIPS`               |
| Gift vouchers              | `VOUCHERS`                  |
| Products (buy)             | `PRODUCTS`                  |
| Photos                     | `GALLERY`, `HERO`           |
| Facebook / Instagram       | `SOCIAL`                    |

Sirf `"` ke andar ka text aur number badlo. `,` `{ }` `[ ]` mat hatao.

---

## 3) Payment kaise kaam karta hai (PAYMENT section)

Website mein server nahi hai, isliye paisa **seedha aapke UPI/account** mein jaata hai.
3 tareeke (`src/data.js` -> `PAYMENT`):

- **UPI ID (sabse aasan):** `upiId` mein apni asli UPI ID daalo. Customer "Pay"
  dabayega -> amount + naam bhara GPay/PhonePe khulega. Desktop pe QR khud banega.
- **Apna QR image:** apna PhonePe/Paytm QR `src/assets` mein daalo aur
  `qrImageName: "myqr.png"` likho.
- **Gateway link (Razorpay/Paytm/Instamojo):** kisi item ke andar `payLink: "https://..."`
  daal do — us item ka button seedha us link pe le jaayega (auto receipt).

Confirm: payment ke baad customer screenshot WhatsApp pe bhejega. (Auto-receipt
chahiye to Razorpay link waala tareeka use karo.)

---

## 4) Internet pe LIVE karne ke liye (free)

```
npm run build
```

Isse ek **`dist`** folder banega.

- **Netlify:** https://app.netlify.com -> "Add new site" -> "Deploy manually" ->
  pure **`dist`** folder ko drag-and-drop. Free link mil jaayega.
- Baad mein kuch badlo -> dobara `npm run build` -> wahi `dist` dobara drag-drop.
- Apna domain (jaise zenxbliss.com) Netlify ke "Domain settings" se jod sakte ho.

(Cloudflare Pages bhi free + same tareeka.)
