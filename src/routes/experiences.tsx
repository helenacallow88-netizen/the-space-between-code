import { createFileRoute, Link } from "@tanstack/react-router";
const image = "/head%20massage.JPG";
export const Route = createFileRoute("/experiences")({
  head: () => ({ meta: [
    { title: "Wellbeing — The Space Between" },
    { name: "description", content: "Indian Head Massage, head and hand massage, private pamper gatherings in Brighton & Hove." },
    { property: "og:title", content: "Wellbeing — The Space Between" },
  ] }),
  component: Wellbeing,
});
const services = [
  { title: "Indian Head Massage", meta: "45 minutes • £45", body: "A calming, seated massage focusing on the upper back, shoulders, neck, head and face. It can help ease everyday tension, encourage relaxation and leave you feeling refreshed and restored." },
  { title: "Head & Hand Massage", meta: "75 minutes • £60", body: "Enjoy the seated Indian Head Massage alongside a nurturing hand massage, giving you more time to unwind, release tension and feel cared for." },
  { title: "Private Pamper Gatherings", meta: "£45 per person • 4–6 guests", body: "A Little Space Together: a cosy, alcohol-free gathering at my West Hove home sanctuary. Each guest chooses a 30-minute Indian Head or Hand Massage, with a welcome smoothie, herbal teas and homemade treats." },
 ];
function Wellbeing() {
  return <><section className="surface-warm"><div className="container-prose grid gap-12 pb-20 pt-16 md:grid-cols-12 md:items-center md:pb-28 md:pt-24"><div className="md:col-span-7"><p className="eyebrow">Wellbeing</p><h1 className="mt-6 text-4xl md:text-6xl">Space to pause, <span className="italic text-terracotta">restore and reconnect.</span></h1><p className="mt-6 font-serif text-xl leading-relaxed md:text-2xl">Rest matters in its own right.</p><p className="mt-5 text-lg leading-relaxed text-muted-foreground">From Indian Head and Hand Massage to intimate pamper gatherings, I create thoughtful spaces for people to slow down, connect and feel cared for.</p><p className="mt-4 text-base font-medium">Based in West Hove • Home appointments and mobile treatments available</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Enquire or book</Link><Link to="/gift-vouchers" className="inline-flex rounded-full border border-foreground/25 px-6 py-3 text-sm text-foreground">Buy a gift voucher</Link></div></div><div className="md:col-span-5"><img src={image} alt="Helena giving an Indian Head Massage" className="brand-hero-photo aspect-[4/5] w-full object-cover" /></div></div></section>
    <section className="py-20 md:py-28"><div className="container-prose"><p className="eyebrow">What I offer</p><h2 className="mt-4 text-3xl md:text-4xl">A little space for yourself, or something to share.</h2><div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2"><figure className="overflow-hidden rounded-[1.75rem]"><img src="/upper%20back%20thumbs.JPG" alt="Seated Indian Head Massage with hands working across the shoulders and upper back in a warm, calming setting" className="aspect-[4/3] w-full object-cover object-center" loading="lazy" /></figure><figure className="overflow-hidden rounded-[1.75rem]"><img src="/hand%20massage.JPG" alt="Seated hand massage, with the client’s forearms supported by a pillow and massage oils in the background" className="aspect-[4/3] w-full object-cover object-center" loading="lazy" /></figure></div><div className="mt-10 grid gap-6 md:grid-cols-2">{services.map(s => <article key={s.title} className="rounded-[1.5rem] border border-border bg-card p-8"><p className="eyebrow">{s.meta}</p><h3 className="mt-4 text-2xl">{s.title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>{(s.title === "Indian Head Massage" || s.title === "Head & Hand Massage") && <Link to="/contact" className="mt-6 inline-flex text-sm font-medium text-terracotta underline underline-offset-4">Enquire or book →</Link>}{s.title === "Private Pamper Gatherings" && <a href="#pamper-gatherings" className="mt-6 inline-flex text-sm font-medium text-terracotta underline underline-offset-4">View gathering details &amp; enquire ↓</a>}</article>)}</div></div></section>
    <section id="pamper-gatherings" className="scroll-mt-24 surface-clay py-20 md:py-28"><div className="container-prose">
      <p className="eyebrow">Private pamper gatherings • West Hove</p>
      <h2 className="mt-4 text-3xl md:text-5xl">A Little Space <span className="italic text-terracotta">Together.</span></h2>
      <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed">Good company, a little indulgence and time to unwind — without having to organise a thing.</p>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">An intimate, alcohol-free gathering at my welcoming home sanctuary in West Hove. Each guest enjoys their choice of a 30-minute Indian Head Massage or Hand Massage, plus a welcome smoothie, herbal teas and homemade treats. A lovely way to celebrate, reconnect or simply make time for one another.</p>
      <figure className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[1.75rem]"><img src="/laughing%20on%20floor.JPG" alt="Friends laughing together during a pamper gathering" className="w-full object-cover" loading="lazy" /></figure><div className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-4"><img src="/smoothies.JPG" alt="Welcome smoothies" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" /><img src="/on%20floor%20meditation.JPG" alt="A shared moment of relaxation" className="aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" /></div>
      <div className="mt-10 rounded-[1.75rem] border border-border bg-card p-8 md:p-10">
        <p className="eyebrow">One gathering, your choice of group size</p>
        <h3 className="mt-4 text-3xl">£45 per person</h3>
        <p className="mt-2 text-muted-foreground">Minimum 4, maximum 6 guests (including the organiser). Minimum booking charge £180.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[{ count: 4, total: 180 }, { count: 5, total: 225 }, { count: 6, total: 270 }].map(option => <div key={option.count} className="rounded-xl border border-border p-5"><p className="text-sm text-muted-foreground">{option.count} guests</p><p className="mt-2 font-serif text-3xl text-terracotta">£{option.total}</p></div>)}
        </div>
        <ul className="mt-7 space-y-3 leading-relaxed text-muted-foreground">
          <li>✓ One 30-minute Indian Head or Hand Massage per guest, including the organiser</li>
          <li>✓ Welcome smoothie, herbal teas &amp; homemade treats</li>
          <li>✓ Cosy, private space to relax and connect</li>
        </ul>
        <h4 className="mt-8 font-serif text-2xl">Booking &amp; payment</h4>
        <p className="mt-3 leading-relaxed text-muted-foreground">Get in touch to agree your date and group size. A £45 booking payment then secures your gathering and pays for the organiser’s own massage. Other guests can pay their £45 individually through secure payment links, without the organiser needing to collect everyone’s money. The remaining balance is due 72 hours before the gathering.</p>
        <h4 className="mt-7 font-serif text-2xl">Cancellations</h4>
        <p className="mt-3 leading-relaxed text-muted-foreground">The organiser’s £45 booking payment is refundable if the gathering is cancelled at least seven days before the agreed date. For bookings made less than seven days ahead, a 24-hour cancellation window applies, provided the cancellation is made at least 72 hours before the gathering. Cancellation arrangements for other guests’ payments will be confirmed before payment.</p>
        <p className="mt-8 text-muted-foreground">Organising a gathering with friends, or treating someone special? You can arrange a date and pay individually, or give the whole gathering as a prepaid gift voucher.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/contact" className="inline-flex w-fit rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Enquire about your gathering</Link>
          <Link to="/gift-vouchers" hash="gathering-gifts" className="inline-flex w-fit rounded-full border border-foreground/25 px-6 py-3 text-sm text-foreground hover:bg-foreground/5">Give as a gift</Link>
        </div>
      </div>
      <div className="mt-8 rounded-[1.5rem] border border-border bg-card/70 p-7">
        <h3 className="font-serif text-2xl">Before your gathering</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">Once we've agreed a date, I'll send each guest a short, private pre-treatment form to choose their massage and share any relevant health, allergy or accessibility information.</p>
        <p className="mt-4 leading-relaxed text-muted-foreground"><strong className="text-foreground">A note about Rey:</strong> My friendly resident cat lives here too. Please make sure everyone in your group knows there is a cat in the home before booking, particularly if anyone has allergies. Cat allergens may remain even when he is in another room.</p>
        <p className="mt-4 text-sm text-muted-foreground">These gatherings are hosted at my West Hove home sanctuary. The full address is shared privately after booking. Dates are subject to availability; full booking and cancellation terms will be confirmed before payment.</p>
      </div>
    </div></section>

    <section className="py-20 md:py-24"><div className="container-prose"><p className="eyebrow">Kind words</p><h2 className="mt-4 text-3xl md:text-4xl">After the massage.</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{[
      "I feel wonderful, so much more relaxed",
      "Great stress reliever and very relaxing.  Helena is friendly and welcoming",
      "Wow, I went on a journey, one of the best massages I've ever had!"
    ].map((quote) => <blockquote key={quote} className="rounded-[1.5rem] border border-border bg-card p-7"><p className="font-serif text-xl leading-relaxed">“{quote}”</p><footer className="mt-6 text-sm text-muted-foreground">— Indian Head Massage client</footer></blockquote>)}</div></div></section>
    <section className="surface-clay py-20 md:py-24"><div className="container-prose"><p className="eyebrow">Pamper gathering feedback</p><h2 className="mt-4 text-3xl md:text-4xl">A moment to relax, together.</h2><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Reflections from guests at a recent gathering.</p><div className="mt-9 grid gap-6 md:grid-cols-2"><blockquote className="rounded-[1.5rem] border border-border bg-card p-8"><p className="font-serif text-xl leading-relaxed">“I had a great time. I enjoyed spending the evening with my mum friends and us all getting a moment to relax, I think we all needed that! I don't think I would change anything. I would definitely recommend to other friends!”</p><footer className="mt-6 text-sm text-muted-foreground">— Pamper gathering guest</footer></blockquote><blockquote className="rounded-[1.5rem] border border-border bg-card p-8"><p className="font-serif text-xl leading-relaxed">“it was such a lovely relaxing evening! It was a great combo with the welcome smoothie, herbal teas etc. my favourite part would definitely be the treatment, the section on my shoulders especially!”</p><footer className="mt-6 text-sm text-muted-foreground">— Pamper gathering guest</footer></blockquote></div></div></section>
    <section className="py-20"><div className="container-prose max-w-3xl"><p className="eyebrow">Location</p><h2 className="mt-4 text-3xl md:text-4xl">Wellbeing can take different forms.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Individual Indian Head and Hand Massage treatments are available by appointment at my West Hove home sanctuary or at your home, subject to location and suitability. Pamper gatherings can also be hosted at your home. My private address is shared only after booking.</p><p className="mt-4 text-lg text-muted-foreground">Looking for wellbeing at work? <Link to="/organisations" className="underline underline-offset-4">Explore workplace wellbeing and connection.</Link></p></div></section>
    <section className="surface-ink py-20"><div className="container-prose max-w-3xl"><h2 className="text-4xl text-cream">Make space for wellbeing.</h2><p className="mt-5 text-lg text-cream/80">Looking for a treatment or a private pamper gathering? Let's explore what would work.</p><Link to="/contact" className="mt-8 inline-flex rounded-full bg-cream px-6 py-3 text-sm text-ink">Get in touch</Link></div></section>
  </>;
}
