import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Handshake, Mail, MessageCircle, HelpCircle } from "lucide-react";
import { Header } from "@/components/custom/SiteHeader";
import SiteFooter from "@/components/custom/SiteFooter";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with HUGGED for support, collaborations, career opportunities or general enquiries. We would be glad to hear from you.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact HUGGED",
    description: "Reach the HUGGED team for support, partnerships and general enquiries.",
    url: "https://hugged.in/contact",
    type: "website",
  },
};

const contacts = [
  {
    icon: MessageCircle,
    title: "General enquiries",
    description: "Questions, feedback or anything else you would like to share with our team.",
    email: "founders@hugged.in",
    action: "Email our team",
  },
  {
    icon: Handshake,
    title: "Collaborations and partnerships",
    description: "Interested in working together, community initiatives or brand collaborations?",
    email: "collabs@hugged.in",
    action: "Discuss a collaboration",
  },
  {
    icon: BriefcaseBusiness,
    title: "Careers",
    description: "Interested in contributing to a more supportive parenting ecosystem?",
    email: "careers@hugged.in",
    action: "Explore opportunities",
  },
];

export default function ContactPage() {
  const onNavigate = (id: string) => {
    if (typeof window !== "undefined") {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f4e3] text-[#333333]">
      <Header onNavigate={onNavigate} />

      <main>
        <section className="relative isolate overflow-hidden bg-[#ff6f61] px-5 py-20 text-white md:px-10 md:py-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(94,181,166,.35),transparent_38%),radial-gradient(ellipse_at_10%_90%,rgba(255,255,255,.12),transparent_34%)]"
          />
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-white/85">
              We are listening
            </p>
            <h1 className="max-w-3xl font-heading text-5xl font-bold leading-[1.05] tracking-[-.045em] sm:text-7xl">
              We would love to hear from you.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/90 md:text-xl">
              Have a question, an idea or something you would like to discuss?
              Reach out to the HUGGED team. We are here to help you find the
              right conversation.
            </p>
            <a
              href="mailto:founders@hugged.in"
              className="mt-9 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-[#333333] transition hover:bg-white/90"
            >
              <Mail className="mr-2 size-4" /> Email HUGGED
            </a>
          </div>
        </section>

        <section className="px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#5eb5a6]">
                Get in touch
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">
                How can we help?
              </h2>
              <p className="mt-5 leading-7 text-[#666666]">
                Choose the topic that best matches your enquiry and contact the
                relevant team directly.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {contacts.map(({ icon: Icon, title, description, email, action }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-3xl border border-[#333333]/10 bg-white p-8 shadow-[0_12px_40px_rgba(51,51,51,.04)]"
                >
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#5eb5a6]/15 text-[#398f82]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-bold">{title}</h3>
                  <p className="mt-3 min-h-20 leading-7 text-[#666666]">
                    {description}
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-7 inline-flex items-center gap-2 break-all text-sm font-bold text-[#398f82] transition hover:text-[#ff6f61]"
                  >
                    {email} <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#333333] px-5 text-sm font-bold text-white transition hover:bg-[#ff6f61]"
                  >
                    {action} <ArrowUpRight className="ml-2 size-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <div className="grid size-12 place-items-center rounded-2xl bg-[#ff6f61]/12 text-[#ff6f61]">
                <HelpCircle className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight md:text-4xl">
                Looking for account or app support?
              </h2>
              <p className="mt-4 leading-7 text-[#666666]">
                For account-related questions, app feedback or help using
                HUGGED, write to our team with a brief description of the
                issue. Please avoid including passwords, payment credentials
                or other sensitive information in your email.
              </p>
              <a
                href="mailto:founders@hugged.in?subject=HUGGED%20App%20Support"
                className="mt-6 inline-flex items-center gap-2 font-bold text-[#398f82] hover:text-[#ff6f61]"
              >
                Contact app support <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="rounded-3xl bg-[#f8f4e3] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#5eb5a6]">
                Before you write
              </p>
              <h3 className="mt-4 font-heading text-2xl font-bold">
                Help us get your message to the right place.
              </h3>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-[#666666]">
                <li className="flex gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-[#ff6f61]" />
                  Include a clear subject line describing your enquiry.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-[#ff6f61]" />
                  Share the relevant details so our team can understand your request.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-[#ff6f61]" />
                  For app issues, mention your device and app version where possible.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 text-center md:px-10 md:py-20">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#5eb5a6]">
              Stay connected
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight md:text-4xl">
              There is a place for you in our village.
            </h2>
            <p className="mt-4 leading-7 text-[#666666]">
              Learn more about the community and what we are building for
              parents and families.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex h-12 items-center rounded-full bg-[#5eb5a6] px-6 text-sm font-bold text-white transition hover:bg-[#469f91]"
            >
              About HUGGED <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
