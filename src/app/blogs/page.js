import { notFound } from "next/navigation";

export const metadata = {
	title: "Page Not Found | Alcalix",
};

export default function BlogsTemporarilyUnavailable() {
	notFound();
}
