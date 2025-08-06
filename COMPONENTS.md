# Component Documentation

## Overview

This project now features a clean, modular component architecture that makes the code more readable, maintainable, and reusable. Here's how the components are organized:

## Component Structure

### Layout Components (`/components/layout/`)

- **Header**: Reusable header with logo, title, and theme toggle
- **HeroSection**: Hero section with title, subtitle, and action buttons
- **FeaturesSection**: Grid of feature cards with icons and descriptions
- **CTASection**: Call-to-action section with centered content
- **Footer**: Simple footer with copyright information

### UI Components (`/components/ui/`)

- **Button**: Various button styles and sizes
- **Card**: Card components with header, content, and footer
- **FeatureCard**: Specialized card for displaying features
- **Input**: Form input component
- **Select**: Dropdown select component

### Education Components (`/components/education/`)

- **StudyMaterialCard**: Specialized card for educational content
- **SearchBar**: Search interface with filters for educational content

## Usage Examples

### Basic Page Structure

```tsx
import {
  Header,
  HeroSection,
  FeaturesSection,
  CTASection,
  Footer,
} from "../components/layout";

export default function MyPage() {
  const features = [
    {
      icon: SomeIcon,
      title: "Feature Title",
      description: "Feature description",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header title="My App" />
      <HeroSection title="Welcome" subtitle="This is a subtitle" />
      <FeaturesSection
        title="Features"
        subtitle="Check out these features"
        features={features}
      />
      <CTASection title="Get Started" subtitle="Ready to begin?" />
      <Footer />
    </div>
  );
}
```

### Educational Components

```tsx
import { StudyMaterialCard, SearchBar } from "../components/education";

// In your component
<StudyMaterialCard
  title="Study Material Title"
  description="Description of the material"
  type="notes"
  subject="Mathematics"
  semester="1"
  onClick={() => handleClick()}
/>

<SearchBar
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  selectedSemester={selectedSemester}
  onSemesterChange={setSelectedSemester}
  // ... other props
/>
```

## Benefits

1. **Clean Code**: Each component has a single responsibility
2. **Reusability**: Components can be used across different pages
3. **Maintainability**: Changes to a component affect all instances
4. **Type Safety**: Full TypeScript support with proper interfaces
5. **Consistency**: Uniform design and behavior across the app
6. **Testability**: Individual components can be tested in isolation

## File Organization

```
components/
├── ui/                 # Basic UI components
│   ├── button.tsx
│   ├── card.tsx
│   ├── feature-card.tsx
│   ├── input.tsx
│   ├── select.tsx
│   └── index.ts
├── layout/             # Layout-specific components
│   ├── header.tsx
│   ├── hero-section.tsx
│   ├── features-section.tsx
│   ├── cta-section.tsx
│   ├── footer.tsx
│   └── index.ts
├── education/          # Domain-specific components
│   ├── study-material-card.tsx
│   ├── search-bar.tsx
│   └── index.ts
├── theme-provider.tsx  # Theme components
├── theme-toggle.tsx
└── index.ts           # Main component exports
```

This structure allows for easy imports and clear separation of concerns, making the codebase much more maintainable and developer-friendly.
