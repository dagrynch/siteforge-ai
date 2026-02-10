'use client';

import { Eye } from 'lucide-react';

export function PreviewPanel() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-muted-foreground">
      <Eye className="h-8 w-8" />
      <p className="text-sm font-medium">Live Preview</p>
      <p className="text-xs">Sprint 2</p>
    </div>
  );
}
