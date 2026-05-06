import { DirectMessageInbox } from "@/components/messages/direct-message-inbox";

export default function AdminDirectMessagesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Public Messages</h1>
        <p className="text-sm text-muted-foreground">
          Manage public conversations with users — no project required.
        </p>
      </div>

      <DirectMessageInbox basePath="/admin/messages/direct" />
    </div>
  );
}
