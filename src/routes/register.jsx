import { createFileRoute } from "@tanstack/react-router";
import { LocalRegisterPage } from "@/components/local-auth/LocalRegisterPage";

export const Route = createFileRoute("/register")({ ssr: false, component: LocalRegisterPage });