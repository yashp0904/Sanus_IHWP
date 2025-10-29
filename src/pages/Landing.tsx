import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Heart, TrendingUp, Calendar } from "lucide-react";

const Landing = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Prakriti Analysis",
      description: "Discover your unique mind-body constitution through our guided assessment.",
    },
    {
      icon: Heart,
      title: "Personalized Wellness",
      description: "Receive customized diet plans and routines aligned with your dosha.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your wellness journey with intuitive charts and insights.",
    },
    {
      icon: Calendar,
      title: "Daily Routines",
      description: "Build sustainable habits with personalized schedules and reminders.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <div className="h-20 w-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <span className="text-primary font-bold text-4xl">S</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Nurture Your Nature
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Embrace the wisdom of Ayurveda with Sanus—your personalized wellness companion 
              for a balanced mind, body, and spirit.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/signup">
                <Button size="lg" className="text-lg px-8 py-6 smooth-transition">
                  Begin Your Journey
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 smooth-transition">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 wellness-gradient">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="mb-4">Holistic Wellness Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to support your journey toward optimal health and balance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature) => (
              <Card 
                key={feature.title} 
                className="p-8 glass-card hover:shadow-lg smooth-transition"
              >
                <div className="flex flex-col space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 text-center glass-card">
            <h2 className="mb-6">Ready to Transform Your Wellness?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join Sanus today and start your personalized journey toward a healthier, 
              more balanced life rooted in ancient wisdom.
            </p>
            <Link to="/signup">
              <Button size="lg" className="text-lg px-10 py-6 smooth-transition">
                Get Started Free
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">S</span>
              </div>
              <span className="font-semibold text-lg">Sanus</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Sanus. Nurturing wellness through Ayurvedic wisdom.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
