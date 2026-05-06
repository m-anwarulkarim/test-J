import { AdminPublicConversationView } from "@/components/admin/public-messages/conversation-view";

type Props = {
  params: Promise<{
    visitorId: string;
  }>;
};

export default async function AdminPublicConversationPage({ params }: Props) {
  const { visitorId } = await params;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Visitor Chat</h1>
        <p className="text-sm text-muted-foreground">
          Reply to visitor messages in real time.
        </p>
      </div>

      <AdminPublicConversationView visitorId={visitorId} />
    </div>
  );
}
