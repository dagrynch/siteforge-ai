'use client';

import { MessageSquare } from 'lucide-react';

export function PromptPanel() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 border-r p-4 text-muted-foreground">
      <MessageSquare className="h-8 w-8" />
      <p className="text-sm font-medium">Prompt Panel</p>
      <p className="text-xs">Sprint 2</p>
    </div>
  );
}
