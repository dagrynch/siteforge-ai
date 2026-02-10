'use client';

import { Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

export function SEOPanel() {
  return (
    <div className="flex h-full flex-col border-l">
      <div className="flex items-center gap-2 border-b p-3">
        <Search className="h-4 w-4" />
        <span className="text-sm font-medium">SEO</span>
      </div>
      <Tabs defaultValue="meta" className="flex-1">
        <TabsList className="w-full justify-start rounded-none border-b px-2">
          <TabsTrigger value="meta">Meta</TabsTrigger>
          <TabsTrigger value="og">Open Graph</TabsTrigger>
          <TabsTrigger value="preview">Aperçu</TabsTrigger>
        </TabsList>
        <TabsContent value="meta" className="p-4">
          <p className="text-sm text-muted-foreground">Meta tags — Sprint 2</p>
        </TabsContent>
        <TabsContent value="og" className="p-4">
          <p className="text-sm text-muted-foreground">Open Graph — Sprint 2</p>
        </TabsContent>
        <TabsContent value="preview" className="p-4">
          <p className="text-sm text-muted-foreground">Aperçu SERP — Sprint 2</p>
        </TabsContent>
      </Tabs>
      <Separator />
      <div className="p-3 text-center text-xs text-muted-foreground">Score SEO: --</div>
    </div>
  );
}
