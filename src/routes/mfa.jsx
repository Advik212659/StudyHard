// Two-factor authentication is no longer used: the human check is the
// nine-piece puzzle on the sign-in screens. This route stays so old links work.
import { createFileRoute } from "@tanstack/react-router";
import { LocalLoginPage } from "@/components/local-auth/LocalLoginPage";

export const Route = createFileRoute("/mfa")({ ssr: false, component: LocalLoginPage });