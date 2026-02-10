'use client';

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { PromptPanel } from '@/components/prompt-panel';
import { PreviewPanel } from '@/components/preview';
import { SEOPanel } from '@/components/seo-panel';

export function ResizablePanels() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="h-full">
      <ResizablePanel id="prompt" defaultSize="25%" minSize="15%">
        <PromptPanel />
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel id="preview" defaultSize="50%" minSize="25%">
        <PreviewPanel />
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel id="seo" defaultSize="25%" minSize="15%">
        <SEOPanel />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
