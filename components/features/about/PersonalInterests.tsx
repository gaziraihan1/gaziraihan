const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Beyond the Code</h2>
      </div>

      <ul className="border-b border-line">
        {interests.map((interest, index) => (
          <li
            key={interest}
            className="group flex items-center gap-3 border-t border-line py-2.5 transition-colors duration-200 hover:bg-lime/5"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-line font-mono text-[11px] text-lime transition-colors duration-200 group-hover:border-lime">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="h-px w-0 shrink-0 bg-lime transition-all duration-200 group-hover:w-4" />
            <span className="font-display text-base font-medium text-paper transition-colors group-hover:text-lime">
              {interest}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
