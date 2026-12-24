import { Articles } from "@/components/Articles";
import { text } from "@/data/i18n";

export const metadata = { title: text.en.meta.articles };
export default function ArticlesPage() { return <Articles lang="en" archive/>; }
