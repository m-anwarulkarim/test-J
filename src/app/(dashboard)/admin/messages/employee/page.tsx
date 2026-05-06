import { ConversationProjectList } from "@/components/messages/conversation-project-list";

export default function AdminEmployeeMessagesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Admin Employee Messages
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage all admin-employee project conversations from here.
        </p>
      </div>

      <ConversationProjectList
        basePath="/admin/messages/employee"
        title="Employee Conversations"
        description="All admin ↔ employee project discussions"
      />
    </div>
  );
}
