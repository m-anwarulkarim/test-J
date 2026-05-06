"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { OfferAction } from "@/actions/offer.action";
import { Button } from "@/components/ui/button";

type Props = {
  offerId: string;
  disabled?: boolean;
  onSuccess?: () => Promise<void> | void;
};

export function OfferDecisionForm({ offerId, disabled, onSuccess }: Props) {
  const [submitting, setSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const handleDecision = async (action: "ACCEPTED" | "REJECTED") => {
    setSubmitting(true);
    setMessage("");

    const result = await OfferAction.decideOfferAction(offerId, { action });

    setSubmitting(false);
    setMessage(result.message);

    if (result.success && onSuccess) {
      await onSuccess();
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border p-4">
      <div>
        <h3 className="font-semibold">Respond to Offer</h3>
        <p className="text-sm text-muted-foreground">
          Accept or reject this offer.
        </p>
      </div>

      {message ? (
        <p className="text-sm text-muted-foreground">{message}</p>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          onClick={() => handleDecision("ACCEPTED")}
          disabled={disabled || submitting}
          className="rounded-xl"
        >
          {submitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Accept Offer"
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => handleDecision("REJECTED")}
          disabled={disabled || submitting}
          className="rounded-xl"
        >
          Reject Offer
        </Button>
      </div>
    </div>
  );
}
