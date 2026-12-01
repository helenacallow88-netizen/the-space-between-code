import { createFileRoute, Link } from "@tanstack/react-router";
import image from "@/assets/organizations-visual.jpg";

export const Route = createFileRoute("/organisations")({
  head: () => ({ meta: [
    { title: "Workplaces — The Space Between" },
    { name: "description", content: "Leadership coaching, people-centred consulting, facilitation and workplace wellbeing for businesses and organisations." },
    { property: "og:title", content: "Workplaces — The Space Between" },
  ] }),
  component: Consulting,
});

const support = [
  { title: "A trusted thinking partner", body: "A confidential space for leaders to think out loud, test ideas, understand their blind spots and work through real decisions with constructive challenge." },
  { title: "The people side of management", body: "Practical guidance on relationships, communication, expectations, feedback, boundaries and conversations that feel difficult to have." },
  { title: "Bringing people with you", body: "Balance leadership priorities and business realities with the experiences of your team — especially when things are growing or changing." },
  { title: "Team connection & facilitation", body: "Thoughtful workshops and facilitated conversations that build understanding, trust and clearer ways of working together." },
];



function Consulting() {
  return (
    <>
      <section className="surface-warm"><div className="container-prose grid gap-12 pb-20 pt-16 md:grid-cols-12 md:items-center md:pb-28 md:pt-24">
        <div className="md:col-span-7"><p className="eyebrow">Workplaces</p><h1 className="mt-6 text-4xl md:text-6xl">Bringing the human side <span className="italic text-terracotta">of business into focus.</span></h1>
          <p className="mt-7 font-serif text-xl leading-relaxed md:text-2xl">Strengthening working relationships, developing leaders and creating space for connection.</p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">I work with businesses and organisations to navigate change and create environments where people feel connected, valued and able to thrive. My work explores how people relate to themselves, their colleagues and the purpose of the organisation.</p>
          <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Explore how we can work together</Link></div>
        <div className="md:col-span-5"><img src={image} alt="" className="aspect-[4/5] w-full rounded-[2rem] object-cover" /></div>
      </div></section>

      <section className="py-20 md:py-28"><div className="container-prose"><p className="eyebrow">How I can work with your organisation</p><div className="mt-8 grid gap-6 md:grid-cols-3">{[{title:"Leadership coaching & consulting",question:"Are you a founder, CEO or someone who leads people?",body:"A trusted thought partner for the complexities of leading people. Combining coaching, mentoring and consulting, I support you to navigate team dynamics, difficult conversations, leadership challenges and people-related decisions."},{title:"Organisational consulting & facilitation",question:"Do you want to strengthen how your people work together?",body:"Making space for different voices, understanding what's really happening and bridging the gap between leadership intentions and people's lived experiences. Bespoke workshops and facilitation can support team dynamics, communication, trust and navigating change."},{title:"Workplace wellbeing & connection",question:"Do you want to bring a little more joy and connection to work?",body:"Through movement, playful activities, shared experiences and restorative massage, I create opportunities for people to build trust, explore new ways of working together, have fun and unwind."}].map(s=><article key={s.title} className="rounded-[1.5rem] border border-border bg-card p-7"><h2 className="text-2xl">{s.title}</h2><p className="mt-4 font-medium">{s.question}</p><p className="mt-4 text-muted-foreground">{s.body}</p><Link to={s.title === "Workplace wellbeing & connection" ? "/workplace-wellbeing" : "/contact"} className="mt-6 inline-flex text-sm underline underline-offset-4">{s.title === "Workplace wellbeing & connection" ? "Explore wellbeing packages →" : "Let’s talk →"}</Link></article>)}</div><p className="mt-6 text-muted-foreground">Personally delivered support, tailored to the needs and size of your team. Get in touch to discuss formats and pricing.</p></div></section>

      <section className="surface-sage py-20 md:py-28"><div className="container-prose">
        <p className="eyebrow">Where I can help</p><h2 className="mt-4 text-3xl md:text-4xl">Real people challenges. Practical support.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">{support.map(s => <article key={s.title} className="rounded-[1.5rem] border border-border bg-card p-8"><h3 className="text-2xl">{s.title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p></article>)}</div>
      </div></section>

      <section className="py-20 md:py-28"><div className="container-prose"><p className="eyebrow">My consulting process</p><h2 className="mt-4 text-3xl md:text-4xl">From listening to meaningful action.</h2><div className="mt-10 grid gap-5 md:grid-cols-4">{[{title:"Listen",body:"Understand people's experiences and perspectives across the organisation."},{title:"Make sense",body:"Identify patterns, tensions, relational dynamics and opportunities for change."},{title:"Reflect and challenge",body:"Share insights, explore assumptions and bring different perspectives into the conversation."},{title:"Move forward",body:"Facilitate decisions and practical action that support both people and organisational purpose."}].map((s,i)=><article key={s.title} className="rounded-[1.5rem] border border-border p-6"><p className="eyebrow">0{i+1}</p><h3 className="mt-4 text-2xl">{s.title}</h3><p className="mt-4 text-muted-foreground">{s.body}</p></article>)}</div></div></section>
      <section className="surface-sage py-20 md:py-24"><div className="container-prose max-w-3xl"><p className="eyebrow">Identity, inclusion & belonging</p><h2 className="mt-4 text-3xl md:text-4xl">Making space for different voices.</h2><p className="mt-5 text-lg text-muted-foreground">Our identities and lived experiences shape how we experience the workplace, how we relate to others and whether we feel a genuine sense of belonging.</p><p className="mt-4 text-lg text-muted-foreground">Drawing on my personal and professional experience, including founding and leading a People of Colour network, I have a particular interest in creating spaces where people of colour feel seen, heard and valued, and where organisations can explore identity, inclusion and belonging through meaningful and sometimes challenging conversations.</p></div></section>

      <section className="surface-clay py-20 md:py-24"><div className="container-prose grid gap-8 md:grid-cols-12"><div className="md:col-span-4"><p className="eyebrow">My approach</p><h2 className="mt-4 text-3xl md:text-4xl">Human, not fluffy.</h2></div><div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-8"><p>I'm warm, supportive and honest. I care about how people feel, and I care about what actually changes. We'll explore the situation from different angles, challenge assumptions and agree realistic steps you can take.</p><p>My particular strength is the human side of leadership. If a project also needs specialist HR policies, systems or operational processes, I can discuss involving an appropriate specialist rather than pretending to cover everything myself.</p><p className="font-serif text-2xl text-foreground">Good leadership isn't just what you achieve. It's how you bring people with you.</p></div></div></section>
      <section className="py-20 md:py-28"><div className="container-prose">
        <p className="eyebrow">From people I've worked with</p>
        <h2 className="mt-4 text-3xl md:text-4xl">Leadership is personal. So is the feedback.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">These reflections come from former colleagues and leaders I've worked alongside, rather than clients of The Space Between.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <blockquote className="rounded-[1.5rem] border border-border bg-card p-8">
            <p className="font-serif text-xl leading-relaxed">“Helena leads people equally well from in front (directing), alongside (collaborating) and behind (supporting).”</p>
            <p className="mt-5 font-serif text-xl leading-relaxed">“She's a magician at bringing people together to deliver against our core objectives.”</p>
            <footer className="mt-7 text-sm text-muted-foreground">— Mark, former team member</footer>
          </blockquote>
          <blockquote className="rounded-[1.5rem] border border-border bg-card p-8">
            <p className="font-serif text-xl leading-relaxed">“An accomplished coach, Helena is adept at asking the right questions…”</p>
            <p className="mt-5 font-serif text-xl leading-relaxed">“Above all, Helena is brave. She’ll speak truth to power. And speak truth to peers, as well.”</p>
            <footer className="mt-7 text-sm text-muted-foreground">— Kurtis, former CEO</footer>
          </blockquote>
          <blockquote className="rounded-[1.5rem] border border-border bg-card p-8">
            <p className="font-serif text-xl leading-relaxed">“She has a rare ability to lead people through periods of uncertainty with confidence, empathy and authenticity.”</p>
            <p className="mt-5 font-serif text-xl leading-relaxed">“Rather than simply managing performance, she invested in people, challenged them to grow, and gave them the confidence to achieve more than they thought possible.”</p>
            <footer className="mt-7 text-sm text-muted-foreground">— John, former team member · Edited excerpts</footer>
          </blockquote>
          <blockquote className="rounded-[1.5rem] border border-border bg-card p-8">
            <p className="font-serif text-xl leading-relaxed">“H is an exceptional presenter and facilitator, able to bring complex ideas to life with clarity, warmth and purpose. As a manager, she leads with trust, creating the space and psychological safety for people to flourish rather than micromanaging them.”</p>
            <p className="mt-5 font-serif text-xl leading-relaxed">“That combination of self-awareness, generosity and high standards is rare and hugely impactful.”</p>
            <footer className="mt-7 text-sm text-muted-foreground">— Rab, former team member · Edited excerpts</footer>
          </blockquote>
          <blockquote className="rounded-[1.5rem] border border-border bg-card p-8 md:col-span-2">
            <p className="font-serif text-xl leading-relaxed">“You have had a profound impact on so many, given people the space, your care, your time and so importantly, given them a voice.”</p>
            <footer className="mt-7 text-sm text-muted-foreground">— Julie, former Director</footer>
          </blockquote>
        </div>
      </div></section>

      <section className="surface-ink py-20"><div className="container-prose max-w-3xl"><h2 className="text-4xl text-cream">Let's talk about your people challenge.</h2><p className="mt-5 text-lg text-cream/80">You don't need to know which format is right yet. Tell me what's happening and what you'd like to change.</p><Link to="/contact" className="mt-8 inline-flex rounded-full bg-cream px-6 py-3 text-sm text-ink">Start a conversation</Link></div></section>
    </>
  );
}
