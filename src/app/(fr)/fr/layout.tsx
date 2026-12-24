import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import { text } from "@/data/i18n";

export const metadata: Metadata = { title: text.fr.meta.title, description: text.fr.meta.description };

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
