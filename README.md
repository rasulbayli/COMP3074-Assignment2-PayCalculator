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

Alternatively, build and install a native debug app: `npx expo run:android`.

## Test values
| Hours | Rate | Tax % | Pay | Overtime | Total | Tax |
|---|---|---|---|---|---|---|
| 35 | 20 | 13 | $700.00 | $0.00 | $700.00 | $91.00 |
| 45 | 20 | 13 | $800.00 | $150.00 | $950.00 | $104.00 |
