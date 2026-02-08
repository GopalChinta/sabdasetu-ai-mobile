# Unam AI - Mobile Frontend

Production-ready React Native mobile app for AI-powered speech and translation services.

## Features

- 🔐 **JWT Authentication** - Secure login/registration with email or phone
- 🎤 **Speech-to-Text** - Real-time speech recognition
- 📁 **Audio Upload** - Upload and transcribe audio files
- 🔊 **Text-to-Speech** - Multi-language speech generation (English, Telugu, Hindi)
- 👤 **User Profile** - Account management and statistics
- 🌙 **Dark Theme** - Instagram-inspired dark UI with purple/pink accents
- 📱 **Production-Ready** - Scalable architecture with best practices

## Project Structure

```
sabdasetu-ai-mobile/
├── src/
│   ├── screens/                    # All app screens
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── SpeechToTextScreen.js
│   │   ├── AudioUploadScreen.js
│   │   ├── TextToSpeechScreen.js
│   │   └── ProfileScreen.js
│   ├── components/                 # Reusable components
│   │   ├── CustomButton.js
│   │   ├── CustomInput.js
│   │   ├── RecorderButton.js
│   │   ├── LanguageSelector.js
│   │   └── AudioPlayer.js
│   ├── navigation/                 # Navigation structure
│   │   ├── NavigationContainer.js  # Main navigation router
│   │   ├── AuthNavigator.js        # Auth flow
│   │   └── AppNavigator.js         # Main app flow
│   ├── services/                   # API services
│   │   ├── api.js                  # Axios configuration
│   │   ├── authService.js
│   │   ├── speechService.js
│   │   ├── translationService.js
│   │   └── ttsService.js
│   ├── theme/                      # Theme configuration
│   │   ├── theme.js                # Dark theme colors
│   │   └── ThemeProvider.js        # Theme context
│   ├── utils/                      # Utility functions
│   │   ├── validation.js           # Input validation
│   │   ├── storage.js              # AsyncStorage helpers
│   │   └── errorHandler.js         # Error handling
│   └── assets/                     # Images, fonts, etc.
├── App.js                          # Root component
├── index.js                        # Entry point
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js 16+ and npm/yarn
- Android SDK (for Android development)
- React Native CLI

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Configure Backend URL:**
   - Open `src/services/api.js`
   - Update `API_BASE_URL` to your FastAPI backend URL

3. **Setup Android environment:**
   ```bash
   npx react-native doctor
   ```

## Running the App

### Android
```bash
npx react-native run-android
```

This will build and run the app on your Android device or emulator.

### iOS
```bash
npx react-native run-ios
```

### Start Metro Bundler
If apps doesn't start automatically:
```bash
npm start
# or
npx react-native start
```

## Configuration

### API Base URL
Update the backend URL in [src/services/api.js](src/services/api.js):

```javascript
const API_BASE_URL = 'http://your-backend-url.com/api';
```

### Authentication
The app uses JWT tokens stored securely in AsyncStorage:
- Tokens are automatically added to all requests
- Failed authentication redirects to login
- Tokens can be refreshed using refresh token logic

### Permissions
Required Android permissions (add to `AndroidManifest.xml`):
- `android.permission.RECORD_AUDIO` - For microphone access
- `android.permission.READ_EXTERNAL_STORAGE` - For file upload
- `android.permission.WRITE_EXTERNAL_STORAGE` - For file operations
- `android.permission.INTERNET` - For API calls

## Key Components

### Screens

**LoginScreen**
- Single identifier input (email or phone)
- Password input with visibility toggle
- JWT token storage

**RegisterScreen**
- Email, phone, password registration
- Input validation
- Password confirmation

**HomeScreen**
- Feature cards navigation
- Usage statistics
- Quick access to all features

**SpeechToTextScreen**
- Real-time audio recording
- Microphone permission handling
- Animated recorder button
- Converted text display

**AudioUploadScreen**
- File picker integration
- Upload progress tracking
- Transcription display

**TextToSpeechScreen**
- Multi-language selector
- Text input with character limit
- Speech generation
- Audio player with controls

**ProfileScreen**
- User information display
- Settings menu
- Statistics overview
- Logout functionality

### Components

**CustomButton**
- Consistent button styling
- Loading states
- Primary/secondary variants

**CustomInput**
- Styled text inputs
- Multi-line support
- Secure text entry

**RecorderButton**
- Animated microphone button
- Recording state indicator
- Pulse animation

**LanguageSelector**
- Horizontal language selector
- Visual feedback for selection
- Support for multiple languages

**AudioPlayer**
- Play/pause controls
- Progress bar
- Duration display
- Download functionality

## API Service Structure

All API calls go through `services/` files:

```javascript
// Example: Speech Service
import { speechService } from '../services/speechService';

const result = await speechService.convertSpeechToText(audioPath);
const result = await speechService.uploadAudioFile(fileUri, onProgress);
```

Services handle:
- API endpoints
- Error handling
- Data transformation
- Request/response interceptors

## State Management

The app uses React Hooks for state management:
- `useState` - Local component state
- `useEffect` - Side effects and lifecycle
- Context API - Theme management
- AsyncStorage - Persistent data

## Authentication Flow

1. User launches app
2. Check AsyncStorage for valid token
3. If valid → Show App Navigator
4. If invalid → Show Auth Navigator
5. On login/register → Store token → Redirect to app
6. On logout → Clear token → Redirect to login

## Theme

Dark theme configuration in [src/theme/theme.js](src/theme/theme.js):
- Background: `#000000` (Pure black)
- Cards: `#121212` (Dark gray)
- Accent: `#8A2BE2` (Purple)
- Accent Light: `#DA70D6` (Pink)
- Text: `#FFFFFF` (White)

## Error Handling

Centralized error handling in [src/utils/errorHandler.js](src/utils/errorHandler.js):
- Network errors
- Server errors
- Client errors
- Unauthorized (401) responses

## Development Guidelines

### Code Structure
- Keep components focused and reusable
- Use descriptive names for functions and variables
- Add comments explaining complex logic
- Follow naming conventions

### File Organization
- One component per file
- Related files in same folder
- Clear separation of concerns

### Best Practices
- Use PropTypes for type checking
- Handle errors gracefully
- Show loading states
- Validate user input
- Clean up side effects

## Troubleshooting

### Build Issues
```bash
# Clear cache
npx react-native start --reset-cache

# Clear gradle
cd android && ./gradlew clean && cd ..
```

### Metro Bundler Issues
```bash
# Kill existing bundler
lsof -ti:8081 | xargs kill -9

# Restart
npx react-native start
```

### Permission Issues
- Ensure permissions are in AndroidManifest.xml
- Request runtime permissions in code
- Handle permission denial gracefully

## Dependencies

Key packages:
- `react-native` - Core framework
- `@react-navigation` - Navigation
- `axios` - HTTP requests
- `@react-native-async-storage/async-storage` - Secure storage
- `react-native-audio-recorder-player` - Audio recording
- `react-native-document-picker` - File selection
- `expo-av` - Audio playback

## Performance Tips

- Use FlatList for long lists
- Memoize expensive components
- Use lazy loading for screens
- Optimize image sizes
- Implement request caching

## Security

- ✅ JWT tokens in AsyncStorage
- ✅ Secure API calls with HTTPS
- ✅ Input validation
- ✅ Error handling without exposing sensitive data
- ✅ Automatic token refresh on 401
- ⚠️ Implement certificate pinning in production
- ⚠️ Use encrypted AsyncStorage in production

## Future Enhancements

- [ ] Offline mode with local caching
- [ ] Real-time translation
- [ ] Audio editing features
- [ ] Cloud storage integration
- [ ] Push notifications
- [ ] Dark/Light theme toggle
- [ ] Multi-language UI

## Support

For issues or questions, refer to:
- React Native docs: https://reactnative.dev
- React Navigation: https://reactnavigation.org
- Axios docs: https://axios-http.com

## License

This project is proprietary and confidential.

---

**Built with ❤️ for Unam AI**
#   s a b d a s e t u - a i - m o b i l e  
 