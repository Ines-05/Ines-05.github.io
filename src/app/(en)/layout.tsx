import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import { text } from "@/data/i18n";

export const metadata: Metadata = { title: text.en.meta.title, description: text.en.meta.description };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
