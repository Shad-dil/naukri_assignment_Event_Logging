import Header from "./Header";
import Instructions from "./Instructions";
import QuestionSection from "./QuestionSection";
import AnswerSection from "./AnswerSection";
import SubmitButton from "./SubmitButton";
import { Card } from "@/components/ui/card";

export default function TestLayout() {
  return (
    <Card className="mx-auto max-w-3xl">
      <Header />
      <Instructions />
      <QuestionSection />
      <AnswerSection />
      <SubmitButton />
    </Card>
  );
}
