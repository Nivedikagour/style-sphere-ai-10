import { createFileRoute } from "@tanstack/react-router";
import { Avatar3D } from "@/components/Avatar3D";

export const Route = createFileRoute("/avatar-preview-test")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "3D Avatar Preview — NIVIROBE" },
      { name: "description", content: "Interactive NIVIROBE avatar preview." },
      { property: "og:title", content: "3D Avatar Preview — NIVIROBE" },
      { property: "og:description", content: "Interactive NIVIROBE avatar preview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AvatarPreviewTest,
});

function AvatarPreviewTest() {
  return (
    <main className="h-screen bg-background p-4">
      <div className="mx-auto h-[640px] max-w-md overflow-hidden rounded-3xl border border-border bg-secondary/60">
        <Avatar3D />
      </div>
    </main>
  );
}