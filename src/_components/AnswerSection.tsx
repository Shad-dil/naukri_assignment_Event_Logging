import { CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function AnswerSection() {
  return (
    <CardContent className="space-y-2">
      <h3 className="text-sm font-semibold text-muted-foreground">
        Your Answer
      </h3>
      <Textarea
        rows={8}
        placeholder="Type your answer here..."
        className="resize-none"
      />
    </CardContent>
  );
}
