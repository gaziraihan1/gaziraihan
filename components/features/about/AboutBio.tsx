const principles = [
  {
    title: "Code I'm proud of",
    text: "I write code that's easy to read and easy to change. When something breaks, I fix the cause, not the symptom.",
  },
  {
    title: 'Details I notice',
    text: "I spend time on the small stuff — spacing, loading states, focus states. They're the details people feel even when they don't see them.",
  },
  {
    title: 'Problems I dig into',
    text: "Give me a messy problem and I'll keep pulling at it until it makes sense. I like untangling old code as much as building something new.",
  },
];

export function AboutBio() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">01</span>
        <h2 className="h-section font-display font-bold text-paper">How I work</h2>
      </div>

      <blockquote className="mt-10 border-l-2 border-lime pl-6 md:pl-8">
        <p className="max-w-[60ch] text-xl leading-relaxed text-paper md:text-2xl">
          &quot;My rule is simple: if it&apos;s slow or confusing, it&apos;s not
          done yet. I&apos;d rather ship something small and solid than
          something big and fragile.&quot;
        </p>
      </blockquote>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {principles.map((principle) => (
          <div key={principle.title} className="border-t border-line pt-6">
            <h3 className="mb-2 text-lg font-semibold text-paper">{principle.title}</h3>
            <p className="leading-relaxed text-fog">{principle.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
