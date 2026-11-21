import { useEffect, useState } from "react";
import {
  Zap,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Link2,
  BarChart3,
  Menu,
  X,
  Copy,
  Check,
  Wallet,
  Sparkles,
  MousePointerClick,
  Send,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "Payment Links",
    description:
      "Create and share payment requests in just a few clicks.",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: QrCode,
    title: "QR Code Checkout",
    description:
      "Let customers open a checkout page by scanning a QR code.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "Visualize payment requests, transaction status, and trends.",
    color: "from-violet-400 to-purple-500",
  },
  {
    icon: ShieldCheck,
    title: "Merchant Accounts",
    description:
      "Manage your payment requests from your own secure account.",
    color: "from-orange-400 to-amber-500",
  },
];

const steps = [
  {
    number: "01",
    icon: MousePointerClick,
    title: "Create",
    description:
      "Enter the customer's details and payment amount.",
  },
  {
    number: "02",
    icon: Send,
    title: "Share",
    description:
      "Send the payment link or display its QR code.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Track",
    description:
      "Monitor payment-request activity from the dashboard.",
  },
];

function AnimatedNumber({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    const duration = 1400;
    const startTime = performance.now();

    function animate(now) {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(end * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function LandingPage({ onGetStarted }) {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [amount, setAmount] = useState("1499");
  const [customer, setCustomer] = useState("Alex");
  const [copied, setCopied] = useState(false);
  const [previewCreated, setPreviewCreated] =
    useState(false);

  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  function handlePreview() {
    if (!customer.trim() || Number(amount) <= 0) {
      return;
    }

    setPreviewCreated(true);
    setCopied(false);
  }

  async function handleCopy() {
    const previewText =
      `QuickPay Preview\n` +
      `Customer: ${customer}\n` +
      `Amount: ₹${Number(amount).toLocaleString("en-IN")}`;

    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#070d18] text-white">
      {/* Background Decorations */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[110px]" />
        <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[110px]" />
        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 border-b border-white/10 bg-[#070d18]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-500/20">
              <Zap
                size={24}
                fill="white"
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                Quick
                <span className="text-emerald-400">
                  Pay
                </span>
              </h1>

              <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400">
                Smart Payments
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-9 text-sm font-medium text-slate-300 md:flex">
            <a
              href="#features"
              className="transition hover:text-emerald-400"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="transition hover:text-emerald-400"
            >
              How It Works
            </a>

            <a
              href="#preview"
              className="transition hover:text-emerald-400"
            >
              Live Preview
            </a>
          </div>

          {/* Desktop Button */}
          <button
            onClick={onGetStarted}
            className="hidden items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-400 md:flex"
          >
            Get Started
            <ArrowRight size={17} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setMobileMenuOpen(!mobileMenuOpen)
            }
            aria-label="Toggle menu"
            className="rounded-xl border border-white/10 p-2 md:hidden"
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="space-y-5 border-t border-white/10 bg-slate-950 px-6 py-6 md:hidden">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300"
            >
              How It Works
            </a>

            <a
              href="#preview"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-300"
            >
              Live Preview
            </a>

            <button
              onClick={onGetStarted}
              className="w-full rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950"
            >
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-28"
      >
        {/* Left */}
        <div className="landing-fade-up">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
            <Sparkles size={15} />
            A smarter way to manage payment requests
          </div>

          <h1 className="max-w-xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Make every
            <br />
            payment
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              effortless.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-8 text-slate-400">
            Generate payment links, share QR codes, and
            monitor your payment activity — all from one
            beautifully simple platform.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={onGetStarted}
              className="group flex items-center gap-3 rounded-2xl bg-emerald-500 px-7 py-4 font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
            >
              Start Using QuickPay
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </button>

            <a
              href="#preview"
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              Explore Preview
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <CheckCircle2
                size={17}
                className="text-emerald-400"
              />
              Easy setup
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2
                size={17}
                className="text-emerald-400"
              />
              QR code sharing
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2
                size={17}
                className="text-emerald-400"
              />
              Simple dashboard
            </span>
          </div>
        </div>

        {/* Right: Dashboard Preview */}
        <div className="relative landing-fade-up">
          <div className="absolute inset-4 rounded-[40px] bg-emerald-500/15 blur-[70px]" />

          <div className="landing-float relative rounded-[28px] border border-white/15 bg-slate-900/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">
                  QuickPay Overview
                </p>

                <h3 className="mt-1 text-xl font-bold">
                  Payment Dashboard
                </h3>
              </div>

              <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-400">
                <Wallet size={23} />
              </div>
            </div>

            {/* Preview Balance */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 p-6">
              <p className="text-sm text-emerald-50/80">
                Sample Transaction Volume
              </p>

              <div className="mt-3 flex items-end justify-between">
                <h2 className="text-3xl font-extrabold sm:text-4xl">
                  ₹<AnimatedNumber end={24850} />
                </h2>

                <span className="rounded-lg bg-white/20 px-3 py-1 text-xs font-semibold">
                  Illustrative
                </span>
              </div>

              <div className="mt-7 flex items-center justify-between text-xs text-emerald-50/80">
                <span>QuickPay Platform</span>
                <Zap size={20} fill="white" />
              </div>
            </div>

            {/* Preview Transactions */}
            <div className="mt-7">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold">
                  Recent Activity
                </h4>

                <span className="text-xs text-slate-500">
                  Sample data
                </span>
              </div>

              {[
                {
                  name: "Priya Sharma",
                  amount: "₹2,499",
                  color: "bg-violet-500",
                  initials: "PS",
                },
                {
                  name: "Rahul Mehta",
                  amount: "₹1,250",
                  color: "bg-blue-500",
                  initials: "RM",
                },
                {
                  name: "Aarav Patel",
                  amount: "₹3,799",
                  color: "bg-orange-500",
                  initials: "AP",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-white/5 py-4 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${item.color} text-xs font-bold`}
                    >
                      {item.initials}
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        {item.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        Example transaction
                      </p>
                    </div>
                  </div>

                  <span className="font-bold text-emerald-400">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Notification */}
          <div className="landing-float-delayed absolute -bottom-8 -left-4 hidden rounded-2xl border border-white/10 bg-slate-800 p-4 shadow-2xl sm:flex sm:items-center sm:gap-3 lg:-left-14">
            <div className="rounded-full bg-emerald-500/20 p-3">
              <CheckCircle2
                size={24}
                className="text-emerald-400"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Request Created
              </p>

              <p className="text-xs text-slate-400">
                Ready to share
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="relative border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 text-center sm:grid-cols-3 lg:px-10">
          <div>
            <p className="text-3xl font-extrabold text-emerald-400">
              3
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Simple Steps
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold">
              24/7
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Dashboard Access
            </p>
          </div>

          <div>
            <p className="text-3xl font-extrabold">
              1
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Unified Workspace
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Our Features
          </span>

          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Everything you need.
            <br />
            <span className="text-slate-500">
              Nothing you don't.
            </span>
          </h2>

          <p className="mt-5 text-slate-400">
            Built to simplify payment-request management
            for growing businesses.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.title}
                type="button"
                onClick={() => setActiveFeature(index)}
                className={`group rounded-3xl border p-7 text-left transition-all duration-300 hover:-translate-y-2 ${
                  activeFeature === index
                    ? "border-emerald-500/50 bg-emerald-500/10 shadow-xl shadow-emerald-500/5"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <div
                  className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg`}
                >
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>

                <ArrowUpRight
                  size={20}
                  className="mt-6 text-emerald-400 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="relative bg-white/[0.03] py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              How It Works
            </span>

            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Three steps to get started.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-8 transition hover:border-emerald-500/40"
                >
                  <span className="absolute right-7 top-5 text-6xl font-extrabold text-white/5">
                    {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Preview */}
      <section
        id="preview"
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10"
      >
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Interactive Experience
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            See QuickPay
            <br />
            <span className="text-emerald-400">
              in action.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">
            Try creating a sample payment request right
            here. Once you sign in, you can create actual
            records in your QuickPay dashboard.
          </p>

          <div className="mt-8 flex items-center gap-3 text-emerald-400">
            <CheckCircle2 size={21} />
            <span className="text-sm">
              Interactive preview — no database record created
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900 p-7 shadow-2xl sm:p-9">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-400">
              <Link2 size={23} />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                Payment Request Preview
              </h3>

              <p className="text-xs text-slate-400">
                Try the form
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="preview-customer"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Customer Name
              </label>

              <input
                id="preview-customer"
                value={customer}
                onChange={(event) => {
                  setCustomer(event.target.value);
                  setPreviewCreated(false);
                }}
                placeholder="Enter customer name"
                className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-4 text-white outline-none transition focus:border-emerald-500"
              />
            </div>

            <div>
              <label
                htmlFor="preview-amount"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Amount (₹)
              </label>

              <input
                id="preview-amount"
                type="number"
                min="1"
                value={amount}
                onChange={(event) => {
                  setAmount(event.target.value);
                  setPreviewCreated(false);
                }}
                placeholder="Enter amount"
                className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-4 text-white outline-none transition focus:border-emerald-500"
              />
            </div>

            <button
              onClick={handlePreview}
              disabled={
                !customer.trim() ||
                !Number.isFinite(Number(amount)) ||
                Number(amount) <= 0
              }
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-500 py-4 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Zap size={19} />
              Generate Preview
            </button>

            {previewCreated && (
              <div className="landing-fade-up rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={21} />

                  <span className="font-semibold">
                    Preview Generated!
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      Customer
                    </p>

                    <p className="mt-1 font-semibold">
                      {customer}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-400">
                      Amount
                    </p>

                    <p className="mt-1 text-xl font-extrabold text-emerald-400">
                      ₹
                      {Number(amount).toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopy}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/10"
                >
                  {copied ? (
                    <>
                      <Check size={17} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={17} />
                      Copy Preview Details
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-6 pb-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-16 text-center sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full border-[45px] border-white/10" />

          <div className="relative z-10">
            <Zap
              size={40}
              fill="white"
              className="mx-auto mb-6"
            />

            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
              Ready to simplify payments?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-emerald-50">
              Create your QuickPay account and start
              managing payment requests today.
            </p>

            <button
              onClick={onGetStarted}
              className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-slate-950 px-8 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-slate-900"
            >
              Get Started
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <Zap
              size={20}
              className="text-emerald-400"
            />

            <span className="font-bold">
              Quick
              <span className="text-emerald-400">
                Pay
              </span>
            </span>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} QuickPay.
            Built for smarter payment management.
          </p>

          <a
            href="#home"
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}