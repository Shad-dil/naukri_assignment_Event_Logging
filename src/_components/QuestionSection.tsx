import { CardContent } from "@/components/ui/card";

export default function QuestionSection() {
  return (
    <CardContent
      id="question-area"
      data-secure="true"
      className="border-t select-none"
    >
      <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
        Question
      </h3>
      <p className="text-sm leading-relaxed">
        Explain how event delegation works in JavaScript and why it improves
        performance in large applications.
      </p>
    </CardContent>
  );
}
