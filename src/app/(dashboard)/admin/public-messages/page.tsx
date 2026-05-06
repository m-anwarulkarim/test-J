import { AdminPublicInboxList } from "@/components/admin/public-messages/inbox-list";

export default function AdminPublicMessagesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Public Messages</h1>
        <p className="text-sm text-muted-foreground">
          Manage all visitor conversations from here.
        </p>
      </div>

      <AdminPublicInboxList />
    </div>
  );
}
