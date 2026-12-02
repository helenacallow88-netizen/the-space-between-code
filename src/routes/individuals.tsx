import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/individuals")({
  head: () => ({ meta: [
    { title: "Coaching — The Space Between" },
    { name: "description", content: "Personal and professional one-to-one coaching with Helena Callow. A welcoming space to pause, reflect, connect with yourself and explore what's possible." },
    { property: "og:title", content: "Coaching — The Space Between" },
  ] }),
  component: Coaching,
});

const themes = [
  {
    "title": "Identity & belonging",
    "question": "Not quite sure where you fit in?",
    "problem": "Perhaps you've spent much of your life adapting to different people, cultures or environments. You find yourself somewhere in between, navigating different parts of your identity and the expectations of others.",
    "support": "Together, we can explore who you are beyond those expectations, embrace the different parts of yourself and find a sense of belonging without having to change who you are."
  },
  {
    "title": "Relationships & communication",
    "question": "Finding it difficult to express what you really need?",
    "problem": "Perhaps you find yourself people-pleasing, avoiding difficult conversations, repeating unhelpful patterns or prioritising other people's needs over your own.",
    "support": "Whether in your personal life or at work, we can explore how you relate to others, communicate more authentically, establish healthy boundaries and build meaningful connections without losing yourself in the process."
  },
  {
    "title": "Confidence & self-awareness",
    "question": "Do you sometimes feel both too much and not enough?",
    "problem": "Perhaps you second-guess yourself, struggle to trust your decisions or feel disconnected from what you really want. You might be navigating change, questioning your direction or feeling exhausted from constantly trying to prove yourself.",
    "support": "Together, we can develop a deeper understanding of yourself, reconnect with your needs and values, and build the confidence to make choices that feel right for you."
  }
];
function Coaching() {
  return (
    <>
      <section className="surface-warm"><div className="container-prose max-w-3xl pb-20 pt-16 md:pb-28 md:pt-24"><div>
        <p className="eyebrow">Coaching</p><h1 className="mt-6 text-4xl md:text-6xl">Understanding yourself. <span className="italic text-terracotta">Finding your way forward.</span></h1>
        <p className="mt-6 font-serif text-xl leading-relaxed md:text-2xl">I work with people who are navigating change, exploring their identity and sense of belonging, or seeking a deeper understanding of themselves and how they relate to others.</p>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">You might be questioning what you want from life, navigating a challenging interpersonal dynamic, exploring your confidence or finding yourself at a personal or professional crossroads. Through conversation, reflection and body-oriented coaching, we'll make space to explore what's happening for you, with curiosity, compassion and constructive challenge.</p><p className="mt-4 font-medium">Personal & professional 1:1 coaching • In West Hove or online.</p>
        <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Arrange a free 30-minute discovery call</Link>
      </div></div></section>

      <section className="py-20 md:py-28"><div className="container-prose grid gap-10 md:grid-cols-12"><div className="md:col-span-4"><p className="eyebrow">Working with the whole person</p><h2 className="mt-4 text-3xl md:text-4xl">More than thinking it through.</h2></div><div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-8"><p>Sometimes you can understand something logically and still sense there's more to discover. We can gently explore your thoughts, feelings and what you notice in your body, making room to listen to the whole of you.</p><p>There might be conversation, stillness, reflective questions or, if you choose, grounding and movement. We follow what feels useful to you, without forcing an answer or rushing towards a particular outcome. Coaching is present-focused and isn't therapy or trauma treatment.</p><p className="font-serif text-2xl text-foreground">There's wisdom in the whole of you — your thoughts, feelings, body and everything in between.</p></div></div></section>

      <section className="surface-sage py-20 md:py-24"><div className="container-prose"><p className="eyebrow">What we can explore</p><h2 className="mt-4 text-3xl md:text-4xl">Start wherever you are.</h2><p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed md:text-2xl">I create spaces where people no longer have to fragment themselves in order to belong.</p><div className="mt-10 grid gap-6 md:grid-cols-3">{themes.map(t => <article key={t.title} className="rounded-[1.5rem] border border-border bg-cream/70 p-6 md:p-8"><p className="eyebrow">{t.title}</p><h3 className="mt-4 text-2xl">{t.question}</h3><p className="mt-5 leading-relaxed text-muted-foreground">{t.problem}</p><p className="mt-4 leading-relaxed text-muted-foreground">{t.support}</p></article>)}</div></div></section>
      <section className="py-20 md:py-28"><div className="container-prose max-w-3xl"><p className="eyebrow">Your investment</p><h2 className="mt-4 text-3xl md:text-4xl">Make space for yourself.</h2><div className="mt-8 grid gap-6 sm:grid-cols-2">{[{duration:"60 minutes",price:"£80",block:"£450"},{duration:"90 minutes",price:"£95",block:"£530"}].map(s => <article key={s.duration} className="rounded-[1.5rem] border border-border bg-card p-8"><p className="eyebrow">{s.duration}</p><p className="mt-4 font-serif text-4xl text-terracotta">{s.price}</p><p className="mt-4">Block of six sessions · {s.block}</p></article>)}</div><h3 className="mt-10 text-2xl">Let's get to know each other.</h3><p className="mt-4 text-lg text-muted-foreground">A free, no-obligation 30-minute discovery call to explore what you're looking for, ask questions and see whether we're a good fit.</p><Link to="/contact" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Arrange your discovery call</Link></div></section>

      <section className="py-20 md:py-24"><div className="container-prose max-w-3xl">
        <p className="eyebrow">From a coaching client</p>
        <blockquote className="mt-6 rounded-[1.5rem] border border-border bg-card p-8 md:p-10">
          <p className="font-serif text-xl leading-relaxed md:text-2xl">“Helena is an excellent coach - she is compassionate and sensitive - able to adapt to client needs with flexibility and a range of approaches and tools.</p>
          <p className="mt-5 font-serif text-xl leading-relaxed md:text-2xl">I come away from sessions with her feeling inspired and energised.</p>
          <p className="mt-5 font-serif text-xl leading-relaxed md:text-2xl">I would truly recommend to anyone looking for guidance and support through any of life's challenges or changes.</p>
          <p className="mt-5 font-serif text-xl leading-relaxed md:text-2xl">Thank you so much Helena!”</p>
          <footer className="mt-7 text-sm text-muted-foreground">— Coaching client</footer>
        </blockquote>
      </div></section>
      <section className="pb-20"><div className="container-prose max-w-3xl"><blockquote className="rounded-[1.5rem] border border-border bg-card p-8"><p className="font-serif text-xl leading-relaxed">“you were always a listening ear who would provide a non-judgemental sounding board and always listen to worries and concerns with an incredibly open mind.”</p><footer className="mt-6 text-sm text-muted-foreground">— Anonymous individual supported through coaching and development</footer></blockquote></div></section>
      <section className="surface-clay py-20"><div className="container-prose max-w-3xl"><p className="eyebrow">Training & approach</p><h2 className="mt-4 text-3xl md:text-4xl">Qualified, curious and responsive to you.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">My training includes a Level 5 Diploma in Personal Performance Coaching with The Coaching Academy and Level 2 Body-Oriented Coaching with The Somatic School (both ICF-accredited training programmes), alongside Neuro-Linguistic Programming (NLP). I tailor sessions to you, always making space for choice and consent.</p></div></section>
      <section className="py-20"><div className="container-prose max-w-3xl text-center"><h2 className="text-3xl md:text-5xl">There's room for you here.</h2><p className="mt-5 text-lg text-muted-foreground">Whether you're navigating a change, exploring something important or simply curious about what coaching might offer, you're welcome to start with a conversation. No pressure to have it all figured out.</p><Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Start a conversation</Link></div></section>
    </>
  );
}
