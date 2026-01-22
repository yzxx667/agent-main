// app/agent/[id]/page.tsx
import { redirect } from 'next/navigation';

interface AgentEditorRedirectPageProps {
  params: {
    id: string;
  };
}

export default function AgentEditorRedirectPage({ params }: AgentEditorRedirectPageProps) {
  const agentId = encodeURIComponent(params.id);
  redirect(`/agent/editor?id=${agentId}`);
}