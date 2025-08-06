import { Button } from "../ui/button";

interface CTASectionProps {
  title: string;
  subtitle: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
}

export function CTASection({
  title,
  subtitle,
  buttonText = "Get Started",
  onButtonClick,
  className,
}: CTASectionProps) {
  return (
    <section
      className={`border-t border-border bg-muted/50 ${className || ""}`}
    >
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          {subtitle}
        </p>
        <Button size="lg" onClick={onButtonClick}>
          {buttonText}
        </Button>
      </div>
    </section>
  );
}
