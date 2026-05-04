export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Multi-Cloud Infrastructure
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Prevent Vendor Lock-In with{" "}
          <span className="text-[#58a6ff]">Multi-Cloud Automation</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Automatically maintain deployments across AWS, GCP, and Azure. Intelligent traffic routing, real-time health checks, and instant failover — so one provider&apos;s outage never takes you down.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start for $99/mo
          </a>
          <a
            href="#faq"
            className="px-8 py-4 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "Auto Provisioning", desc: "Terraform-powered infra across AWS, GCP & Azure in minutes." },
            { title: "Smart Traffic Routing", desc: "Health-check-driven routing shifts traffic before users notice." },
            { title: "Cost Optimization", desc: "Real-time recommendations to cut cloud spend across providers." }
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="text-[#58a6ff] font-semibold mb-2">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8 text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$99</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 10 cloud deployments",
              "AWS, GCP & Azure support",
              "Automated Terraform provisioning",
              "Real-time health monitoring",
              "Instant failover & traffic routing",
              "Cost optimization dashboard",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Now
          </a>
          <p className="mt-4 text-xs text-[#8b949e]">Cancel anytime. No long-term contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which cloud providers are supported?",
              a: "CloudDiversify currently supports AWS, Google Cloud Platform (GCP), and Microsoft Azure. We use Terraform under the hood to provision and manage infrastructure across all three providers simultaneously."
            },
            {
              q: "How does automatic failover work?",
              a: "We continuously run health checks against all your deployments. When a provider fails or degrades, our routing layer automatically shifts traffic to healthy providers — typically within 30 seconds, before most users notice any disruption."
            },
            {
              q: "Do I need to manage Terraform myself?",
              a: "No. CloudDiversify handles all Terraform configuration, state management, and execution. You connect your cloud accounts via IAM roles, define your deployment targets in our dashboard, and we take care of the rest."
            }
          ].map((item) => (
            <div key={item.q} className="p-6 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} CloudDiversify. All rights reserved.
      </footer>
    </main>
  );
}
