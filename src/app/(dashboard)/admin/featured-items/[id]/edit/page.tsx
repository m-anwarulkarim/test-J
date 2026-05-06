import AdminEditFeaturedItemPage from "@/components/admin/AdminEditFeaturedItemPag";


type Props = { params: Promise<{ id: string }> };

export default async function EditFeaturedItemPage({ params }: Props) {
  const { id } = await params;
  return <AdminEditFeaturedItemPage itemId={id} />;
}