import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpenClaw Content Factory — Admin",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
