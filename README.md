# RKA Smart Home Mobile Application

A comprehensive React Native cross-platform mobile application for controlling and monitoring smart home devices. Built with Expo, this app enables users to manage IoT devices, track vehicle locations, monitor sensors, and automate home automation rules through an intuitive and responsive user interface.

**Version:** 1.0.0  
**Platform:** iOS & Android (via React Native & Expo)  
**Language:** JavaScript/JSX  
**Package Name:** com.rkaa.smarthome

---

## 📋 Table of Contents

- [Features](#-features)
- [System Requirements](#-system-requirements)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [Building for Production](#-building-for-production)
- [Architecture Overview](#-architecture-overview)
- [Key Dependencies](#-key-dependencies)
- [Available Scripts](#-available-scripts)
- [Troubleshooting](#-troubleshooting)
- [Development Guidelines](#-development-guidelines)

---

## ✨ Features

### Core Features
- **Device Management**
  - View and manage smart home devices
  - Add/remove/update device configurations
  - Device settings via swipe actions
  - Real-time device status updates via WebSocket

- **Vehicle Tracking & Control**
  - GPS-based vehicle location tracking
  - Vehicle telemetry monitoring
  - Vehicle caller integration
  - Vehicle history tracking
  - Edit vehicle details and configurations

- **Sensor Monitoring**
  - Real-time sensor data visualization
  - Speedometer/gauge displays
  - Circular progress indicators
  - Sensor history tracking

- **Home Automation Rules**
  - Create and manage automation rules
  - Rule configuration screen

- **User Authentication**
  - Mobile-based OTP authentication
  - Username/password fallback
  - Token-based session management
  - SMS user consent support

- **User Interface**
  - Multi-tab navigation (Bottom Tab Bar)
  - Drawer navigation for main menu
  - Search functionality for devices
  - Responsive design for all screen sizes
  - RTL (Right-to-Left) support for Persian/Farsi UI
  - Custom fonts (Iran Yekan typography family)

- **Real-time Communication**
  - WebSocket support for live updates
  - Socket.io integration for real-time alerts
  - Persistent data synchronization

- **Notifications & Alerts**
  - Toast notifications
  - Modal dialogs for confirmations
  - Exit dialogs with callbacks

- **Data Persistence**
  - Redux Persist for state management
  - AsyncStorage for offline data

---

## 📱 System Requirements

### For Development
- **Node.js:** v14 or higher
- **npm:** v6 or higher (or yarn)
- **Expo CLI:** Latest version
- **Git:** For version control

### For Runtime (Mobile Devices)
- **iOS:** iOS 11.0 or later
- **Android:** Android 5.0 (API level 21) or later

### Development Environment
- **macOS** (for iOS development): macOS 11 or later
- **Windows/Linux/macOS** (for Android development)
- **Xcode** (for iOS builds on macOS)
- **Android Studio** (for Android builds)

---

## 🛠 Tech Stack

### Core Framework
- **React Native** v0.64.3 - Cross-platform mobile development
- **Expo** v44.0.0 - React Native framework and development tools
- **React** v17.0.1 - UI library

### State Management
- **Redux** - State management container
- **React-Redux** - Redux bindings for React
- **Redux-Persist** - Local state persistence
- **Redux-Thunk** - Async action handling

### Navigation
- **React Navigation** v6.x
  - Bottom Tab Navigator (animated nav tab bar)
  - Drawer Navigator (side menu)
  - Stack Navigator (screen stacking)

### HTTP & Real-time Communication
- **Axios** v0.26.0 - HTTP client for API calls
- **Socket.io-client** v4.4.1 - Real-time bi-directional communication

### UI Components & Styling
- **React Native Paper** v4.11.2 - Material Design components
- **React Native Elements** v3.4.2 - UI components library
- **Styled Components** v5.3.5 - CSS-in-JS styling
- **React Native Reanimated** v2.4.1 - Animation library
- **React Native Gesture Handler** v2.2.0 - Gesture support
- **React Native Vector Icons** v9.1.0 - Icon library
- **React Native SVG** v12.3.0 - SVG support

### Visualization & Display
- **React Native Circular Progress** v1.3.7 - Circular progress indicators
- **React Native Speedometer** (custom component) - Gauge displays
- **React Native TimeAgo** v0.5.0 - Time formatting

### Utilities & Libraries
- **i18next** & **react-i18next** - Internationalization (i18n)
- **Moment** v2.29.1 - Date/time manipulation
- **React Compound Timer** - Timer functionality
- **AsyncStorage** - Local data storage
- **NetInfo** - Network connectivity status
- **React Native Modal** v13.0.0 - Modal dialogs
- **React Native WebView** v11.17.2 - WebView for embedded content

### Development Tools
- **Babel** - JavaScript transpiler
- **Prettier** - Code formatter
- **Expo Splash Screen** - App splash screen

---

## 📂 Project Structure

```
smart-home-app-main/
├── assets/
│   ├── fonts/                      # Custom fonts (Iran Yekan family)
│   │   ├── IRANYekanBlack.ttf
│   │   ├── IRANYekanBold(FaNum).ttf
│   │   ├── IRANYekanRegular(FaNum).ttf
│   │   └── ... (other font variations)
│   ├── images/                     # App images and logos
│   │   ├── login_logo.png
│   │   ├── rka_logo.png
│   │   ├── map_mock.png
│   │   └── ... (notification backgrounds, etc.)
│   ├── images.js                   # Image imports and exports
│   └── loading.gif                 # Loading animation
│
├── src/
│   ├── components/
│   │   ├── auth/                   # Authentication components
│   │   │   ├── AuthNumberInput.js
│   │   │   ├── AuthOTPInput.js
│   │   │   ├── AuthRulesModal.js
│   │   │   ├── AuthUserPassInput.js
│   │   │   └── Button.js
│   │   ├── home/                   # Home screen components
│   │   │   ├── DeviceListItem.js
│   │   │   ├── SearchHeader.js
│   │   │   └── index.js
│   │   ├── vehicle/                # Vehicle screen components
│   │   │   ├── VehicleDrawerContent.js
│   │   │   └── index.js
│   │   ├── react-native-speedometer/  # Custom speedometer component
│   │   ├── AssertionModal.js       # Binary assertion dialog
│   │   ├── DrawerContent.js        # Drawer navigation content
│   │   ├── ExitModal.js            # Exit confirmation modal
│   │   ├── Fab.js                  # Floating Action Button
│   │   ├── Icon.js                 # Icon wrapper component
│   │   ├── ListDialogPopUp.js      # Dialog list component
│   │   ├── Loading.js              # Loading indicator
│   │   ├── Tabs.js                 # Tab navigation component
│   │   ├── ToastCard.js            # Toast notification component
│   │   ├── Toolbar.js              # Toolbar header component
│   │   └── index.js                # Components barrel export
│   │
│   ├── constants/
│   │   ├── colors.js               # Color palette constants
│   │   ├── constants.js            # API URLs, SMS templates, rules, privacy policy
│   │   └── messages.js             # Message/text constants
│   │
│   ├── screens/
│   │   ├── About.js                # About/Info screen
│   │   ├── Auth.jsx                # Authentication screen (OTP & Password login)
│   │   ├── Caller.jsx              # Vehicle caller screen
│   │   ├── EditVehicle.jsx         # Vehicle edit/add screen
│   │   ├── History.jsx             # Vehicle history screen
│   │   ├── Home.jsx                # Home/Dashboard screen (device list)
│   │   ├── MainTabScreen.jsx       # Tab navigation container
│   │   ├── Rules.js                # Automation rules screen
│   │   ├── Sensors.jsx             # Sensor monitoring screen
│   │   └── Vehicle.jsx             # Vehicle details & control screen
│   │
│   ├── store/
│   │   ├── actions/                # Redux action creators
│   │   │   ├── actionBase.js       # Base UI actions (toast, modals)
│   │   │   ├── auth.js             # Authentication actions
│   │   │   ├── socket.js           # WebSocket actions
│   │   │   ├── user.js             # User profile & data actions
│   │   │   ├── userVehicle.js      # User vehicle actions
│   │   │   ├── index.js            # Actions barrel export
│   │   │   └── wrapper.js          # Action wrappers
│   │   │
│   │   ├── reducers/               # Redux reducers
│   │   │   └── ... (reducers for auth, user, loading, vehicles, etc.)
│   │   │
│   │   ├── services/               # API service layers
│   │   │   ├── axios.js            # Axios configuration & interceptors
│   │   │   ├── auth.js             # Authentication API calls
│   │   │   ├── user.js             # User profile API calls
│   │   │   ├── userVehicle.js      # Vehicle API calls
│   │   │   ├── vehicle.js          # Vehicle-specific API
│   │   │   ├── events.js           # Event handling services
│   │   │   ├── global.js           # Global API services
│   │   │   └── ... (other services)
│   │   │
│   │   ├── index.js                # Redux store configuration
│   │   ├── PersistStore.js         # Redux persist configuration
│   │   └── types.js                # Redux action types constants
│   │
│   ├── utils.js                    # Utility functions
│
├── android/                        # Android native project
│   ├── app/
│   │   ├── build.gradle            # Android app gradle config
│   │   ├── src/
│   │   │   ├── main/               # Main Android source files
│   │   │   └── debug/              # Debug configuration
│   │   └── proguard-rules.pro      # ProGuard rules for minification
│   ├── build.gradle
│   ├── gradle.properties
│   ├── gradlew
│   └── settings.gradle
│
├── ios/                            # iOS native project
│   ├── rkasmarthome/               # iOS app files
│   │   ├── AppDelegate.h/m         # App delegate
│   │   ├── Info.plist              # iOS configuration
│   │   ├── Images.xcassets/        # App icons & images
│   │   └── SplashScreen.storyboard # Launch screen
│   └── rkasmarthome.xcodeproj/     # Xcode project
│
├── App.js                          # Root app component
├── app.json                        # Expo app configuration
├── babel.config.js                 # Babel configuration
├── metro.config.js                 # Metro bundler configuration
├── package.json                    # Project dependencies
├── index.js                        # App entry point
└── README.md                       # Project documentation
```

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/smart-home-app-main.git
cd smart-home-app-main
```

### Step 2: Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

### Step 3: Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

### Step 4: Verify Installation

```bash
npm list react-native
npm list expo
```

Should show versions matching package.json (React Native 0.64.3, Expo 44.0.0)

---

## 🔧 Configuration

### Backend API Configuration

Edit `src/constants/constants.js` to configure your backend URLs:

```javascript
export const API_URL = 'http://45.149.77.57:3005/api/v1';  // REST API endpoint
export const SOCKET_URL = 'http://45.149.77.57:3004';      // WebSocket endpoint
```

**Important:** Update these URLs to match your backend deployment.

### SMS Commands Configuration

The app supports SMS-based commands for relay control:

```javascript
export const SMS_MESSAGE_RELAY_ON = '1234relon';   // Turn relay on via SMS
export const SMS_MESSAGE_RELAY_OFF = '1234reloff'; // Turn relay off via SMS
export const SMS_MESSAGE_IO_ON = '1234iolon';      // IO on via SMS
export const SMS_MESSAGE_IO_OFF = '1234ioloff';    // IO off via SMS
```

### App Metadata

Edit `app.json` for app-specific configuration:

```json
{
  "expo": {
    "name": "rka-smart-home",
    "slug": "rka-smart-home",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.rkaa.smarthome"
    },
    "android": {
      "package": "com.rkaa.smarthome"
    }
  }
}
```

### Firebase Push Notifications (Optional)

The app has Firebase Cloud Messaging setup commented out. To enable:

1. Set up Firebase project on Google Cloud Console
2. Download `google-services.json` 
3. Uncomment Firebase code in `App.js`
4. Add Firebase dependencies to `package.json`

---

## 📱 Running the Application

### Development Server (Expo)

Start the development server:

```bash
npm start
```

Or with specific output:
```bash
expo start --dev-client
```

This will display a QR code you can scan with:
- **Expo Go App** (on iOS/Android)
- **Custom development client** (if configured)

### Run on Android

From the development server menu or directly:

```bash
npm run android
```

Or:
```bash
expo run:android
```

### Run on iOS

From the development server menu or directly (macOS only):

```bash
npm run ios
```

Or:
```bash
expo run:ios
```

### Run on Web (Development)

```bash
npm run web
```

**Note:** Some features may not work on web due to mobile-specific APIs.

---

## 📦 Building for Production

### Prerequisites

- Expo account (create at https://expo.dev)
- EAS CLI installed: `npm install -g eas-cli`
- Configured bundle identifiers in `app.json`

### Step 1: Login to Expo

```bash
eas login
```

### Step 2: Configure EAS Build

Create `eas.json` in the project root (if not exists):

```bash
eas build:configure
```

### Step 3: Build for iOS

```bash
eas build --platform ios
```

### Step 4: Build for Android

```bash
eas build --platform android
```

### Step 5: Submit for Distribution

**For App Store (iOS):**
```bash
eas submit --platform ios
```

**For Google Play (Android):**
```bash
eas submit --platform android
```

### Alternative: Build APK Locally

For local Android APK building:

```bash
expo run:android --local
```

---

## 🏗 Architecture Overview

### Technology Pattern

The app follows a **Layered Architecture** with clear separation of concerns:

```
Presentation Layer (Screens & Components)
            ↓
State Management Layer (Redux Actions & Reducers)
            ↓
API Service Layer (Axios + Socket.io)
            ↓
Backend Services (REST + WebSocket)
            ↓
Local Storage (AsyncStorage + Redux Persist)
```

### Data Flow

1. **User Interaction** → UI Component
2. **Component** → Dispatch Redux Action
3. **Middleware** → API Service Layer
4. **Reducer** → Store State Update
5. **Store** → Component Re-render (via React-Redux)
6. **Storage** → Redux Persist (automatic)

### Redux Store Structure

```javascript
{
  auth: {
    token: String,
    user: Object,
    loginStatus: String
  },
  user: {
    userInfo: Object,
    vehicles: Array,
    loading: Boolean,
    selectedVehicle: Object
  },
  loading: {
    toastVisible: Boolean,
    showAssertion: Boolean,
    showSignOut: Boolean,
    // ... other UI state
  }
}
```

### Component Hierarchy

```
App.js (Root)
├── Auth Screen (if not authenticated)
└── DrawerNavigator (when authenticated)
    ├── MainTabScreen (Tab Navigator)
    │   ├── Home (Device List)
    │   ├── Screen2
    │   ├── Screen4
    │   └── Add
    ├── Vehicle (Drawer Stack)
    │   ├── Vehicle Details
    │   ├── Caller
    │   ├── Sensors
    │   └── History
    ├── Rules Screen
    ├── About Screen
    └── EditVehicle Screen
```

---

## 📚 Key Dependencies

### Navigation
- **@react-navigation/native** - Core navigation library
- **@react-navigation/drawer** - Drawer/side menu navigation
- **@react-navigation/bottom-tabs** - Bottom tab navigation
- **@react-navigation/stack** - Stack navigation for screen stacking
- **react-native-screens** - Native screen implementations
- **react-native-safe-area-context** - Safe area handling
- **react-native-gesture-handler** - Gesture support

### State Management
- **redux** - State container
- **react-redux** - React bindings for Redux
- **redux-persist** - Persist Redux state
- **redux-thunk** - Async middleware

### UI & Styling
- **react-native-paper** - Material Design UI kit
- **react-native-elements** - UI component library
- **styled-components** - CSS-in-JS
- **react-native-vector-icons** - Icon fonts

### HTTP & Real-time
- **axios** - HTTP client
- **socket.io-client** - Real-time communication

### Utilities
- **i18next** - Internationalization framework
- **moment** - Date/time handling
- **@react-native-async-storage/async-storage** - Local storage

---

## 🔄 Available Scripts

In `package.json`:

```bash
npm start              # Start Expo development server
npm run android        # Build and run on Android
npm run ios           # Build and run on iOS
npm run web           # Run web version
npm run eject         # Eject from Expo (not recommended)
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Module Not Found Error
```
Cannot find module 'xyz'
```
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

#### 2. Port 19000 Already in Use
**Solution:**
```bash
npm start -- --port 19001
```

#### 3. Android Build Fails
**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

#### 4. iOS Build Fails (macOS)
**Solution:**
```bash
cd ios
pod install
cd ..
npm run ios
```

#### 5. WebSocket Connection Fails
**Check:**
- Backend WebSocket server is running on `SOCKET_URL`
- Network connectivity is available
- Correct socket URL in `src/constants/constants.js`

#### 6. Authentication Issues
**Check:**
- Correct API URL in `src/constants/constants.js`
- Backend authentication service is running
- OTP or credentials are correct

#### 7. Expo Go QR Code Not Scanning
**Solution:**
```bash
expo start --local    # Use local network
expo start --tunnel   # Use tunnel connection
```

---

## 👨‍💻 Development Guidelines

### Code Structure Best Practices

1. **Component Organization**
   - Use functional components with hooks where possible
   - Class components for complex UI logic
   - Keep components focused and reusable

2. **Redux Actions**
   - Follow FSA (Flux Standard Action) convention
   - Use action creators in `src/store/actions/`
   - Leverage redux-thunk for async operations

3. **API Integration**
   - Use axios instances from `src/store/services/axios.js`
   - Handle errors with try-catch in async thunks
   - Set proper auth headers via `setAuthHeader(token)`

4. **Styling**
   - Use StyleSheet.create() for performance
   - Reference colors from `src/constants/colors.js`
   - Support RTL layouts with flexDirection and alignItems

5. **Testing**
   - Test components with React Native Testing Library
   - Test Redux logic with Redux mock stores
   - Mock axios and socket.io-client

### RTL Support
The app supports Right-to-Left (RTL) languages. When adding UI:
- Use flexDirection and alignItems instead of margin left/right
- Test with Persian/Farsi language settings
- Use `writingDirection: 'rtl'` in text styles

### Adding New Screens

1. Create screen file in `src/screens/`
2. Add Redux connections if needed
3. Register in navigation (App.js or DrawerNavigator)
4. Add to appropriate navigator

### Adding New Features

1. Create components in `src/components/`
2. Add API services in `src/store/services/`
3. Add Redux actions/reducers
4. Integrate into screens
5. Add constants if needed

---

## 📄 License

MIT

---

## 📞 Support

For issues and questions:
- Email: support@rka.com
- Internal Documentation: [Your Docs Link]

---

## 🚀 Future Roadmap

- [ ] Add multi-language UI support (currently supports Persian/Farsi)
- [ ] Implement advanced automation rule builder
- [ ] Add voice control integration
- [ ] Implement AR visualization for devices
- [ ] Add dark theme support
- [ ] Enhance offline functionality
