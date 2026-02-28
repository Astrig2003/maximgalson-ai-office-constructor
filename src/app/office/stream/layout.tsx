import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OpenClaw Content Factory — Live",
};

export default function StreamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
