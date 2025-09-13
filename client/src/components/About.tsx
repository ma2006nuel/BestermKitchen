import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import chefDalalPortrait from '@assets/generated_images/Chef_Dalal_professional_portrait_8e1a8262.png';

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <Card className="overflow-hidden">
              <img 
                src={chefDalalPortrait} 
                alt="Chef Dalal in her kitchen" 
                className="w-full h-[500px] object-cover"
                data-testid="img-chef-dalal"
              />
            </Card>
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-about-title">
                About Chef Dalal
              </h2>
              <div className="w-24 h-1 bg-primary rounded"></div>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-chef-bio">
              Chef Dalal is a passionate cook and teacher who believes food is best when shared. 
              Through Besterm Kitchen, she combines tradition with creativity to teach students 
              how to cook with confidence.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 15 years of culinary experience and a heart full of passion for sharing 
              knowledge, Chef Dalal has helped thousands of home cooks discover the joy of creating 
              delicious meals from scratch.
            </p>
            
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              data-testid="button-meet-dalal"
              onClick={() => console.log('Meet Dalal clicked')}
            >
              Meet Dalal
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}