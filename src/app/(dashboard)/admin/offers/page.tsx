import { AdminOfferList } from "@/components/admin/offers/admin-offer-list";

export default function AdminOffersPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Offers</h1>
        <p className="text-sm text-muted-foreground">
          Create offers, send them to clients, and monitor their decisions.
        </p>
      </div>

      <AdminOfferList />
    </div>
  );
}
