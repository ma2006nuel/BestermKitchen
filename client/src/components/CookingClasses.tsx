import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users } from 'lucide-react';
import pastaImage from '@assets/generated_images/Fresh_pasta_Italian_masterclass_a0362851.png';
import sushiImage from '@assets/generated_images/Sushi_rolling_basics_class_82e91597.png';
import middleEasternImage from '@assets/generated_images/Middle_Eastern_flavors_class_e55b7efd.png';
import dessertImage from '@assets/generated_images/Chocolate_lava_cake_dessert_895ca0fb.png';

const classes = [
  {
    id: 1,
    title: 'Italian Pasta Masterclass',
    description: 'Learn to make fresh tagliatelle and creamy Alfredo from scratch.',
    image: pastaImage,
    duration: '3 hours',
    capacity: '8 students',
    date: 'March 15, 2025',
    time: '2:00 PM - 5:00 PM',
    price: '$125'
  },
  {
    id: 2,
    title: 'Sushi Rolling Basics',
    description: 'A step-by-step guide to making California rolls and nigiri.',
    image: sushiImage,
    duration: '2.5 hours',
    capacity: '10 students',
    date: 'March 20, 2025',
    time: '6:00 PM - 8:30 PM',
    price: '$95'
  },
  {
    id: 3,
    title: 'Middle Eastern Flavors',
    description: 'Traditional hummus, falafel, and shawarma recipes.',
    image: middleEasternImage,
    duration: '4 hours',
    capacity: '12 students',
    date: 'March 25, 2025',
    time: '1:00 PM - 5:00 PM',
    price: '$145'
  },
  {
    id: 4,
    title: 'Dessert Delights',
    description: 'Chocolate lava cake and French macarons made simple.',
    image: dessertImage,
    duration: '2 hours',
    capacity: '6 students',
    date: 'March 30, 2025',
    time: '3:00 PM - 5:00 PM',
    price: '$85'
  }
];

export default function CookingClasses() {
  return (
    <section id="classes" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-classes-title">
            Cooking Classes & Events
          </h2>
          <div className="w-24 h-1 bg-primary rounded mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground mb-6" data-testid="text-classes-subtitle">
            From beginners to seasoned foodies, join a class that fits your flavor. Or book a special event for your group!
          </p>
          
          {/* Event CTA */}
          <div className="bg-primary/10 rounded-lg p-6 mb-8 border border-primary/20">
            <h3 className="text-xl font-serif font-semibold text-foreground mb-2">Planning a Special Event?</h3>
            <p className="text-muted-foreground mb-4">
              Host your birthday party, corporate team building, or special celebration with Chef Dalal's custom cooking experiences.
            </p>
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              data-testid="button-book-custom-event"
              onClick={() => console.log('Book Custom Event clicked')}
            >
              Book Custom Event
            </Button>
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classes.map((cookingClass) => (
            <Card key={cookingClass.id} className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-class-${cookingClass.id}`}>
              <CardHeader className="p-0">
                <img 
                  src={cookingClass.image} 
                  alt={cookingClass.title}
                  className="w-full h-48 object-cover"
                  data-testid={`img-class-${cookingClass.id}`}
                />
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl font-serif text-foreground" data-testid={`text-class-title-${cookingClass.id}`}>
                    {cookingClass.title}
                  </CardTitle>
                  <Badge variant="secondary" className="text-sm font-medium" data-testid={`text-class-price-${cookingClass.id}`}>
                    {cookingClass.price}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`text-class-description-${cookingClass.id}`}>
                  {cookingClass.description}
                </p>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span data-testid={`text-class-duration-${cookingClass.id}`}>{cookingClass.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span data-testid={`text-class-capacity-${cookingClass.id}`}>{cookingClass.capacity}</span>
                  </div>
                  <div className="font-medium text-foreground" data-testid={`text-class-date-${cookingClass.id}`}>
                    {cookingClass.date} • {cookingClass.time}
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button 
                  className="w-full bg-chart-1 hover:bg-chart-1/90 text-white font-medium"
                  data-testid={`button-book-class-${cookingClass.id}`}
                  onClick={() => console.log(`Book ${cookingClass.title} clicked`)}
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}