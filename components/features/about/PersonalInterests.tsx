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
            className="group flex items-baseline gap-4 border-t border-line py-2.5 transition-[padding] duration-200 hover:pl-1.5"
          >
            <span className="font-mono text-sm text-lime">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-base font-medium text-paper transition-colors group-hover:text-lime">
              {interest}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
