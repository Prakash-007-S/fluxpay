---
description: how to run the GlobalPay app
---

To run the GlobalPay app, follow these steps:

1. **Install Dependencies**
   If you haven't already, install the project dependencies:
   ```bash
   cd GlobalPay
   npm install
   ```

2. **Start Expo Development Server**
   Launch the Expo dev server:
   ```bash
   npx expo start
   ```

3. **Open the App**
   - **On Web (Laptop Browser)**:
     - Press **`w`** in the terminal. This will open the app in your default browser (Chrome/Edge).
   - **On Physical Device**: Install **Expo Go**, then scan the QR code.
   - **On Emulator**: Press `a` for Android (requires Android SDK) or `i` for iOS.

4. **Troubleshooting**
   - **Android SDK Error**: If you see "Failed to resolve Android SDK", it means Android Studio isn't installed. **You can ignore this** if you are running in the Web browser.
   - **Web Port**: The web version usually runs on `localhost:8081`.

