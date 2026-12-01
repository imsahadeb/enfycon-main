import { notFound } from "next/navigation";
import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
	title: "Page Not Found | Alcalix Systems Inc.",
	description: "The requested page is currently unavailable.",
	noIndex: true,
});

export default function BlogsTemporarilyUnavailable() {
	notFound();
}
