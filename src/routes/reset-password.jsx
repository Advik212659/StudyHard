import { createFileRoute } from "@tanstack/react-router";
import { LocalResetPage } from "@/components/local-auth/LocalResetPage";

export const Route = createFileRoute("/reset-password")({ ssr: false, component: LocalResetPage });