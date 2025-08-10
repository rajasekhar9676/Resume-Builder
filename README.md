# 🤖 AI Resume Builder

A modern, AI-powered resume builder built with Next.js, TypeScript, and Framer Motion. Create professional resumes with intelligent suggestions and beautiful templates.

## ✨ Features

### 🎨 **Modern Design**
- Beautiful, responsive UI with smooth animations
- Professional color schemes and gradients
- Mobile-friendly design
- Dark/light theme support

### 🤖 **AI-Powered Features**
- Intelligent content suggestions
- Smart resume optimization
- ATS-friendly formatting
- Professional writing assistance

### 📄 **Resume Builder**
- Real-time live preview
- Multiple sections (Personal Info, Experience, Education, Skills)
- Drag-and-drop functionality
- Template customization

### 🎯 **Professional Templates**
- 8+ professionally designed templates
- Industry-specific designs
- ATS-optimized layouts
- Easy template switching

### 🔐 **User Authentication**
- Secure login/register system
- Social media integration
- Password recovery
- User profile management

### 📤 **Export Options**
- PDF download
- DOCX export
- Print-friendly formatting
- Share functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-resume-builder.git
   cd ai-resume-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── resume/            # Resume builder
│   ├── templates/         # Template gallery
│   └── login/             # Authentication
├── camponents/            # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer component
│   └── AISuggestions.tsx  # AI suggestions panel
└── styles/                # Global styles
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Emoji icons (lightweight)
- **Deployment**: Vercel (recommended)

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (`#3B82F6` to `#6366F1`)
- **Secondary**: Indigo gradient (`#6366F1` to `#8B5CF6`)
- **Accent**: Purple gradient (`#8B5CF6` to `#EC4899`)
- **Background**: Light gray gradients
- **Text**: Dark gray (`#1F2937`)

### Typography
- **Headings**: Bold, large fonts
- **Body**: Medium weight, readable
- **UI Elements**: Medium weight, clean

### Animations
- **Entrance**: Fade in with slide up
- **Hover**: Scale and color transitions
- **Page Transitions**: Smooth fade effects

## 📱 Pages

### 🏠 **Home Page** (`/`)
- Hero section with call-to-action
- Feature highlights
- Statistics showcase
- Professional testimonials

### 📄 **Resume Builder** (`/resume`)
- Interactive form sections
- Real-time preview
- AI suggestions panel
- Export functionality

### 🎨 **Templates** (`/templates`)
- Template gallery
- Category filtering
- Preview functionality
- Template selection

### 🔐 **Authentication** (`/login`)
- Login/Register forms
- Social media integration
- Password recovery
- User onboarding

## 🤖 AI Features

### Content Suggestions
- **Professional Summary**: AI-generated summaries based on experience
- **Experience Descriptions**: Action-oriented bullet points
- **Skill Recommendations**: Industry-relevant skills
- **Keyword Optimization**: ATS-friendly keywords

### Smart Features
- **Content Analysis**: Real-time feedback on resume quality
- **Industry Matching**: Tailored suggestions for specific industries
- **Grammar Check**: Professional writing assistance
- **Format Optimization**: ATS compatibility checking

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Similar to Vercel
- **Railway**: Full-stack deployment
- **AWS**: Enterprise deployment

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# AI Services (optional)
OPENAI_API_KEY=your-openai-key
```

### Customization
- **Colors**: Modify Tailwind config
- **Templates**: Add new templates in `/templates`
- **AI**: Integrate with OpenAI or other AI services
- **Database**: Add user data persistence

## 📈 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Bundle Size**: Optimized with Next.js
- **Loading Speed**: Fast initial load with lazy loading
- **SEO**: Optimized meta tags and structure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **OpenAI** for AI capabilities inspiration

## 📞 Support

- **Email**: support@resumeai.com
- **Documentation**: [docs.resumeai.com](https://docs.resumeai.com)
- **Issues**: [GitHub Issues](https://github.com/yourusername/ai-resume-builder/issues)

---

**Made with ❤️ for job seekers worldwide**
