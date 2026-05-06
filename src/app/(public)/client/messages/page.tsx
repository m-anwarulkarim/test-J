import { ConversationProjectList } from "@/components/messages/conversation-project-list";

export default function ClientMessagesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="text-sm text-muted-foreground">
          View all your project conversations with admin.
        </p>
      </div>

      <ConversationProjectList
        basePath="/client/messages"
        title="Your Conversations"
        description="All admin ↔ client project discussions"
      />
    </div>
  );
}
