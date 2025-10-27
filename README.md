# Secure TODO App

A React Native TODO application with biometric authentication, built for Frontend Mobile Engineering take-home assignment.

## 🚀 Features

- **Biometric Authentication**: Secure access using fingerprint, face recognition, or device passcode
- **CRUD Operations**: Add, update, delete, and toggle TODO items
- **Persistent Storage**: Data persists across app restarts using AsyncStorage
- **Clean Architecture**: Robust state management with React Context API
- **Responsive UI**: Modern, intuitive user interface with smooth animations
- **Unit Tests**: Comprehensive test coverage for core functionality

## 🏗️ Architecture

The application follows clean architecture principles with clear separation of concerns:

```
src/
├── components/          # React components
│   ├── AuthGuard.tsx   # Authentication wrapper component
│   ├── TodoList.tsx    # Main TODO list component
│   ├── TodoItem.tsx    # Individual TODO item component
│   └── AddTodoForm.tsx # Modal form for adding TODOs
├── context/            # React Context providers
│   ├── AuthContext.tsx # Authentication state management
│   └── TodoContext.tsx # TODO state management
└── types/              # TypeScript type definitions
    └── index.ts        # Shared interfaces and types
```

## 🔒 Security Features

- **Biometric Authentication**: Uses `expo-local-authentication` for secure access
- **Authentication Guard**: Protects all TODO operations behind authentication
- **Secure Storage**: Persistent data storage with AsyncStorage
- **Input Validation**: Proper validation and sanitization of user inputs

## 📱 User Flow

1. **Launch App**: User opens the application
2. **Authentication**: App prompts for biometric authentication
3. **TODO Management**: After authentication, user can:
   - View all TODO items
   - Add new TODO items with title and optional description
   - Edit existing TODO items
   - Mark TODO items as complete/incomplete
   - Delete TODO items
4. **Logout**: User can logout to require re-authentication

## 🛠️ Technology Stack

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type safety and better developer experience
- **Expo Local Authentication**: Biometric authentication
- **AsyncStorage**: Persistent local storage
- **React Context API**: State management
- **Jest & React Native Testing Library**: Unit testing

## 📦 Dependencies

### Core Dependencies
- `react-native`: Core React Native framework
- `expo-local-authentication`: Biometric authentication
- `@react-native-async-storage/async-storage`: Data persistence
- `react-native-safe-area-context`: Safe area handling

### Development Dependencies
- `typescript`: Type checking
- `@testing-library/react-native`: Testing utilities
- `jest`: Testing framework
- `eslint`: Code linting
- `prettier`: Code formatting

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- React Native development environment setup
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RNAssignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (iOS only)
   ```bash
   bundle install
   bundle exec pod install
   ```

### Running the App

1. **Start Metro bundler**
   ```bash
   npm start
   ```

2. **Run on iOS**
   ```bash
   npm run ios
   ```

3. **Run on Android**
   ```bash
   npm run android
   ```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

## 📝 Code Quality

The project includes several tools to maintain code quality:

- **ESLint**: Static code analysis
- **Prettier**: Code formatting
- **TypeScript**: Type checking

Run linting:

```bash
npm run lint
```

## 🏗️ State Management

The application uses React Context API for state management with two main contexts:

### AuthContext
- Manages authentication state
- Handles biometric authentication flows
- Provides authentication methods

### TodoContext
- Manages TODO items state
- Provides CRUD operations for TODOs
- Handles data persistence with AsyncStorage

## 🔐 Authentication Flow

1. **App Launch**: Check authentication status
2. **Biometric Check**: Verify device capabilities
3. **Authentication Prompt**: Request biometric authentication
4. **Success/Failure Handling**: Navigate based on result
5. **Logout**: Clear authentication state

## 📱 Components Overview

### AuthGuard
- Wrapper component that protects content
- Shows authentication screen when not authenticated
- Handles authentication errors gracefully

### TodoList
- Main application screen
- Displays list of TODO items
- Provides add TODO functionality
- Shows completion statistics

### TodoItem
- Individual TODO item display
- Inline editing capabilities
- Toggle completion status
- Delete confirmation

### AddTodoForm
- Modal form for creating new TODOs
- Input validation
- Keyboard-aware design

## 🎨 Design Principles

- **User-Centric**: Intuitive and accessible interface
- **Security-First**: Authentication required for all operations
- **Performance**: Efficient rendering and smooth animations
- **Responsive**: Adaptable to different screen sizes
- **Consistent**: Uniform design language throughout

## 🐛 Error Handling

The application includes comprehensive error handling:

- Authentication failures with user-friendly messages
- Input validation with clear error indicators
- Network error handling for future API integration
- Graceful degradation when biometric authentication is unavailable

## 🔮 Future Enhancements

- Cloud synchronization with secure backend API
- Collaborative TODO lists with sharing capabilities
- Advanced categorization and filtering
- Push notifications for reminders
- Dark mode support
- Accessibility improvements

## 📄 License

This project is created for take-home assignment and is not intended for commercial use.

## 👤 Author

Created as part of Frontend Mobile Engineering assessment.
