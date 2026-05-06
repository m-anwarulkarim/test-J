import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/dashboard-component/components/ui/button";
import { ProjectMessageList } from "@/components/messages/project-message-list";

export default function AdminMessagesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
          <p className="text-sm text-muted-foreground">
            Manage all project discussions from here.
          </p>
        </div>

        <Button asChild className="rounded-2xl">
          <Link href="/admin/messages/direct">
            <MessageCircle className="mr-2 h-4 w-4" />
            Messages
          </Link>
        </Button>
      </div>

      <ProjectMessageList
        basePath="/admin/messages"
        title="Project Messages"
        description="All project-based conversations"
      />
    </div>
  );
}
