<<<<<<< HEAD
# Spendora
Every expense hides a story — Spendora uncovers it and turns paradox into clarity.
=======
# SPENDORA - AI Finance Coach & Tracker

**Team ParaX** | **Pandora Paradox × Emerald Theme**

SPENDORA is an interactive web application that combines AI-powered financial coaching with intelligent expense tracking. Built with the philosophy that every spending choice opens Pandora's box of consequences, our Emerald Oracle guides users toward financial wisdom.

## 🌟 Features

### Core Functionality
- **Smart Expense Tracking**: Upload bank statements (PDF/CSV/Images) with automatic parsing and categorization
- **AI Finance Coach**: Spendora, your personal Emerald Oracle, provides contextual advice using Gemini API
- **Budget Management**: Set monthly budgets with 80% threshold alerts via email
- **Interactive Dashboard**: Visual charts, spending analysis, and transaction management
- **Educational Hub**: Curated YouTube content for financial literacy

### Security & Privacy
- **Consent-First Approach**: Blocking modal before any file upload with privacy warnings
- **Data Encryption**: TLS in transit, secure storage practices
- **User Control**: One-click data deletion, no third-party sharing
- **Authentication**: Email/password + Google OAuth integration

### Hackathon Features
- **Feature Validator**: Built-in demo toolkit with visual overlays and validation reports
- **Emerald Gamification**: Collect emeralds through feedback and engagement
- **Responsive Design**: Mobile-first PWA-ready architecture

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Modern web browser

### Installation

```bash
# Clone or navigate to project directory
cd spendora

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### First Time Setup
1. **Create Account**: Sign up with email/password or Google
2. **Set Budget**: Navigate to Upload page and set your monthly budget (required)
3. **Upload Data** (Optional): Upload bank statements for automatic tracking
4. **Explore Dashboard**: View spending insights and budget progress
5. **Chat with Spendora**: Use the AI coach bubble for personalized advice

## 📱 User Journey

### Onboarding Flow
```
Landing → Create Account → Upload & Budget → Dashboard → Coach Interaction
```

### Key Pages
- **Landing**: Hero with emerald orb animation, feature showcase
- **Dashboard**: Budget overview, spending charts, transaction table with 80% alerts
- **Upload**: File parsing with consent modal, budget setup
- **Learn**: 8+ curated financial education videos with progress tracking
- **Feedback**: Star ratings, emerald collection, Team ParaX contact
- **Feature Validator**: Hackathon demo toolkit with validation overlay

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0B0F0E` (Near-black)
- **Emerald Primary**: `#00E676` (Bright emerald)
- **Emerald Secondary**: `#00C853` (Deep emerald)
- **Text Primary**: `#FFFFFF` (White)
- **Accent Colors**: Success `#4CAF50`, Warning `#FF9800`, Error `#F44336`

### Typography
- **Headers**: Bold, emerald accents
- **Body**: Clean sans-serif, high contrast
- **Interactive**: Emerald glow effects on hover/focus

## 🏗️ Architecture

### Frontend Stack
- **React 18** with functional components and hooks
- **React Router DOM** for navigation and protected routes
- **Chart.js + React-Chartjs-2** for data visualization
- **Lucide React** for consistent iconography
- **CSS Custom Properties** for theming

### Data Management
- **LocalStorage** for demo persistence (production: Firebase/Supabase)
- **Context API** for authentication state
- **JSON structure** for transactions, budgets, feedback

### File Processing Pipeline
```
Upload → Consent Modal → File Type Detection → Parsing (PDF/CSV/OCR) → 
Categorization → User Review → Storage
```

## 🔧 Configuration

### Environment Variables (Production)
```env
REACT_APP_GEMINI_API_KEY=your_gemini_api_key
REACT_APP_FIREBASE_CONFIG=your_firebase_config
REACT_APP_SENDGRID_API_KEY=your_sendgrid_key
```

### Supported File Formats
- **PDF**: Bank statements, passbooks
- **CSV**: Transaction exports
- **Images**: JPG, PNG (OCR processing)
- **Size Limit**: 10MB per file

## 🧪 Testing & Validation

### Feature Validator
Access `/feature-validator` (authenticated users) to run comprehensive checks:
- Route protection and accessibility
- Coach bubble visibility rules
- Consent modal functionality
- Budget requirement enforcement
- Chart rendering with data/empty states
- Alert system at 80% threshold
- Footer content completeness
- Learn page link validation

### Manual Testing Checklist
- [ ] Account creation and login
- [ ] File upload with consent flow
- [ ] Budget setup and dashboard access
- [ ] Chart interactions and filtering
- [ ] Transaction editing and deletion
- [ ] Coach bubble responses
- [ ] Alert triggers at 80% budget
- [ ] Learn page video tracking
- [ ] Feedback submission and emerald collection
- [ ] Mobile responsiveness

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options
- **Netlify**: Drag & drop `build/` folder
- **Vercel**: Connect GitHub repository
- **Firebase Hosting**: `firebase deploy`

### Performance Optimizations
- Code splitting with React.lazy
- Image optimization and lazy loading
- Chart.js tree shaking
- CSS minification and compression

## 📊 Analytics & Monitoring

### Key Metrics
- Onboarding completion rate (Create Account → Budget set)
- Upload success rate (PDF/CSV parsing accuracy)
- Coach engagement (sessions/user, resolved prompts)
- Budget alert action rate (80% threshold → user response)
- Learn content consumption (video clicks, completion tracking)

### Error Tracking
- File parsing failures
- Authentication errors
- Chart rendering issues
- API timeout handling

## 🔐 Security Considerations

### Data Protection
- **No Gmail password storage**: OAuth 2.0 only
- **PII minimization**: Account numbers redacted
- **Session security**: HTTP-only cookies, JWT expiration
- **Input validation**: File type/size restrictions, XSS prevention

### Privacy Compliance
- Explicit consent before data processing
- Clear retention policies (30/60/90 days)
- User-initiated data deletion
- No third-party analytics without consent

## 🤝 Contributing

### Development Workflow
1. Fork repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Follow coding standards (ESLint + Prettier)
4. Test with Feature Validator
5. Submit pull request

### Code Style
- Functional components with hooks
- CSS modules or styled-components
- Consistent naming: camelCase for JS, kebab-case for CSS
- Comment complex logic and API integrations

## 📞 Support & Contact

### Team ParaX
- **Email**: team@parax.dev
- **GitHub**: @parax
- **Twitter**: @parax_dev

### Feedback Channels
- In-app feedback form (earns emeralds!)
- GitHub issues for bugs
- Feature requests via discussions

## 📄 License

Educational budgeting tool - not investment advice.
© 2025 Team ParaX. All rights reserved.

---

**Built with 💚 for financial empowerment**

*"Unlock emerald wisdom, master Pandora's paradox of spending"*
>>>>>>> 066af2f (SPENDORA app with SMS integration)
