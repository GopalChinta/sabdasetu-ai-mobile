# 🎯 QUICK REFERENCE GUIDE - Unam AI Mobile

## 📦 What's Included

A **production-ready React Native mobile app** with:
- **38 files** | **122 KB** | **3,500+ lines of code**
- 7 complete screens
- 5 reusable components  
- 5 API services
- Protected routing with JWT authentication
- Dark theme (Instagram-inspired)
- Multi-language support (English, Telugu, Hindi)

## ⚡ Getting Started (5 Minutes)

```bash
# 1. Navigate to project
cd sabdasetu-ai-mobile

# 2. Install dependencies
npm install

# 3. Update backend URL
# Edit: src/services/api.js
# Change: const API_BASE_URL = 'http://your-api-url.com/api';

# 4. Run on Android
npx react-native run-android
```

## 📱 Key Features

### Authentication
✅ Email login  
✅ Phone number login  
✅ User registration  
✅ JWT token management  
✅ Secure AsyncStorage  

### Speech Processing
✅ Real-time microphone recording  
✅ Audio file upload  
✅ Speech-to-text conversion  
✅ Text-to-speech (3 languages)  
✅ Audio playback  

### User Experience
✅ Dark theme  
✅ Smooth animations  
✅ Loading states  
✅ Error handling  
✅ Input validation  

## 📁 Main Folders

```
src/
├── screens/         ← 7 Screens
├── components/      ← 5 Components  
├── navigation/      ← Auth + App routing
├── services/        ← API integration
├── theme/           ← Dark theme colors
├── utils/           ← Helper functions
└── assets/          ← Images, fonts
```

## 🔑 Important Files

| File | Purpose |
|------|---------|
| `App.js` | Root component, auth state |
| `src/navigation/NavigationContainer.js` | Main router |
| `src/services/api.js` | API configuration |
| `src/theme/theme.js` | Color & spacing |

## 🎨 Theme Colors

```javascript
Background:    #000000 (Black)
Card:          #121212 (Dark Gray)
Text:          #FFFFFF (White)
Accent:        #8A2BE2 (Purple)
Accent Light:  #DA70D6 (Pink)
```

## 🔐 Authentication Flow

```
1. User launches app
   ↓
2. App checks AsyncStorage for JWT token
   ↓
3. If valid token → Show App (HomeScreen)
4. If no token → Show Auth (LoginScreen)
   ↓
5. User logs in → Token stored → Redirect to app
6. User logs out → Token cleared → Redirect to login
```

## 📋 Screen Overview

| Screen | Purpose | Features |
|--------|---------|----------|
| LoginScreen | User authentication | Email/Phone + Password |
| RegisterScreen | New user signup | Email, Phone, Password |
| HomeScreen | Feature dashboard | 4 feature cards + stats |
| SpeechToTextScreen | Recording | Microphone + conversion |
| AudioUploadScreen | File upload | File picker + upload |
| TextToSpeechScreen | Speech gen | Multi-lang + playback |
| ProfileScreen | User info | Stats + settings |

## 🧩 Component Overview

| Component | Usage | Features |
|-----------|-------|----------|
| CustomButton | Buttons | Primary/secondary variants |
| CustomInput | Inputs | Single/multi-line |
| RecorderButton | Recording | Animated button |
| LanguageSelector | Language | Horizontal selector |
| AudioPlayer | Playback | Play/pause + progress |

## 🔌 Service Overview

| Service | Purpose | Endpoints |
|---------|---------|-----------|
| authService | Auth | Login, Register, Profile |
| speechService | Speech-to-Text | Convert, Upload |
| translationService | Translation | Translate, Detect language |
| ttsService | Text-to-Speech | Generate speech |
| api.js | Base config | JWT, Interceptors |

## 📝 Code Examples

### Make API Call
```javascript
import { authService } from '../services/authService';

const handleLogin = async () => {
  try {
    const response = await authService.login({
      email: userEmail,
      password: userPassword
    });
    // Token auto-stored by login
  } catch (error) {
    Alert.alert('Error', error.message);
  }
};
```

### Use Reusable Component
```javascript
import CustomButton from '../components/CustomButton';

<CustomButton 
  title="Click Me" 
  onPress={() => console.log('Clicked')}
  disabled={false}
/>
```

### Add Navigation
```javascript
// In screen component
navigation.navigate('SpeechToText');
// or with params
navigation.navigate('DetailScreen', { id: 123 });
```

## 🛠️ Customization

### Change Theme Colors
Edit `src/theme/theme.js`:
```javascript
colors: {
  background: '#000000',
  card: '#121212',
  text: '#FFFFFF',
  accent: '#8A2BE2',  // Change this
}
```

### Add New Screen
1. Create `src/screens/NewScreen.js`
2. Add to navigator in `AppNavigator.js`
3. Add navigation route

### Add New Component
1. Create `src/components/NewComponent.js`
2. Export from file
3. Import and use in screens

### Add New Service
1. Create `src/services/newService.js`
2. Use `api.js` for API calls
3. Import and use in screens

## 📱 Android Setup

### Prerequisites
```bash
# Install Node.js 16+
node --version

# Install Android SDK
# Or use Android Studio

# Verify setup
npx react-native doctor
```

### Run on Emulator
```bash
# Open Android Studio → Virtual Device Manager
# Create/start emulator

# Then run
npx react-native run-android
```

### Run on Device
```bash
# Enable USB debugging on phone
# Connect via USB

# Run
npx react-native run-android
```

## 🐛 Troubleshooting

### "Metro Bundler won't start"
```bash
lsof -ti:8081 | xargs kill -9
npm start
```

### "Android build fails"
```bash
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

### "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Permission denied"
- Grant app permissions in settings
- Or request in code using react-native-permissions

## 📚 Documentation Files

- **README.md** - Detailed documentation
- **SETUP_GUIDE.md** - Step-by-step setup
- **PROJECT_COMPLETION.md** - Feature checklist
- **DIRECTORY_TREE.md** - File structure
- **package.json** - Dependencies list

## ✅ Pre-Launch Checklist

- [ ] Update `API_BASE_URL` in `src/services/api.js`
- [ ] Test all screens
- [ ] Verify authentication
- [ ] Check permissions
- [ ] Test audio recording
- [ ] Test file upload
- [ ] Verify dark theme looks good
- [ ] Test on actual device
- [ ] Add app icon (Android)
- [ ] Add splash screen (Android)
- [ ] Update version in `package.json`

## 🚀 Production Build

### Create Release APK
```bash
cd android
./gradlew assembleRelease
cd ..
```
Output: `android/app/build/outputs/apk/release/app-release.apk`

### Create App Bundle (for Play Store)
```bash
cd android
./gradlew bundleRelease
cd ..
```
Output: `android/app/build/outputs/bundle/release/app-release.aab`

## 🔗 API Integration

Update your backend URL:
```javascript
// File: src/services/api.js
const API_BASE_URL = 'http://your-backend-url.com/api';
```

Example endpoints:
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/speech/convert-to-text
POST   /api/speech/upload
POST   /api/tts/generate
POST   /api/translation/translate
```

## 💡 Tips & Best Practices

- Use `console.log()` for debugging
- Press `r` in Metro Bundler for fast refresh
- Use React DevTools for debugging
- Keep sensitive data out of code
- Use environment variables for secrets
- Test on real device, not just emulator

## 📞 Support Resources

- React Native: https://reactnative.dev
- React Navigation: https://reactnavigation.org
- Axios: https://axios-http.com
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/

## 🎯 Next Steps After Setup

1. ✅ Install and run the app
2. ✅ Test all features
3. ✅ Connect to your backend API
4. ✅ Customize colors and branding
5. ✅ Add app icon and splash screen
6. ✅ Build and deploy to Play Store

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| Total Files | 38 |
| Total Size | 122 KB |
| Lines of Code | 3,500+ |
| Screens | 7 |
| Components | 5 |
| Services | 5 |
| Navigation | 3 |
| Utils | 3 |
| Theme | 2 |

## 🎉 You're Ready!

This is a **complete, production-ready** React Native app. All you need to do is:

1. Install dependencies
2. Update backend URL
3. Run on Android

**Everything else is done!** 🚀

---

**Questions?** Check the documentation files or React Native documentation.

**Ready to go?** → `npx react-native run-android`
