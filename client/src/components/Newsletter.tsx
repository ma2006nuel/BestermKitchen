import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, ChefHat } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
    // Show success message in real app
  };

  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-12 text-center">
            <div className="mb-6">
              <ChefHat className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4" data-testid="text-newsletter-title">
                Get Fresh Recipes & Class Updates
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-newsletter-subtitle">
                Subscribe for new recipes, upcoming classes, special events, and kitchen tips from Chef Dalal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12"
                    required
                    data-testid="input-newsletter-email"
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg"
                  className="bg-chart-1 hover:bg-chart-1/90 text-white font-medium px-8 h-12"
                  data-testid="button-newsletter-subscribe"
                >
                  Subscribe Now
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Join 2,500+ food lovers getting weekly recipes, event announcements, and cooking tips.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}