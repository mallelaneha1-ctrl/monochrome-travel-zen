import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — TravelGenie" },
      { name: "description", content: "Your TravelGenie account and saved travel plans." },
      { property: "og:title", content: "Dashboard — TravelGenie" },
      { property: "og:description", content: "Your TravelGenie account and saved travel plans." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      return (
        data ?? {
          id: user.id,
          email: user.email ?? null,
          full_name: (user.user_metadata?.['full_name'] as string) ?? null,
          avatar_url: (user.user_metadata?.['avatar_url'] as string) ?? null,
          provider: (user.app_metadata?.['provider'] as string) ?? "email",
        }
      );
    },
  });

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/sign-in", replace: true });
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="font-display text-3xl font-bold tracking-tight text-primary">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Your account details.</p>

        <div className="mt-10 animate-fade-up rounded-2xl border border-border bg-card p-8 shadow-soft">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading your profile…</p>
          ) : (
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name ?? "Profile"}
                  className="img-mono size-16 rounded-full border border-border object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex size-16 items-center justify-center rounded-full border border-border bg-muted text-lg font-medium text-primary">
                  {(profile?.full_name ?? profile?.email ?? "?").charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-lg font-medium text-primary">{profile?.full_name ?? "Traveller"}</p>
                <p className="text-sm text-muted-foreground">{profile?.email}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                  Signed in with {profile?.provider ?? "email"}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignOut}
            className="mt-8 rounded-full border border-border px-6 py-3 text-sm font-medium text-primary transition-all duration-300 hover:bg-muted"
          >
            Sign out
          </button>
        </div>
      </section>
    </SiteLayout>
  );
}