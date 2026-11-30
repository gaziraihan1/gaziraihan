import Image from 'next/image';
import type { UsesHardware } from '@/types/uses';

interface HardwareSectionProps {
  hardware: UsesHardware[];
}

export function HardwareSection({ hardware }: HardwareSectionProps) {
  if (hardware.length === 0) return null;

  return (
    <section className="border-t border-line pt-10">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">02</span>
        <h2 className="h-section font-display font-bold text-paper">Hardware</h2>
      </div>

      <ul className="border-b border-line">
        {hardware.map((item) => (
          <li
            key={item.id}
            className="group grid gap-4 border-t border-line py-6 md:grid-cols-[11rem_1fr_auto] md:items-center md:gap-10"
          >
            <p className="font-mono text-sm text-lime">{item.category}</p>
            <div>
              <h3 className="text-lg font-semibold text-paper transition-colors group-hover:text-lime">{item.name}</h3>
              {item.description && (
                <p className="mt-1 max-w-[60ch] leading-relaxed text-fog">{item.description}</p>
              )}
            </div>
            {item.imageUrl && (
              <div className="relative hidden aspect-video w-40 overflow-hidden border border-line bg-[#0c0d0c] md:block">
                <Image
                  src={item.imageUrl}
                  alt=""
                  fill
                  loading="lazy"
                  className="object-contain"
                  sizes="10rem"
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
