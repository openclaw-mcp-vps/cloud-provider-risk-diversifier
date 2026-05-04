import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudDiversify — Prevent Vendor Lock-In with Multi-Cloud Automation",
  description: "Automatically maintain deployments across AWS, GCP, and Azure. Intelligent traffic routing, health checks, and automated failover for SaaS companies and enterprises."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="db6e7b9b-602b-41ef-8a98-ee65c05e3591"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
