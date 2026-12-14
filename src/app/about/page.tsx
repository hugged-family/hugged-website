import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, MessagesSquare, BookOpen, Users, ShieldCheck } from "lucide-react";
import { Header } from "@/components/custom/SiteHeader";
import SiteFooter from "@/components/custom/SiteFooter";
import { Assets } from "@/lib/assets";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About HUGGED",
  description:
    "Meet HUGGED — India's guilt-free parenting village. A place for parents to connect, learn, share experiences and find support through every stage of parenthood.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About HUGGED | Your Parenting Village",
    description: "A guilt-free parenting village for every stage of parenthood.",
    url: "https://hugged.in/about",
    type: "website",
  },
};

const values = [
  {
    icon: Heart,
    title: "Guilt-free parenting",
    description:
      "Parenting is not a competition. We make room for honest experiences, different choices and the reassurance that every family is learning as they go.",
  },
  {
    icon: Users,
    title: "A village that understands",
    description:
      "Find people who understand the everyday realities of parenthood, share experiences and remind you that you do not have to figure everything out alone.",
  },
  {
    icon: BookOpen,
    title: "Learning with confidence",
    description:
      "Explore practical resources, expert perspectives and conversations that help you make informed decisions for your family.",
  },
  {
    icon: ShieldCheck,
    title: "Support with care",
    description:
      "We believe parenting spaces should feel respectful, welcoming and thoughtful about the different journeys families experience.",
  },
];

const experiences = [
  {
    icon: MessagesSquare,
    title: "Connect and share",
    description:
      "Be part of a parenting community where families can exchange stories, ask questions and learn from one another.",
  },
  {
    icon: BookOpen,
    title: "Explore resources",
    description:
      "Discover learning material and helpful guidance across pregnancy, postpartum, childcare and modern parenting.",
  },
  {
    icon: Users,
    title: "Learn together",
    description:
      "Take part in webinars, connect with experts and explore conversations that support your parenting journey.",
  },
];

export default function AboutPage() {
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
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-white/85">
                Our story · Our purpose
              </p>
              <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-[-.045em] sm:text-7xl">
                Parenting was never meant to be done alone.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/90 md:text-xl">
                HUGGED is India&apos;s guilt-free parenting village — a place to
                connect, learn and find support through every stage of
                parenthood.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/#village">
                  <Button className="h-12 rounded-full bg-white px-6 font-bold text-[#333333] hover:bg-white/90">
                    Explore the village <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center rounded-full border border-white/65 px-6 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Talk to our team
                </Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[500px]">
              <div className="absolute inset-[7%] rounded-full bg-white/15" />
              <div className="absolute inset-[15%] rounded-full border border-white/25" />
              <Image
                src={Assets.illustrations.intro4}
                alt="A parent represented in the HUGGED community illustration"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="relative z-10 object-contain drop-shadow-[0_18px_20px_rgba(51,51,51,.12)]"
              />
              <div className="absolute bottom-[9%] left-0 z-20 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#333333] shadow-lg">
                No guilt. Just support. <Heart className="ml-1 inline size-4 fill-[#ff6f61] text-[#ff6f61]" />
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[.7fr_1.3fr] md:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#5eb5a6]">
                Why HUGGED exists
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Every parent deserves a village.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-[#555555] md:text-lg">
              <p>
                Parenthood brings moments of joy, uncertainty, discovery and
                change. It also brings questions that do not always have
                straightforward answers. Somewhere along the way, many parents
                can feel that they have to navigate it all by themselves.
              </p>
              <p>
                HUGGED exists to make that journey feel less isolating. We are
                building a welcoming space where parents can connect with
                people who understand, explore useful knowledge and find
                support without the pressure to be perfect.
              </p>
              <p>
                Our belief is simple: there is no single right way to be a
                parent. Every family has its own story, and every parent
                deserves to feel heard, respected and supported.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#5eb5a6]">
                What guides us
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">
                A more human way to parent.
              </h2>
              <p className="mt-5 leading-7 text-[#666666]">
                The values behind the community we are building and the
                experiences we want every parent to have.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-3xl border border-[#333333]/10 bg-[#f8f4e3]/55 p-7"
                >
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#5eb5a6]/15 text-[#398f82]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#666666]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#5eb5a6]">
                The HUGGED experience
              </p>
              <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">
                One village. Many ways to feel supported.
              </h2>
              <p className="mt-5 leading-7 text-[#666666]">
                A connected space for community, knowledge and conversations
                throughout the parenting journey.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {experiences.map(({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  className="rounded-3xl bg-white p-8 shadow-[0_12px_40px_rgba(51,51,51,.04)]"
                >
                  <p className="text-xs font-bold tracking-[.15em] text-[#ff6f61]">
                    0{index + 1}
                  </p>
                  <Icon className="mt-7 size-8 text-[#5eb5a6]" aria-hidden="true" />
                  <h3 className="mt-5 font-heading text-2xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-[#666666]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#5eb5a6] px-5 py-16 text-center text-white md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Heart className="mx-auto size-8 fill-white" aria-hidden="true" />
            <h2 className="mt-5 font-heading text-4xl font-bold tracking-tight md:text-5xl">
              You do not have to do it alone.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/90">
              Find your people, discover helpful resources and be part of a
              community that makes room for every kind of parenting journey.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-bold text-[#333333] transition hover:bg-white/90"
            >
              Connect with HUGGED <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
