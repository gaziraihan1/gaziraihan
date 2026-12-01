const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Beyond the Code</h2>
      </div>

      <ul>
        {interests.map((interest, index) => (
          <li key={interest} className="group flex items-baseline py-2.5">
            <span className="font-display text-lg font-medium text-paper transition-all duration-200 group-hover:translate-x-1 group-hover:text-lime">
              <sup className="mr-2 font-mono text-[11px] font-normal text-lime">
                {String(index + 1).padStart(2, '0')}
              </sup>
              {interest}
            </span>
            <span
              aria-hidden="true"
              className="mx-3 min-w-8 flex-1 border-b-2 border-dotted border-line transition-colors duration-200 group-hover:border-lime"
            />
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-lime" />
          </li>
        ))}
      </ul>
    </section>
  );
}
