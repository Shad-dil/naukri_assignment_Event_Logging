import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import EventLogViewer from "./EventLogViewer";

export default function SubmitButton() {
  return (
    <CardContent className="flex justify-between items-center">
      <EventLogViewer />
      <Button
        onClick={() => toast.success("Your answer has been submitted!")}
        className="cursor-pointer"
      >
        Submit Test
      </Button>
    </CardContent>
  );
}
