import { ConversationView } from "@/components/messages/project-conversation-view";

type Props = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function EmployeeConversationPage({ params }: Props) {
  const { projectId } = await params;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Project Messages</h1>
        <p className="text-sm text-muted-foreground">
          Continue your discussion with admin.
        </p>
      </div>

      <ConversationView
        projectId={projectId}
        backHref="/employee/messages"
        title="Employee Conversation"
        conversationType="ADMIN_EMPLOYEE"
      />
    </div>
  );
}
