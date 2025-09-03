# SkillDossier.io - Career Growth & Mentorship Platform

A modern, responsive mentorship platform connecting learners with industry experts. Built with React, TypeScript, and Tailwind CSS, featuring smooth animations, dark/light themes, and accessibility-first design.

## 🚀 Features

### Core Functionality
- **Dashboard Overview**: Welcome screen with featured mentors and skill development courses
- **Mentor Profiles**: Detailed profiles with ratings, experience, and skills
- **Search & Discovery**: Find mentors by name, skills, or company
- **Skill Development**: Course recommendations and learning paths
- **Progress Tracking**: Personal learning journey and achievements

### User Experience
- **Theme Switching**: Seamless dark/light mode toggle
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Modern React**: Hooks-based architecture with context for state management
- **Tailwind CSS**: Utility-first styling with custom design system
- **Mock Data**: Realistic mentor profiles and course information
- **Performance**: Optimized animations and lazy loading

## 📱 Screenshots

### Dashboard
![Dashboard](https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2)
*Main dashboard with skill development courses and featured mentors*

### Mentors Page
![Mentors Page](https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2)
*Browse and search through mentor profiles*

### Mentor Profile
![Mentor Profile](https://images.pexels.com/photos/3184311/pexels-photo-3184311.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2)
*Detailed mentor profile with experience and skills*

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context + Hooks

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skilldossier-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Secondary**: Purple (#8B5CF6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Dark Theme**: Slate (900-50)

### Typography
- **Font Family**: System fonts (Inter fallback)
- **Headings**: 600-800 font weight
- **Body**: 400-500 font weight
- **Line Height**: 1.5 (body), 1.2 (headings)

### Spacing
- **Base Unit**: 4px (0.25rem)
- **Scale**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Focus Management**: Clear focus indicators and logical tab order
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Screen Reader Support**: Optimized for NVDA, JAWS, and VoiceOver

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

### Mobile Features
- Collapsible navigation
- Touch-optimized interactions
- Optimized typography scaling
- Simplified layouts for small screens

## 🔧 API Integration

Currently uses mock data for demonstration. Ready for API integration:

```typescript
// Example API service structure
export const apiService = {
  getMentors: () => Promise<Mentor[]>,
  getMentorById: (id: string) => Promise<Mentor>,
  getCourses: () => Promise<Course[]>,
  searchMentors: (query: string) => Promise<Mentor[]>
};
```

## 🌟 Future Enhancements

- **Real-time Chat**: Mentor-mentee messaging system
- **Video Calls**: Integrated video conferencing
- **Calendar Integration**: Schedule mentoring sessions
- **Payment System**: Subscription and session payments
- **Mobile App**: React Native companion app
- **AI Recommendations**: Machine learning-powered mentor matching

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **UI/UX Design**: Modern, accessible interface design
- **Frontend Development**: React TypeScript implementation
- **Animation**: Framer Motion integration
- **Accessibility**: WCAG compliance and testing

## 📞 Support

For support and questions:
- Create an issue in the repository
- Email: support@skilldossier.io
- Documentation: [docs.skilldossier.io](https://docs.skilldossier.io)

---

Built with ❤️ for the developer community. Empowering careers through mentorship.