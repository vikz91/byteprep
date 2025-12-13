# 🚀 BytePrep

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)
![Auth0](https://img.shields.io/badge/Auth0-Enabled-green?style=for-the-badge&logo=auth0)
![MongoDB](https://img.shields.io/badge/MongoDB-Ready-47a248?style=for-the-badge&logo=mongodb)

**Learn Data Structures & Algorithms in byte-sized screens**

[Features](#-features) • [Getting Started](#-getting-started) • [Tech Stack](#-tech-stack) • [Roadmap](#-roadmap)

</div>

---

## 📖 About

**BytePrep** is a hyper-casual, mobile-first web application that helps users learn **Data Structures & Algorithms (DSA)** in bite-sized, digestible screens. The mission is to replace doom-scrolling with meaningful micro-learning experiences.

Each topic is displayed as a single mobile-first page with swipeable tabs containing concepts, pseudocode, examples, JavaScript solutions, FAANG interview questions, and optimization tips. Perfect for on-the-go learning and interview preparation.

---

## ✨ Features

### 🎯 MVP (Minimum Viable Product)

- ✅ **70 problems directly stored in frontend** - All content is statically generated and optimized for fast loading
- ✅ **Problem and pattern categorization** - Organized by difficulty levels (Easy, Intermediate, Hard, Tough) and DSA patterns
- ✅ **Swipeable tabs** - Smooth horizontal navigation between Concept, Pseudocode, Examples, JavaScript Solutions, FAANG Questions, and Tips
- ✅ **Basic Next.js app** - Built with Next.js 16 App Router for optimal performance
- ✅ **ShadCN integration** - Beautiful, accessible UI components with consistent design system

### 🚀 Stage 2 (Current Development)

- ✅ **Auth0 integration** - Secure user authentication and authorization
- ✅ **Upgraded to Next.js 16** - Latest features and performance improvements
- ✅ **Data from MongoDB** - Dynamic content management with database integration
- ✅ **User authorization** - Role-based access control and protected routes
- ✅ **User profile** - Personalized dashboard with user information and preferences
- ✅ **User progress tracking** - Monitor learning journey and completion status
- ✅ **Questions tabs (prebaked)** - Curated interview questions with solutions
- ✅ **UI enhancements** - Improved mobile experience with better animations and interactions
- ✅ **Caching** - Optimized data fetching with intelligent caching strategies

### 🎓 Stage 3 (Future Roadmap)

- 🔄 **AI-generated questions** - Unlimited question variants beyond the initial 5 prebaked options
- 🔄 **3rd party embedded code execution environment** - Run and test code directly in the browser
- 🔄 **Data analytics** - Comprehensive learning analytics and progress insights
- 🔄 **Streaks** - Gamification with daily learning streaks and achievements
- 🔄 **Plan subscription** - Premium features and advanced content access
- 🔄 **AI-enabled personal guidance** - Personalized learning recommendations based on progress and performance

---

## 🛠️ Tech Stack

### Core Framework
- **Next.js 16.0** - React framework with App Router
- **React 19.2** - UI library
- **TypeScript 5.0** - Type-safe development

### Styling & UI
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **ShadCN UI** - High-quality component library
- **Lucide React** - Beautiful icon library
- **Geist Font** - Modern typography

### Authentication & Database
- **Auth0** - Identity and access management
- **MongoDB** - NoSQL database for dynamic content

### Additional Libraries
- **React Swipeable** - Touch gesture handling
- **React Syntax Highlighter** - Code syntax highlighting
- **Class Variance Authority** - Component variant management

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher
- **pnpm** (recommended) or npm/yarn
- **MongoDB** connection string (for Stage 2+)
- **Auth0** account and credentials (for Stage 2+)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/byte-prep.git
   cd byte-prep
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Auth0 Configuration (Stage 2+)
   AUTH0_SECRET='your-auth0-secret'
   AUTH0_BASE_URL='http://localhost:3000'
   AUTH0_ISSUER_BASE_URL='https://your-tenant.auth0.com'
   AUTH0_CLIENT_ID='your-client-id'
   AUTH0_CLIENT_SECRET='your-client-secret'

   # MongoDB Configuration (Stage 2+)
   MONGODB_URI='your-mongodb-connection-string'
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

---

## 📁 Project Structure

```
byte-prep/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── [difficulty]/      # Dynamic route for difficulty levels
│   │   ├── api/               # API routes
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── navigation/        # Navigation components
│   │   ├── ui/                # ShadCN UI components
│   │   └── layout/            # Layout components
│   ├── lib/                   # Utility functions
│   │   ├── auth0.ts          # Auth0 configuration
│   │   └── content.ts        # Content management
│   └── types/                 # TypeScript type definitions
├── data/                      # Static content (MVP)
│   └── patterns/             # JSON pattern files
├── public/                    # Static assets
└── package.json
```

---

## 🎨 Design Principles

- **Mobile-First** - Optimized for mobile devices with responsive design
- **Minimalist** - Clean, uncluttered interface focused on learning
- **Fast** - Static generation and caching for optimal performance
- **Accessible** - WCAG compliant components and keyboard navigation
- **Swipeable** - Intuitive touch gestures for tab navigation

---

## 📝 Content Structure

Each topic follows a structured format with multiple tabs:

1. **Concept** - Core explanation of the algorithm/pattern
2. **Pseudocode** - Step-by-step algorithmic approach
3. **Examples** - Multiple input/output examples with explanations
4. **JavaScript** - Complete solutions with time/space complexity
5. **FAANG Questions** - Real interview questions from top tech companies
6. **Tips** - Optimization strategies and best practices

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is private and proprietary. All rights reserved.

---

## 👤 Author

**Abhishek Deb**

- Website: [byteprep.dev](https://byteprep.dev)
- Twitter: [@byteprep](https://twitter.com/byteprep)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) for the amazing framework
- [ShadCN](https://ui.shadcn.com) for the beautiful UI components
- [Auth0](https://auth0.com) for authentication services
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework

---

<div align="center">

**Made with ❤️ for developers preparing for coding interviews**

⭐ Star this repo if you find it helpful!

</div>
