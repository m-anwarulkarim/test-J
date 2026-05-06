import { createAuthClient } from "better-auth/client";
import { stripeClient } from "@better-auth/stripe/client";

const backendUrl =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

const authClient = createAuthClient({
  baseURL: backendUrl,
  basePath: "/api/auth",

  plugins: [
    stripeClient({
      subscription: true,
    }),
  ],
});

const signIn = async () => {
  const callbackURL =
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined" ? window.location.origin : "/");

  await authClient.signIn.social({
    provider: "google",
    callbackURL,
  });
};

export { signIn, authClient };
