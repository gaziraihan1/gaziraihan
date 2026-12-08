import { iconForName } from '@/lib/list-icons';

const interests = ['Gaming', 'Reading', 'Photography', 'Travel', 'Open Source'];

export function PersonalInterests() {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Beyond the Code</h2>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest) => {
          const Icon = iconForName(interest);
          return (
            <li
              key={interest}
              className="group flex min-w-0 items-center gap-3 rounded-lg border border-line bg-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime md:p-5"
            >
              <Icon
                aria-hidden="true"
                className="h-6 w-6 shrink-0 text-lime"
              />
              <p className="min-w-0 font-display text-base font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-lg">
                {interest}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
