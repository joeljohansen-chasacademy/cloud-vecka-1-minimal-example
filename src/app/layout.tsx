// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Local to Internet Demo",
	description: "En enkel demo för Vercel-deploy",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="sv">
			<body className="bg-gray-50 text-gray-900 font-sans p-6">{children}</body>
		</html>
	);
}
