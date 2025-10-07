# Gerdin Manpower Inc. - Next.js + Sanity CMS

A modern, responsive website built with Next.js 14 and Sanity CMS for content management.

## 🚀 Features

- **Next.js 14** with App Router
- **Sanity CMS** for content management
- **TailwindCSS** for styling
- **TypeScript** for type safety
- **Responsive Design** with mobile-first approach
- **SEO Optimized** with proper meta tags
- **Scroll Animations** with Intersection Observer
- **Job Application System** with form validation
- **Dynamic Content** from Sanity CMS

## 📁 Project Structure

```
gerdin/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── Common/           # Shared components
│   │   ├── Hero/             # Hero section
│   │   ├── Layout/           # Layout components
│   │   └── Navigation/       # Navigation components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   ├── types/                # TypeScript types
├── sanity/                   # Sanity CMS configuration
│   ├── schemas/             # Content schemas
│   └── lib/                 # Sanity client
├── public/                  # Static assets
└── dist/                    # Original HTML version (legacy)
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Sanity

1. **Create Sanity account** at [sanity.io](https://sanity.io)
2. **Create new project**:
   ```bash
   npm install -g @sanity/cli
   sanity init
   ```
3. **Get your Project ID and Dataset name**
4. **Copy environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
5. **Update `.env.local`** with your Sanity credentials:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_api_token_here
   ```

### 3. Deploy Sanity Studio

```bash
sanity deploy
```

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the website.

### 5. Access Sanity Studio

Visit your deployed Sanity Studio (e.g., `yourproject.sanity.studio`) to add content.

## 📊 Content Types (Schemas)

### Hero Content
- Rotating homepage hero sections
- Fields: headline, subheadline, CTA text/link, order

### Pages
- Dynamic page content with sections
- Fields: title, slug, meta description, banner, content blocks

### Job Openings
- Job listings with categories and details
- Fields: title, company, location, category, description, requirements

### Company Information
- Contact details, address, business hours
- Fields: company name, address, phone, email, map coordinates

### Social Media
- Social media links and profiles
- Fields: platform, URL, display order

### Navigation
- Dynamic navigation menus
- Fields: menu items with labels and links

## 🎨 Styling

The project uses TailwindCSS with custom Gerdin brand colors:

- **Primary Green**: `gerdin-green-*`
- **Dark Green**: `gerdin-dark-green`
- **Gray Scale**: `gerdin-gray-*`
- **Blue Accents**: `gerdin-blue-*`

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run type checking
npm run type-check

# Run ESLint
npm run lint
```

## 📱 Components

### Navigation
- `Navbar` - Main navigation with scroll effects
- `MobileDrawer` - Mobile menu drawer

### Hero
- `HeroSection` - Homepage hero with rotating content

### Common
- `AnimatedSection` - Scroll-triggered animations
- `Footer` - Site footer with company info

## 🔗 API Routes

The project uses Sanity's Content API for data fetching:

- `getHeroContents()` - Fetch hero content
- `getActiveJobOpenings()` - Fetch job listings
- `getCompanyInfo()` - Fetch company information
- `getSocialMediaLinks()` - Fetch social media links

## 📈 Performance

- **Image Optimization** with Next.js Image component
- **Code Splitting** with Next.js App Router
- **Static Generation** for better performance
- **Optimized Fonts** with Google Fonts preload

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The project can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 📞 Support

For questions or support, contact:
- **Email**: gerdinmanpower@yahoo.com
- **Phone**: +63 02-2560521

---

Built with ❤️ using Next.js and Sanity CMS