import { PublicShell } from "@/features/public/layout/PublicShell";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return <PublicShell>{children}</PublicShell>;
}
