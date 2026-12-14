import { PageTransition } from "@/components/animate-ui/components/page-transition";

export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition effect="fade">{children}</PageTransition>;
}
