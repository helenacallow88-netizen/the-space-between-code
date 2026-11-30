import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/space-to-lead")({
  beforeLoad: () => { throw redirect({ to: "/organisations" }); },
});
