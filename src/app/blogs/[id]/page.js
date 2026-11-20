import { notFound } from "next/navigation";

export default function BlogTemporarilyUnavailable() {
	notFound();
}

export function generateStaticParams() {
	return [];
}
