import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function RoadmapLearnRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/?tab=flowchart&roadmap=${encodeURIComponent(id)}`);
}
