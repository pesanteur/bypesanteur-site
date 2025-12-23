# bypesanteur.com

Personal website and portfolio for bypesanteur — AI tools and content for healthcare.

## Brand

- **Tagline**: Physician. Builder. Creator. Discussing and building AI that actually helps.
- **Colors**: Deep Orange (#E65100), Charcoal (#3D405B), Sage (#81B29A), Cream (#F4F1DE)
- **Typography**: Libre Baskerville (display), Inter (body)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Configuration

### 1. Formspree (Contact Form)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Copy your form endpoint
4. Update `components/Contact.tsx` — replace `YOUR_FORM_ID` with your actual form ID

### 2. Social Links
Update the URLs in `components/SocialLinks.tsx`:
- LinkedIn
- Twitter/X
- YouTube
- TikTok
- Instagram

### 3. Profile Photo
Replace the placeholder in `components/About.tsx`:
1. Add your photo to `/public/photo.jpg`
2. Uncomment the `<img>` tag and remove the placeholder `<span>`

### 4. Product URLs
Update the `href` values in `components/Products.tsx` when your subdomains go live:
- neocortex.bypesanteur.com
- memoreps.bypesanteur.com

### 5. Contact Email
Update the email address in `components/Contact.tsx` (currently `hello@bypesanteur.com`)

## Deployment (Vercel)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

Or deploy via CLI:
```bash
npm i -g vercel
vercel
```

## Project Structure

```
bypesanteur-site/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Homepage
├── components/
│   ├── Logo.tsx         # Stacked wordmark
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section + photo
│   ├── Products.tsx     # Product cards
│   ├── Subscribe.tsx    # Substack CTA
│   ├── Contact.tsx      # Contact form
│   ├── Footer.tsx       # Footer
│   └── SocialLinks.tsx  # Social media icons
├── public/              # Static assets
├── tailwind.config.js   # Brand colors + fonts
└── package.json
```

## Brand Guidelines

Full brand guidelines available in `bypesanteur-brand-guidelines-v1.docx`

---

Built by [Pesanteur](https://bypesanteur.com)
