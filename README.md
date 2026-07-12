# 🛒 DropCart — AliExpress & Pinduoduo Social Dropshipping Storefront

DropCart is a high-performance, full-stack, responsive web application designed for social e-commerce and dropshipping. It bridges raw manufacturing catalogs from Pinduoduo, AliExpress, 1688, and Taobao with customers across Africa and global markets.

This repository is optimized for **development**, **production web deployment**, and **hybrid wrapping** to native iOS & Android apps via Capacitor JS.

---

## 🚀 Quick Start (Local Setup)

Run the application locally on your computer in under 2 minutes:

### 1. Extract and Install Dependencies
Ensure you have Node.js (v18+) installed on your machine.
```bash
# Navigate to the project directory
cd dropcart

# Install all standard and developer dependencies
npm install
```

### 2. Configure Environment Secrets
Create a `.env` file in the root of the project (copying from `.env.example`):
```bash
cp .env.example .env
```
Inside your `.env` file, populate the AliExpress integration keys for automated fulfillment:
```env
PORT=3000
ALIEXPRESS_APP_KEY=your_app_key_here
ALIEXPRESS_APP_SECRET=your_app_secret_here
ALIEXPRESS_ACCESS_TOKEN=your_access_token_here
ALIEXPRESS_TRACKING_CODE=DROPCART_DS
```

### 3. Run Development Server
Boot up the fast full-stack development environment utilizing Vite and Express:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. Any changes you make to the code will reflect instantly.

---

## 🛠️ Build and Deploy to Production

Compiling the frontend and bundling the Express server for standard hosting (e.g. Heroku, Render, AWS, Docker):

```bash
# Clean previous builds and run full typescript checks + build pipeline
npm run build

# Start the optimized production server
npm start
```

---

## 📱 Package into Native iOS & Android Apps (5 Mins)

This storefront is fully touch-optimized, features a bento-grid layout, and utilizes reliable browser local state persistence. This makes it 100% compatible with **Capacitor JS** wrappers to compile standard installers for the Apple App Store and Google Play Store.

### Step-by-Step Native Wrapping:

1. **Install Capacitor Core & CLI:**
   ```bash
   npm install @capacitor/core @capacitor/cli
   ```

2. **Initialize Capacitor in your directory:**
   ```bash
   npx cap init "DropCart" "com.dropcart.app" --web-dir=dist
   ```

3. **Build the optimized React bundle:**
   ```bash
   npm run build
   ```

4. **Add target native platforms:**
   ```bash
   # Add Android wrapper project
   npx cap add android

   # Add iOS wrapper project
   npx cap add ios
   ```

5. **Sync files and open in Android Studio / Xcode:**
   ```bash
   npx cap sync
   ```

6. **Compile APK / IPA:**
   - To open the Android project in **Android Studio**:
     ```bash
     npx cap open android
     ```
     From Android Studio, click **Build > Build Bundle(s) / APK(s) > Build APK(s)** to generate your release `.apk` file.
   - To open the iOS project in **Xcode**:
     ```bash
     npx cap open ios
     ```
     Select your target iPhone device or simulator, and select **Product > Archive** to package your app for App Store Connect.

---

## 📊 Key Features & Architecture

* **Direct Wholesaler Sync:** Direct proxy integration with AliExpress Open Platform API endpoints for order orchestration.
* **Markup Margin Strategy Controller:** Built-in dynamic calculator inside the developer sandbox console to adjust your storefront retail markup. Turn cheap $5 wholesale items into $12 items, preserving huge net profit margins while remaining extremely competitive.
* **Group Buy Mechanics:** Encourages customer acquisition by offering up to 25% discount when users share product pages with friends.
* **Modern Design Engine:** Tailored typography with clean layout structure, custom slide transitions, bento cards, and responsive checkout checkout systems.

---

*Crafted for maximum speed, offline support, and high profitability.*
