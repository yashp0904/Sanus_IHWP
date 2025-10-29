import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sparkles, ArrowRight } from "lucide-react";

const PrakritiResult = () => {
  const location = useLocation();
  const { dominant, doshaCount } = location.state || {
    dominant: "vata",
    doshaCount: { vata: 3, pitta: 3, kapha: 2 },
  };

  const doshaInfo: Record<string, any> = {
    vata: {
      name: "Vata",
      element: "Air & Space",
      qualities: "Light, dry, cold, mobile, subtle",
      strengths: "Creative, energetic, quick thinking, adaptable",
      balance: "Regular routines, warm foods, grounding practices",
      color: "primary",
    },
    pitta: {
      name: "Pitta",
      element: "Fire & Water",
      qualities: "Hot, sharp, light, oily, liquid",
      strengths: "Intelligent, focused, organized, natural leaders",
      balance: "Cool foods, moderate exercise, stress management",
      color: "secondary",
    },
    kapha: {
      name: "Kapha",
      element: "Earth & Water",
      qualities: "Heavy, slow, cool, oily, stable",
      strengths: "Calm, steady, patient, compassionate",
      balance: "Light foods, vigorous exercise, variety in routine",
      color: "accent",
    },
  };

  const info = doshaInfo[dominant];
  const doshaEntries: Array<[string, number]> = Object.entries(doshaCount).map(([k, v]) => [k, Number(v)]);
  const total = doshaEntries.reduce((sum, [, count]) => sum + count, 0);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="mb-4">Your Prakriti Profile</h1>
          <p className="text-xl text-muted-foreground">
            Your dominant dosha is <span className="font-semibold text-primary">{info.name}</span>
          </p>
        </div>

        {/* Dosha Distribution */}
        <Card className="p-8 md:p-10 glass-card mb-8">
          <h2 className="text-2xl mb-6">Constitution Balance</h2>
          <div className="space-y-6">
            {doshaEntries.map(([dosha, count]) => {
              const percentage = (count / total) * 100;
              return (
                <div key={dosha} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium capitalize">{dosha}</span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(percentage)}%
                    </span>
                  </div>
                  <Progress value={percentage} className="h-3" />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Detailed Information */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-8 glass-card">
            <h3 className="text-xl mb-4">Elements & Qualities</h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-muted-foreground">Elements</span>
                <p className="text-lg">{info.element}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-muted-foreground">Qualities</span>
                <p className="text-lg">{info.qualities}</p>
              </div>
            </div>
          </Card>

          <Card className="p-8 glass-card">
            <h3 className="text-xl mb-4">Your Strengths</h3>
            <p className="text-lg leading-relaxed">{info.strengths}</p>
          </Card>
        </div>

        <Card className="p-8 md:p-10 glass-card wellness-gradient mb-8">
          <h3 className="text-xl mb-4">Keys to Balance</h3>
          <p className="text-lg leading-relaxed mb-6">{info.balance}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/diet" className="flex-1">
              <Button className="w-full smooth-transition">
                View Diet Plan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/schedule" className="flex-1">
              <Button variant="outline" className="w-full smooth-transition">
                Daily Routine
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </Card>

        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => window.location.reload()}
            className="smooth-transition"
          >
            Retake Assessment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PrakritiResult;
