import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  MessageSquare,
  Send,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";

const automationFeatures = [
  {
    icon: Workflow,
    title: "No-Code Visual Automation",
    description:
      "Build multi-step automation flows triggered by incoming keywords, new contacts, or first messages—with zero code.",
  },
  {
    icon: Bot,
    title: "AI Digital Twin Auto-Reply",
    description:
      "Train an AI twin on your real WhatsApp style. Choose OFF, Suggest Drafts, or Full Auto-Send mode.",
  },
  {
    icon: Clock,
    title: "Custom Reply Delay Timing",
    description:
      "Maintain natural pacing with configurable reply delays (Instant, 10s, 30s, 1m, 3m, or custom seconds).",
  },
  {
    icon: Zap,
    title: "Instant Triggers & Webhooks",
    description:
      "Automatically tag contacts, route threads, send follow-ups, or fire external webhooks when events happen.",
  },
  {
    icon: Send,
    title: "Personalized Broadcasts",
    description:
      "Send targeted WhatsApp campaigns with dynamic customer parameters and live delivery tracking.",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Shared Inbox",
    description:
      "Monitor automated replies and jump into any conversation manually anytime from one unified inbox.",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Connect Your WhatsApp",
    description:
      "Link your WhatsApp account in seconds by scanning a QR code from your dashboard settings.",
  },
  {
    step: "02",
    title: "Set Automation & AI Rules",
    description:
      "Create keyword triggers, action workflows, and configure your AI Digital Twin tone and reply delay.",
  },
  {
    step: "03",
    title: "Run on Autopilot 24/7",
    description:
      "Incoming messages automatically trigger workflows, update contacts, and send human-like replies.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center">
            <Logo iconSize={32} />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#automation" className="hover:text-foreground transition-colors">
              Automation
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-secondary/60 to-background">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-primary mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              WhatsApp Automation &amp; AI Digital Twin
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Automate WhatsApp Replies in{" "}
              <span className="text-primary">Your Exact Voice</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Build no-code WhatsApp automation workflows, trigger instant actions
              from customer messages, and let your AI Digital Twin reply
              automatically with natural, customizable delay timing.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Start Automating <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Sign In to Dashboard
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Visual Automation Builder
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> AI Style Twin &amp; Reply Delay
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Real-Time WhatsApp Sync
              </span>
            </div>
          </div>
        </section>

        {/* Automation Features Section */}
        <section id="automation" className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Automation Suite
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              Everything you need to automate WhatsApp
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Combine rule-based workflows with AI intelligence so every lead and
              customer receives fast, accurate responses without manual effort.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {automationFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6 space-y-3 hover:border-primary/40 transition-colors"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How Automation Works */}
        <section id="how-it-works" className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                How It Works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                Go from setup to automated in 3 steps
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-background p-6 space-y-3"
                >
                  <span className="inline-block text-xs font-bold tracking-widest text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-border bg-background">
          <div className="mx-auto max-w-4xl px-6 py-16 text-center space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to put your WhatsApp on autopilot?
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Sign in or create an account to configure your automations and AI Digital Twin.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Sign In <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground">
          <span>Digital Twin WhatsApp — AI &amp; WhatsApp Automation CRM</span>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="hover:text-foreground transition-colors">
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
