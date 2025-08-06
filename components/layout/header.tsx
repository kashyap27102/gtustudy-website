"use client";

import { Code } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";

interface HeaderProps {
  title?: string;
  icon?: React.ReactNode;
}

const navItems = [
  { name: "Home", href: "/" },
  { name: "Syllabus", href: "/gtu-syllabus" },
  { name: "Old Papers", href: "/gtu-old-papers" },
  { name: "Paper Solutions", href: "/gtu-paper-solutions" },
  { name: "Study Materials", href: "/gtu-study-materials" },
];

export function Header({ title = "Modern App", icon }: HeaderProps) {
  return (
    <header className="border-b border-border ">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
            {icon || <Code className="h-4 w-4 text-primary-foreground" />}
          </div>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <div className="flex items-center space-x-4">
          <nav className="space-x-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className=" text-muted-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
