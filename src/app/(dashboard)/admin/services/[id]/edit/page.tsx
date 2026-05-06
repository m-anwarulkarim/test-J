import AdminEditServicePage from "@/components/admin/AdminEditServicePage";


type Props = { params: Promise<{ id: string }> };

export default async function EditServicePage({ params }: Props) {
  const { id } = await params;
  return <AdminEditServicePage serviceId={id} />;
}