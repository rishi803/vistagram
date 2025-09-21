# 📸 Vistagram

A modern, Instagram-inspired social media platform built with Next.js 15, featuring real-time image sharing, camera capture, and social engagement features.

![Vistagram Preview](https://vistagram-neon.vercel.app/)

## ✨ Features

### 🎯 Core Functionality
- **📷 Camera Capture**: Real-time photo capture using device camera
- **☁️ Image Upload**: Seamless image upload and storage via Cloudinary
- **📱 Timeline Feed**: Instagram-style chronological post feed
- **❤️ Social Engagement**: Like and share posts with real-time counters
- **🔐 User Authentication**: Secure JWT-based authentication system
- **♾️ Infinite Scroll**: Smooth pagination with optimized loading

### 🎨 User Experience
- **📱 Responsive Design**: Mobile-first, responsive layout
- **🎭 Modern UI**: Beautiful interface built with Tailwind CSS and Shadcn/UI
- **⚡ Performance Optimized**: Image optimization, lazy loading, and caching
- **🔔 Toast Notifications**: Color-coded notifications for user actions
- **🛡️ Error Handling**: Comprehensive error boundaries and fallbacks

### 🚀 Technical Features
- **⚡ Next.js 15**: Latest App Router with Server Components
- **🗄️ MongoDB**: NoSQL database with Mongoose ODM
- **🔒 JWT Authentication**: Secure token-based authentication
- **☁️ Cloudinary Integration**: Professional image hosting and optimization
- **🧪 Testing**: Jest and React Testing Library setup
- **📦 TypeScript**: Full type safety throughout the application

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI components
- **Backend**: Next.js API Routes, JWT authentication
- **Database**: MongoDB with Mongoose ODM
- **Image Storage**: Cloudinary CDN
- **Testing**: Jest, React Testing Library
- **Development**: ESLint, TypeScript compiler

### Project Structure
```
vistagram/
├── 📁 app/                          # Next.js App Router
│   ├── 📁 api/                      # API Routes
│   │   ├── 📁 auth/                 # Authentication endpoints
│   │   │   ├── login/route.ts       # User login
│   │   │   └── register/route.ts    # User registration
│   │   ├── 📁 posts/                # Post management
│   │   │   ├── [id]/
│   │   │   │   ├── like/route.ts    # Like/unlike posts
│   │   │   │   └── share/route.ts   # Share posts
│   │   │   └── route.ts             # CRUD operations
│   │   ├── upload/route.ts          # Image upload
│   │   └── health/route.ts          # Health check
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page (timeline)
├── 📁 components/                   # React components
│   ├── 📁 ui/                       # Shadcn/UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   └── skeleton.tsx
│   ├── ErrorBoundary.tsx            # Error handling
│   ├── LoginPrompt.tsx              # Authentication modal
│   ├── loading-spinner.tsx          # Loading states
│   ├── Navbar.tsx                   # Navigation component
│   ├── PostSkeleton.tsx             # Loading skeletons
│   ├── timeline.tsx                 # Main timeline component
│   ├── ToastProvider.tsx            # Notification system
│   └── upload-form.tsx              # Camera and upload form
├── 📁 lib/                          # Utilities and configurations
│   ├── 📁 models/                   # Database schemas
│   │   ├── post.ts                  # Post model
│   │   └── user.ts                  # User model
│   ├── auth-context.tsx             # Authentication context
│   ├── auth.ts                      # JWT utilities
│   ├── cloudinary.ts                # Cloudinary configuration
│   ├── db.ts                        # Database connection
│   └── utils.ts                     # Helper functions
├── 📁 __tests__/                    # Test files
│   └── api.test.ts                  # API endpoint tests
├── 📁 scripts/                      # Utility scripts
│   └── seed.ts                      # Database seeding
├── components.json                  # Shadcn/UI configuration
├── jest.config.js                   # Jest configuration
├── jest.setup.ts                    # Jest setup file
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account
- Cloudinary account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vistagram
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create `.env.local` file:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/vistagram
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 API Documentation

### Authentication Endpoints

#### `POST /api/auth/register`
Register a new user account.
```json
{
  "username": "johndoe",
  "password": "securepassword"
}
```

#### `POST /api/auth/login`
Authenticate user and receive JWT token.
```json
{
  "username": "johndoe",
  "password": "securepassword"
}
```

### Posts Endpoints

#### `GET /api/posts?page=1`
Fetch posts with pagination.
- **Query Parameters**: `page` (optional, default: 1)
- **Response**: Array of posts with pagination info

#### `POST /api/posts`
Create a new post (requires authentication).
```json
{
  "username": "johndoe",
  "imageUrl": "https://example.com/image.jpg",
  "caption": "Amazing sunset!"
}
```

#### `PATCH /api/posts/[id]/like`
Like or unlike a post (requires authentication).

#### `PATCH /api/posts/[id]/share`
Share a post and get shareable link (requires authentication).

### Upload Endpoint

#### `POST /api/upload`
Upload image with caption (requires authentication).
- **Content-Type**: `multipart/form-data`
- **Fields**: `image` (file), `caption` (string)



## 🎨 Customization

### Styling
The application uses Tailwind CSS with custom design tokens. Key customization points:

- **Colors**: Defined in `tailwind.config.js`
- **Components**: Shadcn/UI components in `components/ui/`
- **Global Styles**: `app/globals.css`

### Adding New Features
1. **New API Routes**: Add to `app/api/` directory
2. **New Components**: Add to `components/` directory
3. **Database Models**: Add to `lib/models/`
4. **Utilities**: Add to `lib/` directory

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run seed` - Seed database with sample data


## 🧪 Testing  (future-implementation)

### Run Tests
```bash
# Run all frontend component tests
npm test

# Run tests in watch mode for development
npm run test:watch

# Run tests with coverage report
npm run test -- --coverage
```

### Test Structure
- **Component Tests**: Test React components with React Testing Library
- **User Interaction Tests**: Test user interactions and form submissions
- **Error Handling Tests**: Test error states and edge cases
- **Mock Integration**: Test components with mocked dependencies

### Test Coverage
The test suite covers:
- ✅ **Timeline Component**: Post rendering, infinite scroll, like/share functionality
- ✅ **Upload Form**: Camera capture, form validation, image upload
- ✅ **Login Prompt**: Authentication flow, error handling
- ✅ **Navigation**: User menu, logout functionality
- ✅ **Error Boundaries**: Graceful error handling and fallbacks

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shadcn/UI](https://ui.shadcn.com/) - Beautiful UI components
- [MongoDB](https://www.mongodb.com/) - Database
- [Cloudinary](https://cloudinary.com/) - Image management
- [React Hot Toast](https://react-hot-toast.com/) - Toast notifications



---

**Built with ❤️ using Next.js 15 and modern web technologies.**
