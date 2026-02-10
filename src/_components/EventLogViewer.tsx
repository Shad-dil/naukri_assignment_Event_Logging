import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const STORAGE_KEY = "secure_test_events";

export default function EventLogsViewer() {
  const [logs, setLogs] = useState<any[]>([]);

  function loadLogs() {
    const raw = localStorage.getItem(STORAGE_KEY);
    setLogs(raw ? JSON.parse(raw) : []);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={loadLogs}>
          View Audit Logs
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl bg-white">
        <DialogHeader>
          <DialogTitle>Audit Logs (Read-only)</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[450px] rounded border p-4">
          {logs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No audit events recorded.
            </p>
          ) : (
            <pre className="text-xs whitespace-pre-wrap">
              {JSON.stringify(logs, null, 2)}
            </pre>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
