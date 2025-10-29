import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const Prakriti = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const questions = [
    {
      question: "How would you describe your body frame?",
      options: [
        { value: "vata", label: "Slim, light, difficulty gaining weight" },
        { value: "pitta", label: "Medium build, athletic, moderate weight" },
        { value: "kapha", label: "Large frame, tendency to gain weight easily" },
      ],
    },
    {
      question: "What is your skin type?",
      options: [
        { value: "vata", label: "Dry, rough, cool to touch" },
        { value: "pitta", label: "Warm, oily, prone to redness" },
        { value: "kapha", label: "Thick, moist, cool and smooth" },
      ],
    },
    {
      question: "How do you typically feel about temperature?",
      options: [
        { value: "vata", label: "Often cold, prefer warm environments" },
        { value: "pitta", label: "Usually warm, prefer cooler environments" },
        { value: "kapha", label: "Comfortable in most temperatures" },
      ],
    },
    {
      question: "How would you describe your energy levels?",
      options: [
        { value: "vata", label: "Variable, bursts of energy followed by fatigue" },
        { value: "pitta", label: "Steady, intense, goal-oriented" },
        { value: "kapha", label: "Stable, enduring, slow to start" },
      ],
    },
    {
      question: "What describes your sleep pattern?",
      options: [
        { value: "vata", label: "Light sleeper, difficulty falling asleep" },
        { value: "pitta", label: "Sound sleeper, moderate duration" },
        { value: "kapha", label: "Deep sleeper, long duration, hard to wake" },
      ],
    },
    {
      question: "How do you handle stress?",
      options: [
        { value: "vata", label: "Anxious, worried, overthinking" },
        { value: "pitta", label: "Irritable, frustrated, argumentative" },
        { value: "kapha", label: "Withdrawn, lethargic, depressed" },
      ],
    },
    {
      question: "How would you describe your digestion?",
      options: [
        { value: "vata", label: "Irregular, gas, bloating" },
        { value: "pitta", label: "Strong, sharp hunger, fast metabolism" },
        { value: "kapha", label: "Slow, steady, can skip meals easily" },
      ],
    },
    {
      question: "What's your learning style?",
      options: [
        { value: "vata", label: "Quick to learn, quick to forget" },
        { value: "pitta", label: "Sharp intellect, focused learner" },
        { value: "kapha", label: "Slow to learn, excellent retention" },
      ],
    },
  ];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  const handleNext = () => {
    if (!answers[currentQuestion]) {
      toast.error("Please select an answer");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const doshaCount = { vata: 0, pitta: 0, kapha: 0 };
      Object.values(answers).forEach((answer) => {
        doshaCount[answer as keyof typeof doshaCount]++;
      });

      const dominant = Object.entries(doshaCount).reduce((a, b) =>
        a[1] > b[1] ? a : b
      )[0];

      toast.success("Assessment complete!");
      navigate("/prakriti-result", { state: { dominant, doshaCount } });
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="mb-3">Prakriti Assessment</h1>
          <p className="text-lg text-muted-foreground">
            Discover your unique mind-body constitution
          </p>
        </div>

        <Card className="p-8 md:p-12 glass-card">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-2xl mb-6">
              {questions[currentQuestion].question}
            </h2>

            <RadioGroup
              value={answers[currentQuestion] || ""}
              onValueChange={handleAnswer}
              className="space-y-4"
            >
              {questions[currentQuestion].options.map((option, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-3 p-4 rounded-2xl border border-border smooth-transition hover:bg-muted/50 cursor-pointer"
                >
                  <RadioGroupItem value={option.value} id={`option-${idx}`} />
                  <Label
                    htmlFor={`option-${idx}`}
                    className="flex-1 cursor-pointer leading-relaxed"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Navigation */}
          <div className="flex justify-between gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="smooth-transition"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button onClick={handleNext} className="smooth-transition">
              {currentQuestion === questions.length - 1 ? "Complete" : "Next"}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Prakriti;
