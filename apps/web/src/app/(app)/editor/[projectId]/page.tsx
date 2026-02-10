import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ResizablePanels } from '@/components/layout/resizable-panels';

export default async function EditorPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const supabase = await createClient();

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (!project) {
    notFound();
  }

  return (
    <div className="h-full">
      <ResizablePanels />
    </div>
  );
}
