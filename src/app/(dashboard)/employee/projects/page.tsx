import { EmployeeProjectList } from "@/components/employee/projects/employee-project-list";

export default function EmployeeProjectsPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Projects</h1>
        <p className="text-sm text-muted-foreground">
          View your assigned projects, track progress, and submit project
          updates.
        </p>
      </div>

      <EmployeeProjectList />
    </div>
  );
}
