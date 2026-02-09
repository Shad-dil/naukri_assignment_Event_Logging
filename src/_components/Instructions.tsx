import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Instructions() {
  return (
    <div className="px-6 pb-6">
      <Alert>
        <AlertDescription>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Copy, paste, and cut are disabled</li>
            <li>Right-click is disabled</li>
            <li>Tab switching and focus changes are logged</li>
            <li>All actions are audited</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
}
