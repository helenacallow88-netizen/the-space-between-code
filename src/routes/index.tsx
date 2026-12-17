import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
const heroImg = "/smiling%20listening%20with%20Jen.JPG";
const coachingImg = "/open%20hands%20explaining.JPG";
const consultingImg = "/LY%20facilitaor%20close%20up.webp";
const wellbeingImg = "/close%20up%20hand%20on%20head%20and%20neck.JPG";
const helenaImg = "/Emma%20and%20I%20laughing.JPG";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Space Between | Coaching • Consulting • Wellbeing" },
      { name: "description", content: "Space to pause. Perspective to move forward. Coaching, consulting and wellbeing for individuals, leaders and organisations." },
      { property: "og:title", content: "The Space Between — Coaching • Consulting • Wellbeing" },
      { property: "og:description", content: "Space to pause. Perspective to move forward." },
    ],
  }),
  component: Home,
});

const offers = [
  {
    title: "Coaching",
    image: coachingImg,
    eyebrow: "Personal • Professional • One to one",
    description: "For people navigating change, exploring identity, confidence or belonging, and seeking to better understand themselves and how they relate to others.",
    to: "/individuals" as const,
    action: "Explore coaching",
  },
  {
    title: "Workplaces",
    image: consultingImg,
    eyebrow: "Leaders • Teams • Organisations",
    description: "Coaching, consulting, facilitation and wellbeing to support leaders, strengthen working relationships and help organisations navigate change.",
    to: "/organisations" as const,
    action: "Explore workplaces",
  },
  {
    title: "Wellbeing",
    image: wellbeingImg,
    eyebrow: "Individuals • Friends • Groups",
    description: "Individual massage treatments and private pamper gatherings, offering space to rest, recharge and reconnect.",
    to: "/experiences" as const,
    action: "Explore wellbeing",
  },
];

// Extended launch offer 2026: UK local time is GMT during this window.
const campaignStart = Date.parse("2026-11-27T00:00:00Z");
const campaignEnd = Date.parse("2026-12-05T00:00:00Z");

function ExtendedLaunchBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      if (timer !== undefined) clearTimeout(timer);
      const now = Date.now();
      setVisible(now >= campaignStart && now < campaignEnd);
      const next = now < campaignStart ? campaignStart : now < campaignEnd ? campaignEnd : null;
      if (next !== null) timer = setTimeout(refresh, Math.min(next - now, 2147483647));
    };
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  if (!visible) return null;
  return (
    <section aria-label="Extended Launch Offer gift vouchers" className="surface-clay border-b border-border">
      <div className="container-prose grid items-center gap-5 py-8 md:grid-cols-12 md:py-10">
        <div className="md:col-span-8">
          <p className="eyebrow">Extended Launch Offer • Until Friday 4 December</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Give a little space <span className="italic text-terracotta">this Christmas.</span></h2>
          <p className="mt-3 text-lg text-muted-foreground">Give the gift of rest, care and connection. Enjoy £5 off per person on massage and private pamper gathering gift vouchers until midnight on Friday.</p>
          <p className="mt-2 text-sm text-muted-foreground">Massage from £40 • Private gatherings from £160 • Vouchers valid for 12 months.</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <Link to="/gift-vouchers" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90">Explore gift vouchers</Link>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="tsb-home-refresh">
      <style>{` .tsb-home-refresh { background:#fff7e9; color:#422638; } .tsb-home-refresh .surface-warm {background:#fff7e9;} .tsb-home-refresh .text-muted-foreground {color:#654d59;} .tsb-home-refresh .text-terracotta {color:#ac4937;} .tsb-home-refresh .bg-primary {background:#422638;color:#fff7e9;} .tsb-home-refresh .eyebrow {color:#784033;} .tsb-home-refresh .surface-clay {background:#e8b8b9;} .tsb-home-refresh .surface-sage,.tsb-home-refresh .surface-ink {background:#422638;color:#fff7e9;} .tsb-home-refresh .surface-sage h2,.tsb-home-refresh .surface-sage p,.tsb-home-refresh .surface-sage a,.tsb-home-refresh .surface-ink h2,.tsb-home-refresh .surface-ink p {color:#fff7e9;} .tsb-home-refresh .surface-sage .eyebrow,.tsb-home-refresh .surface-ink .eyebrow {color:#e8b8b9!important;} .tsb-home-refresh #services a:nth-child(1) {background:#efd0c4;} .tsb-home-refresh #services a:nth-child(2) {background:#e8b8b9;} .tsb-home-refresh #services a:nth-child(3) {background:#cdd6c5;} .tsb-home-refresh #services a {border:0;border-radius:5rem 5rem 1rem 1rem;} .tsb-home-refresh #services a img {aspect-ratio: 4/3;} .tsb-home-refresh h1,.tsb-home-refresh h2 {letter-spacing:-.045em;} .tsb-home-refresh .hero-photo {border-radius:48% 48% 1rem 1rem;animation:tsb-arrive .8s ease-out;} @keyframes tsb-arrive {from{opacity:.5;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} @media(prefers-reduced-motion:reduce){.tsb-home-refresh *{animation:none!important;transition:none!important;}} `}</style>
      <ExtendedLaunchBanner />
      <section className="surface-warm">
        <div className="container-prose grid gap-12 pb-20 pt-16 md:grid-cols-12 md:items-center md:pb-28 md:pt-24">
          <div className="md:col-span-7">
            <p className="eyebrow">Coaching • Consulting • Wellbeing</p>
            <h1 className="mt-7 text-balance text-4xl leading-[1.08] md:text-6xl lg:text-7xl">Space to pause. <span className="italic text-terracotta">Perspective to move forward.</span></h1>
            <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed md:text-2xl">I bring a little more space, perspective and connection to the way we live, work and relate.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Whether you’re looking to better understand yourself, navigate challenges with others, create a healthier workplace or simply take some time to rest and recharge, The Space Between is here for you.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#services" className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground hover:opacity-90">Explore my services</a>
              <Link to="/contact" className="rounded-full border border-foreground/25 px-6 py-3 text-sm text-foreground hover:bg-foreground/5">Let's talk</Link>
            </div>
          </div>
          <div className="md:col-span-5"><img src={heroImg} alt="Helena listening during a coaching conversation" className="hero-photo aspect-[5/4] md:aspect-[4/4] w-full rounded-[2rem] object-cover object-[50%_40%] shadow-[0_28px_60px_-32px_rgba(60,30,15,.35)]" /></div>
        </div>
      </section>

      <div className="bg-[#ac4937] px-6 py-5 text-center font-serif text-xl text-[#fff7e9]">For the whole person, and everything in between.</div>
      <section id="services" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-prose">
          <p className="eyebrow">How we can work together</p>
          <h2 className="mt-4 max-w-3xl text-3xl md:text-5xl">Three ways to make space for what matters.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Each service has its own purpose. Together, they reflect my belief that we're more than our job titles, our thoughts or a single part of our lives.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[offers[0], offers[2], offers[1]].map((offer) => (
              <Link key={offer.title} to={offer.to} className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition-shadow hover:shadow-xl">
                <img src={offer.image} alt="" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" loading="lazy" />
                <div className="flex flex-1 flex-col p-7">
                  <p className="eyebrow text-xs">{offer.eyebrow}</p>
                  <h3 className="mt-4 text-3xl">{offer.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{offer.description}</p>
                  <span className="mt-8 text-sm font-medium">{offer.action} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-clay py-16 md:py-20"><div className="container-prose grid items-center gap-8 md:grid-cols-12"><div className="md:col-span-8"><p className="eyebrow">Wellbeing gift vouchers</p><h2 className="mt-4 text-3xl md:text-4xl">Give someone a moment to pause.</h2><p className="mt-4 text-lg text-muted-foreground">A thoughtful gift of relaxation: Indian Head Massage, Head &amp; Hand Massage or a private pamper gathering, with e-vouchers delivered by email.</p></div><div className="md:col-span-4 md:text-right"><Link to="/gift-vouchers" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Explore gift vouchers</Link></div></div></section>


      <section className="py-20 md:py-28">
        <div className="container-prose grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4"><p className="eyebrow">My approach</p><h2 className="mt-4 text-3xl md:text-4xl">Pause. Reflect. Reconnect.</h2></div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-8">
            <p>You can arrive exactly as you are — with energy or stillness, clarity or uncertainty, questions or no particular agenda. Our thoughts, emotions, bodies and relationships all have something to tell us, if we make room to listen.</p>
            <p>Together, we explore what's present with curiosity, care and, when helpful, an honest challenge. There may be reflection, movement, laughter or quiet. Sometimes the experience is valuable in itself; sometimes it brings clarity or inspires change. There's no prescribed pace. Coaching is a space for exploration and development, not therapy.</p>
            <p className="font-serif text-2xl text-foreground">A little space can open up a different perspective.</p>
          </div>
        </div>
      </section>

      <section className="surface-sage py-20 md:py-24">
        <div className="container-prose grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-4"><img src={helenaImg} alt="Helena sharing laughter during a conversation" className="aspect-[4/5] w-full rounded-[1.75rem] object-cover" loading="lazy" /></div>
          <div className="md:col-span-8">
            <p className="eyebrow">Meet Helena</p>
            <h2 className="mt-4 text-3xl md:text-5xl">Come as you are. Discover what's possible.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">I'm a coach, consultant and wellbeing practitioner with over 15 years' experience developing people and supporting leaders. I've led national teams, worked with senior executives, facilitated difficult conversations and supported individuals to find their own way forward.</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">I bring warmth, curiosity and care, alongside a willingness to explore questions that aren't always easy to ask. I value the experience itself — feeling heard, finding stillness, discovering something unexpected or simply having room to be. Sometimes that opens up a new perspective or a way forward; sometimes its meaning unfolds over time.</p>
            <Link to="/about" className="mt-7 inline-flex text-sm font-medium underline underline-offset-4">More about me →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-prose">
          <p className="eyebrow">Kind words</p>
          <h2 className="mt-4 text-3xl md:text-4xl">What people say.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">A few reflections from people I've coached and worked alongside.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <blockquote className="rounded-[1.5rem] border border-border bg-card p-7">
              <p className="font-serif text-lg leading-relaxed">“I come away from sessions with her feeling inspired and energised.”</p>
              <footer className="mt-6 text-sm text-muted-foreground">— Coaching client</footer>
            </blockquote>
            <blockquote className="rounded-[1.5rem] border border-border bg-card p-7">
              <p className="font-serif text-lg leading-relaxed">“Helena really, and very genuinely, cares about people. She is good at building lasting relationships. She is kind. She is honest and trustworthy.”</p>
              <footer className="mt-6 text-sm text-muted-foreground">— Kurtis, former CEO</footer>
            </blockquote>
            <blockquote className="rounded-[1.5rem] border border-border bg-card p-7">
              <p className="font-serif text-lg leading-relaxed">“Helena leads people equally well from in front (directing), alongside (collaborating) and behind (supporting).”</p>
              <footer className="mt-6 text-sm text-muted-foreground">— Mark, former team member</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="surface-ink py-20 md:py-28">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow" style={{ color: "var(--rose)" }}>Let's connect</p>
          <h2 className="mt-4 font-serif text-4xl text-cream md:text-5xl">What would you like to make space for?</h2>
          <p className="mt-6 text-lg leading-relaxed text-cream/80">Whether you have a clear idea or just know something needs to shift, we can explore the right support for you.</p>
          <Link to="/contact" className="mt-9 inline-flex rounded-full bg-cream px-6 py-3 text-sm text-ink hover:opacity-90">Start a conversation</Link>
        </div>
      </section>
    </div>
  );
}
