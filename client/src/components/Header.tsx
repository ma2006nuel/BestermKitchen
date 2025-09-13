import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChefHat, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <ChefHat className="w-8 h-8 text-primary" />
          <span className="text-2xl font-serif font-bold text-foreground">
            Besterm Kitchen
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-foreground hover:text-primary transition-colors" data-testid="link-home">
            Home
          </a>
          <a href="#classes" className="text-foreground hover:text-primary transition-colors" data-testid="link-classes">
            Classes
          </a>
          <a href="#recipes" className="text-foreground hover:text-primary transition-colors" data-testid="link-recipes">
            Recipes
          </a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-about">
            About
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-contact">
            Contact
          </a>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex gap-3">
          <Button 
            variant="outline"
            className="hover-elevate"
            data-testid="button-book-event"
            onClick={() => console.log('Book an event clicked')}
          >
            Book Event
          </Button>
          <Button 
            className="bg-chart-1 hover:bg-chart-1/90 text-white font-medium"
            data-testid="button-book-class"
            onClick={() => console.log('Book a class clicked')}
          >
            Book Class
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="#home" className="text-foreground hover:text-primary transition-colors" data-testid="mobile-link-home">
              Home
            </a>
            <a href="#classes" className="text-foreground hover:text-primary transition-colors" data-testid="mobile-link-classes">
              Classes
            </a>
            <a href="#recipes" className="text-foreground hover:text-primary transition-colors" data-testid="mobile-link-recipes">
              Recipes
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="mobile-link-about">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="mobile-link-contact">
              Contact
            </a>
            <div className="flex flex-col gap-2 mt-2">
              <Button 
                variant="outline"
                className="hover-elevate"
                data-testid="mobile-button-book-event"
                onClick={() => console.log('Book an event clicked')}
              >
                Book Event
              </Button>
              <Button 
                className="bg-chart-1 hover:bg-chart-1/90 text-white font-medium"
                data-testid="mobile-button-book-class"
                onClick={() => console.log('Book a class clicked')}
              >
                Book Class
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}