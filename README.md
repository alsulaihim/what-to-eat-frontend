# What to Eat - Frontend Application

A production-ready Next.js 14 application with TypeScript, Tailwind CSS, and Shadcn/ui components that provides AI-powered restaurant recommendations.

## 🚀 Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, and Turbopack
- **Authentication**: Firebase Auth with Google, Apple, and email/password
- **UI Components**: Shadcn/ui with Tailwind CSS for responsive design
- **Dark Mode**: System-aware theme switching
- **Error Handling**: Comprehensive error boundaries and loading states
- **Mobile First**: Fully responsive design optimized for all devices
- **Real-time Data**: Integration with backend API Gateway on port 3031

## 🛠️ Setup

### Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager
- Firebase project configured for authentication

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Copy `.env.local` and configure your Firebase settings:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3031
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   
   The application will be available at http://localhost:3030

## 🏗️ Architecture

### Key Components

- **`src/app/page.tsx`**: Main landing page with hero section and features
- **`src/components/auth-dialog.tsx`**: Firebase authentication modal
- **`src/components/preference-flow.tsx`**: Multi-step preference capture flow
- **`src/components/recommendation-display.tsx`**: AI recommendation results
- **`src/components/restaurant-detail.tsx`**: Detailed restaurant information
- **`src/lib/api.ts`**: API service for backend communication
- **`src/lib/firebase.ts`**: Firebase authentication configuration
- **`src/contexts/auth-context.tsx`**: Authentication state management

### Authentication Flow

1. User clicks "Sign In" or "Decide Now"
2. Firebase authentication modal appears with multiple options:
   - Google OAuth
   - Apple OAuth  
   - Email/password signup/signin
3. Authenticated users can access the recommendation flow

### Recommendation Process

1. **Location Selection**: GPS location or manual entry
2. **Party Details**: Number of people and preferences
3. **Budget & Mode**: Price range and dining style (dine-out/takeout/delivery)
4. **Food Preferences**: Cuisine types and dietary restrictions
5. **AI Recommendations**: Real-time results from backend API

## 🎨 UI/UX Design

- **Color Scheme**: Orange primary with warm gradients
- **Typography**: Geist Sans font family
- **Components**: Shadcn/ui component library
- **Responsive**: Mobile-first design with breakpoints
- **Accessibility**: WCAG compliance with proper ARIA labels
- **Dark Mode**: Automatic system theme detection

## 🔄 API Integration

The frontend communicates with the backend API Gateway on port 3031:

- **POST /api/recommendations**: Get personalized restaurant recommendations
- **GET /api/recommendations/trending**: Fetch trending restaurants
- **GET /health**: Health check endpoint

All API calls include Firebase authentication tokens when available.

## 📱 Production Features

### Performance
- Turbopack for fast development and builds
- Image optimization for restaurant photos
- Package import optimization for reduced bundle size
- Lazy loading of components and routes

### Error Handling
- Global error boundary for graceful error recovery
- Toast notifications for user feedback
- Loading states throughout the application
- Offline-first approach where possible

### Security
- Environment variable validation
- XSS protection through proper sanitization
- Firebase security rules enforcement
- API token management

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Variables for Production

Ensure all environment variables are properly set in your production environment:

- Firebase configuration
- API Gateway URL
- Any additional security keys

## 🧪 Development

### Available Scripts

- `npm run dev`: Start development server with Turbopack
- `npm run build`: Create production build
- `npm run start`: Start production server
- `npm run lint`: Run ESLint code analysis

### Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components  
├── contexts/           # React context providers
├── lib/                # Utility functions and configurations
└── styles/             # Global styles and Tailwind config
```

### Code Style

- TypeScript strict mode enabled
- ESLint with Next.js recommended rules
- Prettier formatting (if configured)
- Conventional file naming

## 🔧 Configuration

### Next.js Config

The application includes optimized Next.js configuration:

- Image domain whitelisting for Google services
- API route proxying to backend
- Package import optimization
- TypeScript and ESLint enforcement

### Tailwind CSS

Custom Tailwind configuration with:

- Shadcn/ui design tokens
- Custom color palette
- Responsive breakpoints
- Dark mode support

## 📊 Monitoring

### Error Tracking

- React Error Boundaries for component-level errors
- Console logging in development mode
- User-friendly error messages in production

### Performance Monitoring

- Next.js built-in analytics ready
- Web Vitals tracking capability
- Bundle analysis support

## 🤝 Contributing

1. Follow TypeScript best practices
2. Use Shadcn/ui components when possible
3. Maintain responsive design principles
4. Include proper error handling
5. Test on multiple devices and browsers

## 📄 License

This project is part of the "What to Eat" application suite.
