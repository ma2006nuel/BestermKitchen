import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Chef_Dalal_cooking_hero_image_4455988d.png';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6" data-testid="text-hero-headline">
          Cook, Learn, and Taste with Besterm Kitchen
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light leading-relaxed" data-testid="text-hero-subtext">
          Join Chef Dalal's cooking classes and discover recipes that bring joy to every table.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-chart-1 hover:bg-chart-1/90 text-white font-medium px-8 py-3 text-lg"
            data-testid="button-book-class-hero"
            onClick={() => console.log('Book a Class Today clicked')}
          >
            🍴 Book a Class Today
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-lg"
            data-testid="button-book-event-hero"
            onClick={() => console.log('Book Event clicked')}
          >
            🎉 Book an Event
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-lg"
            data-testid="button-explore-recipes-hero"
            onClick={() => console.log('Explore Recipes clicked')}
          >
            📖 Explore Recipes
          </Button>
        </div>
      </div>
    </section>
  );
}