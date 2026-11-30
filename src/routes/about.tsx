import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImage from "@/assets/About me leopard print.jpeg";
import natureImage from "@/assets/In nature selfie.jpeg";
import tropicalImage from "@/assets/Surrounded by leaves.jpeg";
import { SpaceBetweenMark } from "../components/space-between-mark";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Helena — The Space Between" },
    { name: "description", content: "Meet Helena, the person behind The Space Between. A warm, practical approach to coaching, people-centred consulting and wellbeing, shaped by connection, curiosity and experience." },
    { property: "og:title", content: "About Helena — The Space Between" },
  ] }),
  component: About,
});

const experience = [
  "15+ years in people development, leadership and programme delivery",
  "Led national coaching teams and supported leaders and early-career professionals",
  "Level 5 Diploma in Personal Performance Coaching — The Coaching Academy (ICF-accredited training)",
  "Neuro-linguistic Programming (NLP)",
  "Level 2 Body-Oriented Coaching training with The Somatic School (ICF-accredited training)",
  "Experienced facilitator, event host and constructive leadership thought partner",
  "Founded and led a People of Colour network",
];

function About() {
  return (
    <>
      <section className="surface-warm"><div className="container-prose grid gap-10 pb-20 pt-16 md:grid-cols-12 md:items-center md:pb-28 md:pt-24">
        <div className="md:col-span-7">
          <p className="eyebrow">About me</p>
          <h1 className="mt-6 text-4xl leading-[1.08] md:text-6xl">Hello, I'm Helena. <span className="italic text-terracotta">Human first, always.</span></h1>
          <p className="mt-7 max-w-xl font-serif text-xl leading-relaxed md:text-2xl">For the whole person, and everything in between.</p><p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">I'm a coach, consultant and wellbeing practitioner who believes people are far more interesting than the boxes we put them in.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">I love meaningful conversations, bringing people together and creating the conditions for someone to see things differently. I bring warmth, curiosity and care, alongside a willingness to explore questions that aren't always easy to ask. I value what happens in the moment just as much as what might unfold afterwards.</p>
        </div>
        <div className="md:col-span-5"><div className="aspect-[3/4] overflow-hidden rounded-[2rem]"><img src={aboutImage} alt="Portrait of Helena, founder of The Space Between" width={1200} height={1400} loading="lazy" className="h-full w-full object-cover" /></div></div>
      </div></section>

      <section className="py-20 md:py-28"><div className="container-prose grid gap-12 md:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-7">
          <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">I've spent much of my working life helping people find their feet, grow in confidence, navigate challenges and lead others.</p>
          <p>Over the past 15 years, I've worked as a people leader, coach, facilitator and programme manager. I've led national teams, supported hundreds of people through development programmes, worked alongside senior leaders and helped teams navigate change.</p>
          <p>What I've loved most hasn't been the job titles. It's been earning people's trust, asking the question that opens something up, helping someone have a difficult conversation or seeing a group find its way forward together.</p>
          <p>Sometimes a fresh perspective, an honest challenge or a plan can help. Other times, what matters most is being heard, finding space to pause or noticing something you hadn't seen before. I make room for both, with care.</p>
          <p>In my own in-between moments, you'll often find me exploring somewhere new, getting out into nature, dancing, practising acro or connecting with different people and communities. Travel has always been a big part of my life — opening me up to new perspectives, cultures and ways of being. I'm endlessly curious about people, what connects us and what makes us different. Those experiences aren't separate from my professional life — they remind me how much we bring of ourselves into everything we do.</p>
        </div>
        <aside className="md:col-span-5"><div className="rounded-[1.5rem] border border-border bg-card p-8">
          <p className="eyebrow">A little about my experience</p>
          <h2 className="mt-4 text-2xl">Care backed by experience.</h2>
          <ul className="mt-6 space-y-4">{experience.map(item => <li key={item} className="flex gap-3 text-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" /><span>{item}</span></li>)}</ul>
        </div>
        <figure className="mt-6 overflow-hidden rounded-[1.5rem]"><img src={natureImage} alt="Helena outdoors in the countryside, enjoying time in nature" className="aspect-[4/3] w-full object-cover" loading="lazy" /></figure></aside>
      </div></section>

      <section className="surface-clay py-20 md:py-28"><div className="container-prose grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4"><SpaceBetweenMark className="mb-6 h-24 w-24" /><p className="eyebrow">Behind the name</p><h2 className="mt-4 text-3xl md:text-4xl">Why The Space Between?</h2></div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-8">
          <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">The space between isn't empty. It's where possibility lives.</p>
          <p>Between a question and an answer. Between a challenge and a way forward. Between ourselves and another person. Between who we are and who we're becoming. We can be so focused on getting somewhere or solving something that we overlook what this space itself has to offer.</p>
          <p>As a mixed-race woman, I've often felt myself between two worlds — not entirely in one place or the other. Over time, I've come to see that in-between space differently. Rather than needing to fit neatly into a category, there's freedom to move, to wonder and to be myself.</p>
          <p>That idea lives in the name and in the logo: two forms with space between them, and a dot that sits within it. For me, the dot represents a person — including me — free to explore what might be found there. It can also represent anyone who comes to this space, finding their own possibilities.</p>
          <p>When we give that space attention, curiosity and compassion, something can shift. We might find it in silence, movement, play, touch, conversation or simply listening more deeply to ourselves and one another. Through coaching, consulting and wellbeing, I create space to explore what lies beneath the surface, connect with our own wisdom and discover new possibilities.</p>
          <p>Sometimes that means slowing down. Sometimes it means moving, laughing, asking a difficult question or looking at something differently. We don't have to force an answer: understanding and change can emerge at its own pace.</p>
          <p className="font-serif text-2xl text-foreground">You don't have to fit into a box to belong.</p>
        </div>
      </div></section>

      <section className="py-12 md:py-16"><div className="container-prose"><figure className="mx-auto max-w-2xl overflow-hidden rounded-[1.75rem]"><img src={tropicalImage} alt="Helena exploring lush tropical greenery" className="max-h-[650px] w-full object-cover" loading="lazy" /></figure></div></section>

      <section className="py-14 md:py-20"><div className="container-prose max-w-3xl"><p className="eyebrow">The impact of belonging</p><blockquote className="mt-5 border-l-2 border-terracotta pl-6"><p className="font-serif text-xl leading-relaxed text-foreground md:text-2xl">“Helena’s action in bringing others from minority backgrounds together has helped me to realise that I do belong here and can make a positive impact.”</p><footer className="mt-5 text-sm text-muted-foreground">— Anonymous member of a professional inclusion network</footer></blockquote></div></section>

      <section className="surface-sage py-20 md:py-28"><div className="container-prose grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4"><p className="eyebrow">How I work</p><h2 className="mt-4 text-3xl md:text-4xl">Come as you are. Discover what's possible.</h2></div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-8">
          <p>You don't need to arrive with all the answers, a clear goal or a particular way of being. There's room for your energy and stillness, your certainty and uncertainty, your curiosity and vulnerability — and everything in between.</p>
          <p>I draw on coaching, leadership experience, somatic awareness and facilitation, responding to the person and the moment. Sometimes that means laughter, movement or an honest question; sometimes it means slowing down, listening or simply allowing space to be. My coaching is present-focused rather than therapy or trauma treatment.</p>
          <p>Sometimes the result is a clearer decision, a better conversation or a new possibility. Sometimes it's feeling heard, cared for, grounded or more connected to yourself. The experience matters, and its meaning may unfold long after we meet.</p>
          <p className="font-serif text-2xl text-foreground">For the whole person, and everything in between.</p>
        </div>
      </div></section>

      <section className="py-20 md:py-28"><div className="container-prose">
        <p className="eyebrow">Ways to work together</p><h2 className="mt-4 text-3xl md:text-4xl">What would you like to make space for?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <WorkLink to="/individuals" eyebrow="Coaching" title="Clarity and growth." body="Space to reflect, understand yourself and take meaningful steps forward." />
          <WorkLink to="/organisations" eyebrow="Workplaces" title="The people side of business." body="Leadership support, consulting, facilitation and workplace wellbeing." />
          <WorkLink to="/experiences" eyebrow="Wellbeing" title="Rest and connection." body="Massage and private pamper gatherings." />
        </div>
      </div></section>

      <section className="pb-20 md:pb-24"><div className="container-prose flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-border p-10 md:flex-row md:items-center"><div className="max-w-xl"><h2 className="font-serif text-3xl md:text-4xl">Shall we have a conversation?</h2><p className="mt-3 text-muted-foreground">Tell me what you're looking for. We can explore what feels right together.</p></div><Link to="/contact" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Get in touch</Link></div></section>
    </>
  );
}

function WorkLink({ to, eyebrow, title, body }: { to: "/organisations" | "/individuals" | "/experiences"; eyebrow: string; title: string; body: string }) {
  return <Link to={to} className="group rounded-[1.5rem] border border-border bg-card p-8 transition-shadow hover:shadow-[0_20px_50px_-20px_rgba(60,30,15,0.25)]"><p className="eyebrow">{eyebrow}</p><h3 className="mt-4 font-serif text-2xl text-foreground">{title}</h3><p className="mt-4 text-muted-foreground">{body}</p><span className="mt-8 inline-flex text-sm text-foreground">Explore →</span></Link>;
}
