# CrowdAid — AI-Powered Crowdfunding Platform

> *"Every genuine cause deserves to reach every willing heart"*
> **Team AImpact | Avishkar 2025**

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔐 Demo Accounts

| Role    | Email               | Password  |
|---------|---------------------|-----------|
| Donor   | donor@demo.com      | demo123   |
| Creator | creator@demo.com    | demo123   |
| Admin   | admin@demo.com      | admin123  |

## 💳 Dummy Payment

All payments are in **demo mode** — no real money is charged.

**How to test:**
1. Browse any campaign → click **Donate**
2. Select an amount → click **Proceed to Payment**
3. Choose a payment method:
   - **UPI**: Enter any ID with `@` (e.g. test@upi) → Verify → Pay
   - **Card**: Enter any 16-digit number + name + expiry + CVV → Pay
   - **Net Banking**: Select any bank → Pay
   - **Wallet**: Select any wallet → Pay
4. Watch the animated processing screen
5. See the payment success page with transaction ID

## 📦 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: CSS-in-JS (inline styles + injected CSS)
- **Fonts**: Google Fonts (Syne + DM Sans)
- **Payment**: Dummy/Demo (ready to replace with Razorpay SDK)

## 🏗️ Project Structure

```
src/
  App.jsx       — Full app (all pages + components)
  main.jsx      — React entry point
index.html      — HTML shell
vite.config.js  — Vite config
package.json    — Dependencies
```

## 🔌 Connecting Real Razorpay

In `App.jsx`, find `PaymentPage` → replace `handlePay()` with:

```js
const options = {
  key: "YOUR_RAZORPAY_KEY",
  amount: total * 100, // paise
  currency: "INR",
  name: "CrowdAid",
  description: camp.title,
  handler: (response) => onSuccess({ ...result, txnId: response.razorpay_payment_id }),
};
new window.Razorpay(options).open();
```

## 🌟 Features

- ✅ Login / Register (Donor, Creator, Admin roles)
- ✅ Campaign browsing with category filters
- ✅ AI Verification score display
- ✅ Donate modal with amount selection
- ✅ Full payment page (UPI / Card / NetBanking / Wallet)
- ✅ Animated payment processing screen
- ✅ Payment success page with transaction ID
- ✅ Donor & Creator dashboards
- ✅ Admin panel (approve/reject, stats, user management)
- ✅ Campaign submission with 3-step AI verification
- ✅ Staged fund release tracker
