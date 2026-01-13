# Portfolio Website - Dwi Cahyo Mulyo Nugroho

Modern, minimalist portfolio website built with Next.js 14 (App Router) and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, minimalist, and professional interface
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Subtle hover and scroll animations
- **SEO Optimized**: Meta tags and semantic HTML
- **Fast Performance**: Built with Next.js 14 App Router
- **Dark Theme**: Elegant dark color scheme with cyan accent

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.jsx          # Root layout with metadata
│   ├── page.jsx            # Main portfolio page (all sections)
│   └── globals.css         # Global styles & animations
├── public/                 # Static assets (images)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

## 📦 Installation

1. **Clone or create the project:**
```bash
mkdir portfolio && cd portfolio
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open in browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Sections

1. **Navbar** - Sticky navigation with smooth scroll
2. **Hero** - Name, role, and CTA buttons
3. **About** - Background, education, and achievements
4. **Projects** - Featured projects with tech stack
5. **Skills** - Technical skills organized by category
6. **Contact** - Email, phone, and social links
7. **Footer** - Copyright and credits

## 🎯 Customization

### Update Personal Information

Edit the content in `app/page.jsx`:

- **Hero Section**: Lines 70-95 (name, role, description)
- **About Section**: Lines 100-160 (bio, education, achievements)
- **Projects**: Lines 32-65 (project data array)
- **Skills**: Lines 68-75 (skills data array)
- **Contact**: Lines 285-310 (email, phone, social links)

### Add Project Images

1. Add images to `/public` folder
2. Update image paths in the projects array
3. Example: `image: '/project-name.jpg'`

### Change Colors

The accent color is cyan (cyan-400, cyan-500). To change:

1. Open `app/page.jsx`
2. Find/replace `cyan` with your preferred color (e.g., `blue`, `purple`, `green`)
3. Tailwind will handle the rest!

## 🚀 Build for Production

```bash
npm run build
npm start
```

## 📝 Deployment

Deploy easily on:

- **Vercel**: `vercel --prod`
- **Netlify**: Connect GitHub repo
- **Other platforms**: Build output is in `.next` folder

## 🔗 Links

Update these in the code:
- GitHub: Replace `https://github.com/dwicahyomn`
- LinkedIn: Replace `https://linkedin.com/in/dwicahyomn`
- Project demos: Add actual URLs to project links

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Dwi Cahyo Mulyo Nugroho
