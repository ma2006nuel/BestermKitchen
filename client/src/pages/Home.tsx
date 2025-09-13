import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CookingClasses from '@/components/CookingClasses';
import RecipesLibrary from '@/components/RecipesLibrary';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <CookingClasses />
        <RecipesLibrary />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}