const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Beyond the Code</h2>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest, index) => (
          <li
            key={interest}
            className="group min-w-0 overflow-hidden rounded-lg border border-line bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-lime"
          >
            <span aria-hidden="true" className="block h-[3px] bg-lime" />
            <div className="p-4 md:p-5">
              <p className="font-display text-2xl leading-none font-bold text-fog/40 md:text-3xl">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-2 font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                {interest}
              </p>
              <p className="mt-1.5 font-mono text-[11px] tracking-widest text-fog uppercase">
                {String(index + 1).padStart(2, '0')} — Beyond the Code
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
