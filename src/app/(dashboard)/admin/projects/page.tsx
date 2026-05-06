import { AdminProjectList } from "@/components/admin/projects/admin-project-list";

export default function AdminProjectsPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
        <p className="text-sm text-muted-foreground">
          Manage all projects, monitor activity, assign employees, and track
          progress.
        </p>
      </div>

      <AdminProjectList />
    </div>
  );
}
