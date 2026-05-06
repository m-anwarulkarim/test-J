import { DirectConversationView } from "@/components/messages/direct-conversation-view";

type Props = {
  params: Promise<{
    userId: string;
  }>;
};

export default async function AdminDirectConversationPage({ params }: Props) {
  const { userId } = await params;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Direct Conversation
        </h1>
        <p className="text-sm text-muted-foreground">
          Continue direct discussion with user in real time.
        </p>
      </div>

      <DirectConversationView
        userId={userId}
        backHref="/admin/messages/public"
      />
    </div>
  );
}
