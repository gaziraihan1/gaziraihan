const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section>
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="text-3xl font-bold tracking-tight text-paper">Beyond the Code</h2>
      </div>

      <ul className="border-b border-line">
        {interests.map((interest, index) => (
          <li
            key={interest}
            className="flex items-baseline gap-4 border-t border-line py-4"
          >
            <span className="font-mono text-sm text-fog">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-lg text-paper">{interest}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
