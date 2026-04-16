# E-Commerce Admin Dashboard

A professional, responsive e-commerce admin dashboard built with Next.js, React, Tailwind CSS, and TypeScript. Features a secure login system and comprehensive product management interface.

## Features

✨ **Authentication**
- Email and password validation
- Secure login with localStorage persistence
- Protected dashboard routes

📊 **Dashboard**
- Statistics overview cards
- Product management with search functionality
- Responsive design (mobile, tablet, desktop)
- Dark mode professional theme

🎨 **UI/UX**
- Responsive sidebar navigation
- Top header with user profile dropdown
- Mobile hamburger menu
- Table view for desktop, card view for mobile
- Clean, modern design with Tailwind CSS

🔧 **Technology Stack**
- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun as package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd ecommerce-admin-dashboard
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Login Credentials

The demo accepts any valid email and password combination. There are no hardcoded credentials to validate against.

**Validation Rules:**
- **Email**: Must be a valid email format (e.g., `admin@example.com`)
- **Password**: Minimum 6 characters

**Demo Login Examples:**
- Email: `admin@example.com` | Password: `password123`
- Email: `user@company.com` | Password: `securepass`
- Email: `test@demo.org` | Password: `123456`

## Project Structure

```
app/
├── layout.tsx              # Root layout with auth provider
├── page.tsx                # Login page
├── providers.tsx           # Authentication context
└── dashboard/
    ├── layout.tsx          # Dashboard layout with sidebar
    └── page.tsx            # Dashboard home with stats

components/
├── ui/                     # shadcn/ui components
└── dashboard/
    ├── header.tsx          # Top navigation bar
    ├── sidebar.tsx         # Left sidebar navigation
    ├── product-list.tsx    # Product management list
    └── stats-card.tsx      # Statistics card component

lib/
└── utils.ts                # Utility functions

public/                      # Static assets
```

## File Descriptions

### Authentication Files
- **`app/providers.tsx`**: React Context for authentication state management
  - `AuthProvider`: Wraps the app to provide auth context
  - `useAuth()`: Hook to access authentication state
  - Login validation with email and password checks
  - localStorage persistence for user data

- **`app/page.tsx`**: Login page component
  - Email input with validation
  - Password input with minimum length requirement
  - Error messaging
  - Responsive design with gradient background

### Dashboard Files
- **`app/dashboard/layout.tsx`**: Dashboard layout wrapper
  - Protected route (redirects to login if not authenticated)
  - Integrates sidebar and header
  - Responsive flex layout

- **`app/dashboard/page.tsx`**: Dashboard home page
  - Statistics cards showing key metrics
  - Product list section
  - Grid layout for stats (1-4 columns based on screen size)

### Components
- **`components/dashboard/header.tsx`**: Top navigation header
  - User profile dropdown
  - Logout functionality
  - Notification bell icon
  - Responsive design

- **`components/dashboard/sidebar.tsx`**: Left navigation sidebar
  - Navigation menu with active link highlighting
  - Mobile responsive (hamburger menu on small screens)
  - Logo/branding section
  - Footer version info

- **`components/dashboard/product-list.tsx`**: Product management
  - Displays 8 sample products with mock data
  - Search/filter functionality
  - Desktop: Table view with full details
  - Mobile: Card view layout
  - Action buttons (view, edit, delete)
  - Stock status indicators

- **`components/dashboard/stats-card.tsx`**: Statistics card
  - Reusable card component for metrics
  - Icon, value, and trend display
  - Positive/negative trend indicators
  - Responsive and accessible

## Key Features Explained

### Authentication System
The app uses React Context API for authentication state management:
```typescript
// Access authentication anywhere in the app
const { isAuthenticated, user, login, logout } = useAuth()
```

### Protected Routes
Dashboard routes are protected - users are automatically redirected to login if not authenticated.

### Responsive Design
- **Mobile** (< 768px): Hamburger sidebar menu, card-based product list
- **Tablet** (768px - 1024px): Static sidebar, table-based product list
- **Desktop** (> 1024px): Full sidebar, enhanced table layout

### Mock Data
The product list contains 8 hardcoded sample products. No API calls are made - all data is static.

## Customization

### Colors and Theme
Edit the CSS variables in `app/globals.css` to customize the color scheme:
```css
:root {
  --background: 10 14 23;
  --primary: 59 130 246;
  --accent: 34 197 94;
  /* ... more colors */
}
```

### Adding Navigation Items
Modify the `navItems` array in `components/dashboard/sidebar.tsx`:
```typescript
const navItems = [
  {
    label: 'New Page',
    href: '/dashboard/new-page',
    icon: IconName,
  },
  // ...
]
```

### Changing Product Data
Update the `mockProducts` array in `components/dashboard/product-list.tsx` to add or modify products.

## Deployment

### Deploy to Vercel (Recommended)

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy with Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your app is live!

### Deploy to Netlify

1. **Build the project**
   ```bash
   pnpm build
   # or
   npm run build
   ```

2. **Deploy to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder, or
   - Connect your GitHub repository for automatic deployments
   - Configure build command: `next build`
   - Configure publish directory: `.next`

### Deploy to Self-Hosted Server

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Start the production server**
   ```bash
   pnpm start
   # or
   npm start
   ```

3. **Use PM2 for process management (optional)**
   ```bash
   npm install -g pm2
   pm2 start pnpm --name "ecommerce-dashboard" -- start
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized for fast page loads
- Server-side rendering with Next.js
- Efficient component rendering with React
- Responsive images and lazy loading ready
- Minimal JavaScript bundle

## Security Notes

This is a **frontend-only demo** without backend authentication:
- Credentials are NOT validated against a database
- Login data is stored in browser localStorage (for demo only)
- In production, implement proper backend authentication
- Use HTTPS for all deployments
- Implement secure password hashing on the server
- Add CSRF protection and session management

## Roadmap

Future enhancements could include:
- [ ] Backend API integration
- [ ] Database connectivity
- [ ] Advanced product filtering and sorting
- [ ] Order management system
- [ ] Customer management
- [ ] Analytics and reporting
- [ ] Inventory tracking
- [ ] Multi-user support with role-based access

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
pnpm dev -- -p 3001
# or
npm run dev -- -p 3001
```

### Login Not Working
Ensure your email follows valid format (e.g., `test@example.com`) and password is at least 6 characters.

### Sidebar Not Visible on Mobile
The sidebar opens with the hamburger menu icon in the top-left corner on mobile devices.

### Components Not Loading
Run `pnpm install` again to ensure all dependencies are installed.

## Contributing

To contribute improvements:
1. Create a new branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is provided as-is for educational and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the component documentation in the code
3. Consult Next.js documentation at [nextjs.org](https://nextjs.org)

## Technology References

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)

---

Built with ❤️ using Next.js and Tailwind CSS
