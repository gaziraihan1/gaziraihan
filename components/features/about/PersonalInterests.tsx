const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Beyond the Code</h2>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest, index) => (
          <li
            key={interest}
            className="group min-w-0 border-l-2 border-lime/40 py-3 pl-4 transition-colors duration-200 hover:border-lime md:pl-5"
          >
            <div className="transition-transform duration-200 group-hover:translate-x-1">
              <p className="font-mono text-[11px] tracking-widest text-fog uppercase">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                {interest}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
