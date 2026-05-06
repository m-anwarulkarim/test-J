import { ClientOfferList } from "@/components/admin/offers/client-offer-list";

export default function ClientProjectsPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Projects</h1>
        <p className="text-sm text-muted-foreground">
          Review your projects and their statuses.
        </p>
      </div>

      <ClientOfferList />
    </div>
  );
}
