import { ConversationView } from "@/components/messages/project-conversation-view";

type Props = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function AdminEmployeeConversationPage({ params }: Props) {
  const { projectId } = await params;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Admin Employee Conversation
        </h1>
        <p className="text-sm text-muted-foreground">
          Continue admin ↔ employee discussion in real time.
        </p>
      </div>

      <ConversationView
        projectId={projectId}
        backHref="/admin/messages/employee"
        title="Employee Discussion"
        conversationType="ADMIN_EMPLOYEE"
      />
    </div>
  );
}
