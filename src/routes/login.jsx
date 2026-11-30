import { createFileRoute } from "@tanstack/react-router";
import { LocalLoginPage } from "@/components/local-auth/LocalLoginPage";

export const Route = createFileRoute("/login")({ ssr: false, component: LocalLoginPage });