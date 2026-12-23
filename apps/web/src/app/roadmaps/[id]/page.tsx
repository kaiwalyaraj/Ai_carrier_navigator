import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function RoadmapDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/?tab=overview&roadmap=${encodeURIComponent(id)}`);
}
