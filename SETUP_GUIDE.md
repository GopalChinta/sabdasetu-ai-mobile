# Unam AI Mobile - Setup & Quick Start Guide

## ⚡ Quick Start

### 1. Initial Setup

```bash
# Navigate to project directory
cd sabdasetu-ai-mobile

# Install all dependencies
npm install

# If using yarn
yarn install
```

### 2. Configure Backend URL

Edit `src/services/api.js` and update:
```javascript
const API_BASE_URL = 'http://your-backend-url.com/api';
```

### 3. Run on Android

```bash
# Run on connected device or emulator
npx react-native run-android

# Alternative: Start metro bundler separately
npm start
# In another terminal
npx react-native run-android
```

### 4. Troubleshooting

**Metro Bundler won't start:**
```bash
lsof -ti:8081 | xargs kill -9
npm start
```

**Android build fails:**
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

**Dependencies issue:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📁 Project Overview

### Structure
```
src/
├── screens/          ← 7 Complete screens
├── components/       ← 5 Reusable components
├── navigation/       ← Auth & App navigation
├── services/         ← API integration
├── theme/            ← Dark theme config
├── utils/            ← Helper functions
└── assets/           ← Images, fonts
```

### Key Files
- **App.js** - Root component with auth state
- **src/navigation/NavigationContainer.js** - Protected routing
- **src/services/api.js** - Axios configuration
- **src/theme/theme.js** - Theme colors & spacing

## 🔐 Authentication

### Login/Register
- Email or phone number support
- JWT token storage
- Secure AsyncStorage integration
- Automatic token refresh (configurable)

### Protected Routes
- Login/Register screens only if no token
- Main app screens only if valid token
- Logout clears token and redirects to login

## 🎯 Features Implemented

### Screens ✅
- ✅ LoginScreen - Email/Phone + Password
- ✅ RegisterScreen - Full registration
- ✅ HomeScreen - Feature cards
- ✅ SpeechToTextScreen - Microphone recording
- ✅ AudioUploadScreen - File upload
- ✅ TextToSpeechScreen - Multi-language TTS
- ✅ ProfileScreen - User info & logout

### Components ✅
- ✅ CustomButton - Styled buttons
- ✅ CustomInput - Styled inputs
- ✅ RecorderButton - Animated recorder
- ✅ LanguageSelector - Language chooser
- ✅ AudioPlayer - Playback controls

### Services ✅
- ✅ authService - Login/Register
- ✅ speechService - Speech-to-text
- ✅ translationService - Text translation
- ✅ ttsService - Text-to-speech
- ✅ api.js - Axios configuration

### Navigation ✅
- ✅ AuthNavigator - Auth flow
- ✅ AppNavigator - Main app
- ✅ Protected routing - Token-based access

### Theme ✅
- ✅ Dark theme - Instagram inspired
- ✅ Colors - Black, dark gray, purple, pink
- ✅ Spacing - Consistent sizing
- ✅ Typography - Font sizes & weights

### Utils ✅
- ✅ validation.js - Input validation
- ✅ storage.js - AsyncStorage helpers
- ✅ errorHandler.js - Error handling

## 📦 Dependencies

**Core**
- react: 18.2.0
- react-native: 0.73.0

**Navigation**
- @react-navigation/native: ^6.1.8
- @react-navigation/bottom-tabs: ^6.5.10
- @react-navigation/stack: ^6.3.17

**API & Storage**
- axios: ^1.6.1
- @react-native-async-storage/async-storage: ^1.21.0

**Audio & Files**
- react-native-audio-recorder-player: ^3.6.13
- react-native-document-picker: ^9.0.0
- expo-av: ^13.4.1

## 🎨 Theme Colors

```javascript
- Background: #000000 (Black)
- Card: #121212 (Dark Gray)
- Text: #FFFFFF (White)
- Accent: #8A2BE2 (Purple)
- Accent Light: #DA70D6 (Pink)
```

## 🔧 Configuration Files

- **package.json** - Dependencies & scripts
- **app.json** - App metadata
- **babel.config.js** - Babel configuration
- **metro.config.js** - Metro bundler config
- **react-native.config.js** - React Native config
- **.gitignore** - Git ignore rules

## 📱 Android Setup

### Requirements
- Android SDK 21+ (API 21+)
- Android Studio (recommended)
- Java JDK 11+

### Permissions (AndroidManifest.xml)
```xml
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.INTERNET" />
```

## 🛠️ Development Tips

### Hot Reload
- Press `r` in metro bundler terminal for fast refresh
- Changes in JS files reload instantly

### Debugging
```bash
# React Native Debugger
npm install -g react-native-debugger
react-native-debugger

# Chrome DevTools
adb reverse tcp:8081 tcp:8081
open http://localhost:8081/debugger-ui
```

### Code Quality
- Add ESLint: `npm install --save-dev eslint`
- Add Prettier: `npm install --save-dev prettier`
- Add TypeScript (optional)

## 📝 Adding New Features

### New Screen
1. Create file in `src/screens/YourScreen.js`
2. Add to `AppNavigator.js`
3. Import and use in navigation

### New Service
1. Create file in `src/services/yourService.js`
2. Use existing `api.js` for API calls
3. Handle errors with `errorHandler.js`

### New Component
1. Create file in `src/components/YourComponent.js`
2. Export as named or default export
3. Use in screens as needed

## 🚀 Production Build

### Android APK
```bash
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

### Android App Bundle
```bash
cd android
./gradlew bundleRelease
```

Bundle location: `android/app/build/outputs/bundle/release/app-release.aab`

## 📚 Resources

- [React Native Docs](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)
- [Axios Documentation](https://axios-http.com)
- [React Hooks Guide](https://react.dev/reference/react)

## ✅ Pre-Launch Checklist

- [ ] Update API_BASE_URL in `src/services/api.js`
- [ ] Test all screens and features
- [ ] Verify permissions in AndroidManifest.xml
- [ ] Test authentication flow
- [ ] Check error handling
- [ ] Verify dark theme looks good
- [ ] Test on actual device
- [ ] Check app size and performance
- [ ] Add icon and splash screen
- [ ] Update app version in package.json

## 🐛 Common Issues

**"Cannot find module" errors**
```bash
npm install
npx react-native start --reset-cache
```

**Port 8081 already in use**
```bash
lsof -ti:8081 | xargs kill -9
```

**Gradle build fails**
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

**Permission errors on device**
- Go to Settings → App → Unam AI → Permissions
- Grant Microphone and Storage permissions

## 📞 Support

Refer to:
- This guide
- README.md for detailed documentation
- React Native official documentation
- Code comments in source files

---

**Ready to run with:** `npx react-native run-android`

Good luck! 🚀
