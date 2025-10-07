# Gerdin Manpower Inc. Website

A modern, responsive website for Gerdin Manpower Inc. built with HTML and TailwindCSS.

## Project Structure

```
gerdin/
├── src/
│   ├── css/
│   │   └── input.css           # TailwindCSS input file
│   ├── pages/                  # Source pages (if needed)
│   └── assets/                 # Images, icons, etc.
├── dist/
│   ├── css/
│   │   └── style.css          # Compiled CSS (generated)
│   ├── index.html             # Who We Are (Homepage)
│   ├── why-choose-us.html     # Why Choose Us?
│   ├── who-we-serve.html      # Who We Serve and Place
│   ├── job-openings.html      # Job Openings
│   └── contact.html           # Contact Us
├── tailwind.config.js         # TailwindCSS configuration
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Pages

1. **Who We Are** (`index.html`) - Homepage with company introduction
2. **Why Choose Us?** (`why-choose-us.html`) - Company advantages and benefits
3. **Who We Serve and Place** (`who-we-serve.html`) - Industries and professionals served
4. **Job Openings** (`job-openings.html`) - Current job opportunities
5. **Contact Us** (`contact.html`) - Contact form and company information

## Features

### Design & Layout
- **Responsive Design**: Mobile-first approach with full responsiveness
- **Modern UI**: Clean, professional design with TailwindCSS
- **Custom Color Scheme**: Gerdin blue theme with professional grays
- **Typography**: Inter and Poppins fonts for readability and elegance

### Components
- **Navigation**: Sticky header with mobile hamburger menu
- **Hero Sections**: Engaging banners on each page
- **Cards**: Professional content cards with hover effects
- **Forms**: Contact form with file upload capability
- **Footer**: Comprehensive site footer with links and contact info

### Interactive Elements
- Mobile-responsive navigation menu
- Hover effects on buttons and cards
- Form validation (basic)
- Smooth scrolling and transitions

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd gerdin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build CSS**
   ```bash
   npm run build
   ```

4. **For development (watch mode)**
   ```bash
   npm run dev
   ```

5. **Serve the website locally**
   ```bash
   npm run serve
   ```

## Development

### Available Scripts

- `npm run dev` - Start TailwindCSS in watch mode for development
- `npm run build` - Build and minify CSS for production
- `npm run serve` - Start a local HTTP server to preview the site

### Customization

#### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'gerdin-blue': { /* custom blue shades */ },
  'gerdin-gray': { /* custom gray shades */ }
}
```

#### Typography
Fonts are configured in `src/css/input.css` and `tailwind.config.js`

#### Content
- Update company information in all HTML files
- Replace placeholder contact information
- Add actual job listings
- Update company description and services

## Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Upload the `dist/` folder contents to your web server**

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization Notes

### To Update Company Information:
1. Replace `[Phone Number]`, `[Email Address]`, `[Company Address]` placeholders
2. Update company description and services
3. Add actual job listings to the job openings page
4. Update hero section content based on your requirements

### To Add Images:
1. Place images in `src/assets/` folder
2. Reference them in HTML with relative paths: `./assets/image.jpg`
3. Add image optimization if needed

### To Modify Styles:
1. Edit `src/css/input.css` for custom styles
2. Modify `tailwind.config.js` for theme customization
3. Run `npm run dev` to see changes in real-time

## Next Steps

The layout structure is complete and ready for content. Please provide the specific content for each section so I can populate:

1. **Who We Are** - Company history, mission, vision, values
2. **Why Choose Us?** - Competitive advantages, benefits, testimonials
3. **Who We Serve and Place** - Detailed industry descriptions and professional categories
4. **Job Openings** - Actual job listings and application process
5. **Contact Us** - Real contact information and location details

The current pages have placeholder content that can be easily replaced with your actual company information.