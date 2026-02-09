import { CardHeader, CardTitle } from "@/components/ui/card";

export default function Header() {
  return (
    <CardHeader className="space-y-2">
      <CardTitle>Secure Assessment</CardTitle>
      <p className="text-sm text-muted-foreground">Time Remaining: 30:00</p>
    </CardHeader>
  );
}
