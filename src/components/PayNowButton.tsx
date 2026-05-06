import { PaymentAction } from "@/actions/payment.action";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { CreditCard, Loader2 } from "lucide-react";

export function PayNowButton({ offerId }: { offerId: string }) {
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    const result = await PaymentAction.createCheckoutSessionAction(offerId);

    if (result.success && result.data?.checkoutUrl) {
      window.location.href = result.data.checkoutUrl;
    } else {
      toast.error(result.message || "Failed to create checkout");
      setLoading(false);
    }
  };

  return (
    <Button
      onClick={handlePay}
      disabled={loading}
      className="w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600"
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Redirecting...
        </>
      ) : (
        <>
          <CreditCard className="mr-2 h-4 w-4" />
          Pay Now
        </>
      )}
    </Button>
  );
}
