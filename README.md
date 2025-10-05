# Mohamed Eid Latif - Portfolio Website

A clean, minimalist portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features a modern white/light theme design with smooth animations and showcases my projects, skills, and experience as a Software Engineer.

## 🚀 Features

- **Minimalist Design**: Clean, professional layout with white/light theme inspired by modern portfolios
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **SEO Optimized**: Built-in metadata and semantic HTML
- **Fast Performance**: Leveraging Next.js 14 with App Router
- **Type-Safe**: Written in TypeScript for better code quality

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository** (if not already in this directory):
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   ├── Navbar.tsx          # Navigation bar with smooth scroll
│   ├── Hero.tsx            # Hero section with intro
│   ├── About.tsx           # About me section
│   ├── Skills.tsx          # Skills showcase
│   ├── Projects.tsx        # Featured projects
│   ├── Education.tsx       # Education background
│   └── Contact.tsx         # Contact information & footer
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Design Philosophy

The portfolio uses a clean, minimalist design with:

- **White Background**: Clean, professional appearance
- **Accent Blue**: Used for interactive elements and highlights
- **Light Gray Sections**: Alternating sections for visual separation
- **Subtle Borders**: Card-based layouts with hover effects

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Next.js:
- **Netlify**: Use the Next.js plugin
- **Railway**: Connect your GitHub repo
- **AWS/GCP**: Use Docker or serverless deployment

## 📝 Customization

To customize the portfolio for yourself:

1. Update personal information in components:
   - `components/Hero.tsx` - Name, title, contact info
   - `components/About.tsx` - Bio and description
   - `components/Skills.tsx` - Your skills and technologies
   - `components/Projects.tsx` - Your projects with links
   - `components/Education.tsx` - Educational background
   - `components/Contact.tsx` - Contact details

2. Modify colors in `tailwind.config.ts`:
   - Change primary or accent color palettes

3. Update metadata in `app/layout.tsx`:
   - SEO title, description, and keywords

## 📄 License

This project is open source and available for personal use.

## 👤 Contact

- **Email**: mohamedlatif505@gmail.com
- **LinkedIn**: [linkedin.com/in/MohamedLatif5](https://linkedin.com/in/MohamedLatif5)
- **GitHub**: [github.com/MohamedLatif5](https://github.com/MohamedLatif5)

---

Built with ❤️ by Mohamed Eid Latif
