import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ChefHat } from 'lucide-react';
import quinoaImage from '@assets/generated_images/Mediterranean_quinoa_salad_recipe_e1412049.png';
import tagineImage from '@assets/generated_images/Spiced_chicken_tagine_recipe_fc05e408.png';
import naanImage from '@assets/generated_images/Garlic_butter_naan_recipe_7ce9884e.png';
import cookiesImage from '@assets/generated_images/Classic_chocolate_chip_cookies_9b2e13dd.png';

const recipes = [
  {
    id: 1,
    title: 'Mediterranean Quinoa Salad',
    description: 'Vibrant bowl of quinoa, feta, olives, and fresh herbs.',
    image: quinoaImage,
    category: 'Starters',
    cookTime: '20 mins',
    difficulty: 'Easy'
  },
  {
    id: 2,
    title: 'Spiced Chicken Tagine',
    description: 'Moroccan-style slow-cooked chicken with apricots.',
    image: tagineImage,
    category: 'Main Courses',
    cookTime: '2 hours',
    difficulty: 'Medium'
  },
  {
    id: 3,
    title: 'Garlic Butter Naan',
    description: 'Fluffy naan brushed with garlic butter.',
    image: naanImage,
    category: 'Sides',
    cookTime: '45 mins',
    difficulty: 'Medium'
  },
  {
    id: 4,
    title: 'Classic Chocolate Chip Cookies',
    description: 'Golden brown cookies with melting chocolate chunks.',
    image: cookiesImage,
    category: 'Desserts',
    cookTime: '25 mins',
    difficulty: 'Easy'
  }
];

const categories = ['All', 'Starters', 'Main Courses', 'Sides', 'Desserts'];

export default function RecipesLibrary() {
  return (
    <section id="recipes" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4" data-testid="text-recipes-title">
            Signature Recipes
          </h2>
          <div className="w-24 h-1 bg-primary rounded mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground" data-testid="text-recipes-subtitle">
            Discover Chef Dalal's favorite recipes that bring authentic flavors to your kitchen.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              className="hover-elevate"
              data-testid={`button-filter-${category.toLowerCase()}`}
              onClick={() => console.log(`Filter ${category} clicked`)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recipes.map((recipe) => (
            <Card key={recipe.id} className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-recipe-${recipe.id}`}>
              <CardHeader className="p-0">
                <img 
                  src={recipe.image} 
                  alt={recipe.title}
                  className="w-full h-48 object-cover"
                  data-testid={`img-recipe-${recipe.id}`}
                />
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="text-xs" data-testid={`badge-recipe-category-${recipe.id}`}>
                    {recipe.category}
                  </Badge>
                  <Badge variant="outline" className="text-xs" data-testid={`badge-recipe-difficulty-${recipe.id}`}>
                    {recipe.difficulty}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2" data-testid={`text-recipe-title-${recipe.id}`}>
                  {recipe.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`text-recipe-description-${recipe.id}`}>
                  {recipe.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span data-testid={`text-recipe-time-${recipe.id}`}>{recipe.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChefHat className="w-4 h-4" />
                    <span>Chef Dalal</span>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button 
                  variant="outline" 
                  className="w-full hover-elevate"
                  data-testid={`button-view-recipe-${recipe.id}`}
                  onClick={() => console.log(`View ${recipe.title} recipe clicked`)}
                >
                  View Recipe
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}