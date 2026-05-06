import FloatingChatWidget from "@/components/FloatingChatWidget";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <Navbar />

      {children}
      <FloatingChatWidget />

      <Footer />
    </section>
  );
}
