import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  Heart,
  Apple,
  Moon,
  Dumbbell
} from "lucide-react";

const Dashboard = () => {
  const quickActions = [
    {
      title: "Take Prakriti Assessment",
      description: "Discover your unique constitution",
      icon: Sparkles,
      href: "/prakriti",
      color: "primary",
    },
    {
      title: "View Diet Plan",
      description: "Your personalized nutrition guide",
      icon: Apple,
      href: "/diet",
      color: "secondary",
    },
    {
      title: "Daily Schedule",
      description: "Optimize your daily routine",
      icon: Calendar,
      href: "/schedule",
      color: "accent",
    },
  ];

  const wellnessMetrics = [
    { label: "Sleep Quality", value: 75, icon: Moon },
    { label: "Diet Adherence", value: 60, icon: Apple },
    { label: "Exercise", value: 45, icon: Dumbbell },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="mb-3">Welcome back, Wellness Seeker</h1>
          <p className="text-lg text-muted-foreground">
            Continue your journey toward balance and vitality
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {quickActions.map((action) => (
            <Link key={action.title} to={action.href}>
              <Card className="p-6 glass-card hover:shadow-lg smooth-transition cursor-pointer h-full">
                <div className="flex flex-col space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <action.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Wellness Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Today's Focus */}
          <Card className="lg:col-span-2 p-8 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Today's Focus</h2>
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="text-lg mb-2">Morning Routine</h3>
                <p className="text-muted-foreground mb-4">
                  Start your day with grounding practices to balance your dosha
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-background text-sm">
                    Meditation • 10 min
                  </span>
                  <span className="px-3 py-1 rounded-full bg-background text-sm">
                    Yoga • 20 min
                  </span>
                  <span className="px-3 py-1 rounded-full bg-background text-sm">
                    Breakfast • 8:00 AM
                  </span>
                </div>
              </div>
              <Button className="w-full smooth-transition">
                Mark as Complete
              </Button>
            </div>
          </Card>

          {/* Wellness Metrics */}
          <Card className="p-8 glass-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Progress</h2>
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-6">
              {wellnessMetrics.map((metric) => (
                <div key={metric.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <metric.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{metric.label}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {metric.value}%
                    </span>
                  </div>
                  <Progress value={metric.value} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Insights Card */}
        <Card className="p-8 glass-card wellness-gradient">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl mb-3">Haven't Taken the Prakriti Assessment?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Unlock personalized insights about your unique mind-body constitution. 
                This foundational assessment will guide all your wellness recommendations.
              </p>
            </div>
            <Link to="/prakriti">
              <Button size="lg" className="smooth-transition whitespace-nowrap">
                Start Assessment
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
