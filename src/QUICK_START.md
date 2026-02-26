# 🚀 Quick Start Guide

## TL;DR - Just Run These Commands

```bash
npm install --legacy-peer-deps
npm run dev
```

Open: **http://localhost:5173**

**Done!** ✅

---

## Complete Setup (3 Steps)

### 1️⃣ Install Dependencies

```bash
npm install --legacy-peer-deps
```

**Wait 2-5 minutes** while packages install.

### 2️⃣ Start Development Server

```bash
npm run dev
```

You'll see:
```
VITE v6.0.1  ready in 450 ms
➜  Local:   http://localhost:5173/
```

### 3️⃣ Open Browser

Navigate to: **http://localhost:5173**

---

## ✅ What You Should See

### Login Screen:
- White background
- Orange "Glenns Medical Center" logo
- Professional input fields
- Orange "Login" button
- Poppins font throughout

### After Login (Dashboard):
- White sidebar on left
- Colorful stat cards
- Charts and graphs
- Orange color scheme
- Professional healthcare UI

---

## 🐛 Common Issues

### Issue: npm install fails

```bash
npm install --legacy-peer-deps
```

The `--legacy-peer-deps` flag is **required** and **safe**.

### Issue: Styles not loading

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run dev

# Then hard refresh browser
# Windows/Linux: Ctrl + Shift + R
# Mac: Cmd + Shift + R
```

### Issue: Port already in use

```bash
npm run dev -- --port 3000
```

---

## 💡 Login (Demo Mode)

- **Username:** Type anything
- **OTP:** Type any 6 digits

The app runs in demo mode for testing.

---

## 📋 Verification Checklist

After running `npm run dev`, check:

- [ ] Terminal shows "VITE ready"
- [ ] Browser opens to login screen
- [ ] Sidebar is white (not gray)
- [ ] Orange color visible
- [ ] Poppins font loaded
- [ ] No errors in console (F12)

---

## 🔧 Alternative Package Managers

### Using Yarn:
```bash
yarn install
yarn dev
```

### Using pnpm:
```bash
pnpm install
pnpm dev
```

---

## 📚 Need More Help?

- **Full documentation:** See `README.md`
- **npm errors:** Common dependency conflicts (use `--legacy-peer-deps`)
- **Styling issues:** Hard refresh browser after install

---

## ✨ Features

Once running, you'll have access to:
- 📊 Dashboard with real-time stats
- 👥 Patient management
- 📅 Appointment scheduling
- 👨‍⚕️ Doctor directory
- 💰 Billing & payments
- 🧪 Lab coordination
- 📈 Reports & analytics

---

**That's all you need!** 🎉

Total setup time: **5 minutes**
