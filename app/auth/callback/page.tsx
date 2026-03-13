import { AuthHandoff } from "./auth-handoff";

export const metadata = {
  title: "Signing in | CRMLite",
  description: "OAuth handoff from CC Connected",
};

/** E1 — OAuth/SSO handoff: loading state (no visible login under normal conditions) */
export default function AuthCallbackPage() {
  return <AuthHandoff />;
}
