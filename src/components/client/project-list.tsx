type TProject = {
  id: string;
  title: string;
  projectId: string;
  status: string;
};

type Props = {
  projects: TProject[];
  selectedProjectId: string;
  onSelect: (projectId: string) => void;
};

export function ProjectList({ projects, selectedProjectId, onSelect }: Props) {
  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-blue-100 bg-background px-4 py-8 text-center text-sm text-muted-foreground">
        No projects found yet.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {projects.map((project) => {
        const isActive = project.id === selectedProjectId;

        return (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(project.id)}
            className={[
              "w-full rounded-2xl border px-4 py-3 text-left transition",
              isActive
                ? "border-blue-200 bg-blue-50"
                : "border-blue-100 bg-background hover:bg-blue-50",
            ].join(" ")}
          >
            <p className="truncate text-sm font-semibold text-foreground">
              {project.title}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {project.projectId} • {project.status}
            </p>
          </button>
        );
      })}
    </div>
  );
}
