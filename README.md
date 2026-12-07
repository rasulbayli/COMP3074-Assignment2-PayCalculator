# Pay Calculator – COMP3074 Assignment 2

A React Native (Expo) version of the Assignment 1 pay calculator, with a navigation drawer, a Main screen and an About screen.

## Features
- **Main screen** – reads hours worked, hourly rate and tax rate (%), then shows pay, overtime pay, total pay and tax.
- **About screen** – shows the student's full name and student ID, with a button back to the Main screen.
- **Navigation drawer** (React Navigation) with *Main* and *About* items. Open it with the ☰ icon or by swiping from the left edge.
- **Input validation** – empty, non-numeric or negative values show an error message instead of crashing.

## Calculation rules
| Hours | Pay | Overtime pay |
|---|---|---|
| ≤ 40 | hours × rate | 0 |
| > 40 | 40 × rate | (hours − 40) × rate × 1.5 |

- `total_pay = pay + overtime_pay`
- `tax = pay × tax_rate` (tax rate is typed as a percentage, e.g. `13`, and divided by 100)

## Project structure
```
App.js                       Drawer navigator (Main + About)
src/components/CustomDrawer.js  Drawer menu (Main / About items)
src/screens/MainScreen.js    Inputs, validation, results (React state)
src/screens/AboutScreen.js   Name, student ID, back button
src/utils/payCalculator.js   Pure calculation + parsing helpers
src/config/student.js        Name and student ID shown on About
```

## Run on the Android Emulator
1. Install Node.js (LTS) and Android Studio, and start an emulator from Device Manager.
2. In this folder:
   ```bash
   npm install
   npx expo start
   ```
3. Press **a** in the terminal to open the app in Expo Go on the running emulator.

On Windows you can simply double-click **run-android.bat** – it starts the first emulator, installs packages and opens the app in Expo Go.

### Build with Gradle in Android Studio
The native Android project is in `android/` (generated with `npx expo prebuild`).
1. Run `npm install` in the project root once (Gradle uses `node_modules`).
2. Open the `android` folder in Android Studio. On Windows, double-click **build-in-android-studio.bat**: it copies the project to `C:\pc` first, because React Native's C++ build breaks the 260-character path limit in deep folders.
3. Wait for Gradle sync, pick the emulator and press **Run ▶**.

The debug build bundles the JavaScript (`debuggableVariants = []` in `android/app/build.gradle`), so it runs without a Metro server.

## Test values
| Hours | Rate | Tax % | Pay | Overtime | Total | Tax |
|---|---|---|---|---|---|---|
| 35 | 20 | 13 | $700.00 | $0.00 | $700.00 | $91.00 |
| 45 | 20 | 13 | $800.00 | $150.00 | $950.00 | $104.00 |
