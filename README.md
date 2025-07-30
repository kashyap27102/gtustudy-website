# Modern Next.js App

A clean, modern Next.js application built with the latest technologies and best practices.

## ✨ Features

- **Next.js 15** - Latest version with App Router and Server Components
- **Tailwind CSS v4** - CSS-first configuration with improved performance
- **TypeScript** - Full type safety and excellent developer experience
- **Theme System** - Complete dark/light mode with system preference detection
- **Modern UI Components** - Reusable components built with Tailwind
- **Responsive Design** - Mobile-first approach with clean aesthetics

## 🚀 Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Lucide React](https://lucide.dev/) - Beautiful icons
- [Geist Font](https://vercel.com/font) - Modern typography

## 🎨 Theming

This project uses Tailwind CSS v4's new CSS-based configuration approach:

### Theme Configuration

The theme is configured in `app/globals.css` using the new `@theme` directive:

```css
@theme {
  --color-background: #ffffff;
  --color-foreground: #171717;
  /* ... more theme tokens */
}
```

### Dark Mode

Dark mode is automatically supported with:

- System preference detection
- Manual toggle capability
- Smooth transitions between themes
- Persistent theme selection

### Custom Colors

The theme includes a comprehensive color palette:

- `background` / `foreground` - Main page colors
- `muted` / `muted-foreground` - Subtle colors
- `primary` / `secondary` / `accent` - Brand colors
- `destructive` / `success` / `warning` / `info` - Semantic colors

## 🧩 Components

### UI Components

Located in `components/ui/`:

- `Button` - Multiple variants and sizes
- `Card` - Flexible card layouts
- `ThemeToggle` - Dark/light mode switcher

### Utility Functions

- `cn()` - Clsx + Tailwind Merge for className composition
- `ThemeProvider` - React context for theme management

## 🛠️ Development

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Project Structure

```
├── app/                 # Next.js App Router
│   ├── globals.css     # Tailwind v4 theme configuration
│   ├── layout.tsx      # Root layout with theme provider
│   └── page.tsx        # Homepage
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/               # Utility functions
└── public/            # Static assets
```

## 📝 Key Differences from Tailwind v3

This project uses Tailwind CSS v4, which introduces several changes:

1. **CSS-based configuration** - No more `tailwind.config.js`
2. **@theme directive** - Theme tokens defined in CSS
3. **Improved performance** - Faster builds and smaller bundles
4. **Better DX** - Enhanced developer experience

## 🎯 Best Practices

- **Semantic naming** - Color tokens use semantic names
- **Responsive design** - Mobile-first approach
- **Accessibility** - Proper focus states and ARIA labels
- **Performance** - Optimized imports and minimal bundle size
- **Type safety** - Full TypeScript coverage

## 🔧 Customization

### Adding New Colors

Add new color tokens in `app/globals.css`:

```css
@theme {
  --color-brand: #3b82f6;
  --color-brand-foreground: #ffffff;
}
```

### Creating Components

Use the established patterns:

```tsx
import { cn } from "../lib/utils";

const MyComponent = ({ className, ...props }) => {
  return <div className={cn("base-styles", className)} {...props} />;
};
```

## 📄 License

MIT License - feel free to use this project as a starting point for your applications.

---

Built with ❤️ using Next.js and Tailwind CSS v4
