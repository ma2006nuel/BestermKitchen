import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    text: 'Chef Dalal makes cooking fun and approachable — I can\'t wait for the next class!',
    rating: 5
  },
  {
    id: 2,
    name: 'James K.',
    text: 'Her recipes are easy to follow and taste amazing. Best cooking class I\'ve taken.',
    rating: 5
  },
  {
    id: 3,
    name: 'Maria L.',
    text: 'The Italian pasta class was incredible! I\'ve made fresh pasta three times since.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-testimonials-title">
            What Students Are Saying
          </h2>
          <div className="w-24 h-1 bg-primary rounded mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground" data-testid="text-testimonials-subtitle">
            Hear from our happy students who have transformed their cooking skills.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover-elevate transition-all duration-300" data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="p-8 text-center">
                {/* Rating Stars */}
                <div className="flex justify-center gap-1 mb-4" data-testid={`rating-testimonial-${testimonial.id}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-lg text-foreground italic mb-6 leading-relaxed" data-testid={`text-testimonial-quote-${testimonial.id}`}>
                  "{testimonial.text}"
                </blockquote>
                
                {/* Author */}
                <div className="text-primary font-semibold" data-testid={`text-testimonial-author-${testimonial.id}`}>
                  — {testimonial.name}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}