import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard } from "@/components/site/AuthCard";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [
      { title: "Create your TravelGenie account" },
      { name: "description", content: "Start planning AI-built travel itineraries with TravelGenie." },
      { property: "og:title", content: "Create your TravelGenie account" },
      { property: "og:description", content: "Start planning AI-built travel itineraries." },
    ],
  }),
  component: SignUp,
});

function SignUp() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Free to start. Your first itinerary takes about a minute."
      submitLabel="Get Started"
      mode="signup"
      withName
      footer={
        <span>
          Already have an account?{" "}
          <Link to="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </span>
      }
    />
  );
}