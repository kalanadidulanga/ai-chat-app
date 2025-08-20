# AI Chat Agent Mobile App

A futuristic AI chat agent mobile app built with React Native (Expo) that integrates with Kimi K2 API through OpenRouter. Features stunning glassmorphism UI effects, neon accents, and smooth animations.

## ✨ Features

- **Real-time AI Chat**: Streaming responses with Kimi K2 model via OpenRouter
- **Futuristic UI**: Glassmorphism design with neon accents and animated backgrounds
- **Smooth Animations**: 60fps animations with React Native Reanimated 3
- **Chat History**: Persistent chat sessions with AsyncStorage
- **Message Management**: Copy, delete, and regenerate messages
- **Haptic Feedback**: Rich tactile feedback throughout the app
- **TypeScript**: Full type safety and better DX

## 🛠 Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **NativeWind** (Tailwind CSS) for styling
- **React Native Reanimated 3** for animations
- **Zustand** for state management
- **AsyncStorage** for data persistence
- **OpenRouter API** for AI integration
- **Expo Blur** for glassmorphism effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- OpenRouter API key (get one from [openrouter.ai](https://openrouter.ai))

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ai-chat-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Run on your device:
   - **iOS**: Use Camera app to scan QR code
   - **Android**: Use Expo Go app to scan QR code
   - **Web**: Press `w` in terminal

### API Key Setup

**Note: A default API key is pre-configured for testing, but you can add your own:**

1. Get your OpenRouter API key from [openrouter.ai](https://openrouter.ai)
2. Open the app and tap the menu icon in the header
3. Enter your API key in the settings modal
4. Start chatting!

**Current Model: `moonshotai/kimi-k2:free`**

## 📱 Usage

### Basic Chat

- Type your message in the input field at the bottom
- Tap the send button or press enter
- Watch as the AI responds with streaming text using Kimi K2 model

### Message Actions

- **Long press** any message to see options:
  - Copy message text
  - Delete message
  - Regenerate AI response (for assistant messages)

### Chat Management

- Tap the **+** button in header to create a new chat
- Pull down to refresh chat history
- Chat sessions are automatically saved

### Settings

- Tap the menu button to open settings
- Configure your OpenRouter API key
- View connection status

## 🎨 Design System

### Colors

- **Primary**: #00F5FF (Electric Cyan)
- **Secondary**: #8A2BE2 (Blue Violet)
- **Background**: #0A0A0A (Rich Black)
- **Glass Effect**: rgba(255,255,255,0.05)

### Components

#### UI Components

- `AnimatedBackground` - Animated gradient background with floating particles
- `GlassContainer` - Glassmorphism container with blur effects
- `NeonButton` - Glowing gradient buttons with haptic feedback

#### Chat Components

- `ChatBubble` - Message bubbles with glassmorphism styling
- `MessageInput` - Floating input with send button
- `TypingIndicator` - Animated typing dots
- `ChatHeader` - Header with title and navigation
- `SettingsModal` - Slide-up settings panel

## 🔧 Configuration

### OpenRouter Settings

The app uses the **Kimi K2 Free model** (`moonshotai/kimi-k2:free`) by default. You can modify the model in `src/services/openRouterAPI.ts`:

```typescript
const MODEL = "moonshotai/kimi-k2:free";
```

**Included API Key**: The app comes with a pre-configured API key for immediate testing. The key is automatically loaded on first launch.

### Styling

Customize the design system in `tailwind.config.js`:

```javascript
colors: {
  'electric-cyan': '#00F5FF',
  'blue-violet': '#8A2BE2',
  'rich-black': '#0A0A0A',
  // ... more colors
}
```

## 📂 Project Structure

```
src/
├── components/
│   ├── chat/           # Chat-related components
│   │   ├── ChatBubble.tsx
│   │   ├── MessageInput.tsx
│   │   ├── TypingIndicator.tsx
│   │   ├── ChatHeader.tsx
│   │   └── SettingsModal.tsx
│   └── ui/            # Reusable UI components
│       ├── GlassContainer.tsx
│       ├── NeonButton.tsx
│       └── AnimatedBackground.tsx
├── screens/
│   └── ChatScreen.tsx # Main chat screen
├── services/
│   └── openRouterAPI.ts # API integration
├── hooks/
│   └── useChat.ts     # Chat functionality hook
├── store/
│   └── chatStore.ts   # Zustand store
├── types/
│   └── index.ts       # TypeScript interfaces
└── index.ts           # Component exports
```

## 🔥 Key Features Implemented

### ✅ Core Chat Interface

- [x] Streaming AI responses
- [x] Message bubbles with glassmorphism
- [x] Animated message entry/exit
- [x] Real-time typing indicators
- [x] Message timestamps

### ✅ UI/UX Polish

- [x] Animated background with particles
- [x] Glassmorphism effects throughout
- [x] Neon glow animations
- [x] Haptic feedback on interactions
- [x] Smooth 60fps animations

### ✅ Functionality

- [x] OpenRouter API integration
- [x] Chat session persistence
- [x] Message management (copy/delete/regenerate)
- [x] API key configuration
- [x] Error handling and validation
- [x] Pull-to-refresh

### ✅ Developer Experience

- [x] Full TypeScript support
- [x] Clean component architecture
- [x] Proper error boundaries
- [x] Production-ready code structure

## 🚀 Future Enhancements

- [ ] Voice input/output
- [ ] Message search functionality
- [ ] Custom themes
- [ ] Export chat history
- [ ] Multiple AI model support
- [ ] Message reactions
- [ ] Dark/light mode toggle
- [ ] Push notifications

## 📱 Screenshots

_Screenshots will be added once the app is fully tested on devices_

## 🐛 Troubleshooting

### Common Issues

**App won't start:**

- Clear metro cache: `npm start -- --clear`
- Restart the bundler
- Check Node.js version (18+)

**API errors:**

- Verify OpenRouter API key is correct
- Check internet connection
- Ensure API key has credits

**Styling issues:**

- Clear Metro cache
- Restart development server
- Check NativeWind setup

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

**Built with ❤️ using React Native, TypeScript, and OpenRouter AI**
