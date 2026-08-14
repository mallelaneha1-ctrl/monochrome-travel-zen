import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard } from "@/components/site/AuthCard";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign in to TravelGenie" },
      { name: "description", content: "Sign in to your TravelGenie account and continue planning." },
      { property: "og:title", content: "Sign in to TravelGenie" },
      { property: "og:description", content: "Continue planning your next journey." },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue planning your next journey."
      submitLabel="Sign In"
      mode="signin"
      footer={
        <span>
          New to TravelGenie?{" "}
          <Link to="/sign-up" className="font-medium text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </span>
      }
    />
  );
}