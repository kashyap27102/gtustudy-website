interface FooterProps {
  copyright?: string;
  className?: string;
}

export function Footer({
  copyright = "© 2025 Modern App. Built with Next.js and Tailwind CSS.",
  className,
}: FooterProps) {
  return (
    <footer className={`border-t border-border ${className || ""} bg-primary`}>
      <div className="container mx-auto px-4 py-8 text-center text-white">
        <p>{copyright}</p>
      </div>
    </footer>
  );
}
