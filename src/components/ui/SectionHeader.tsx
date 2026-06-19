import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  eyebrow, title, titleHighlight, subtitle, centered = true, className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-12 md:mb-16', centered && 'text-center', className)}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-gold-500" />
          <span className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase font-body">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gold-500" />
        </div>
      )}
      <h2 className={cn('section-title text-cream mb-4', centered && 'mx-auto')}>
        {title}{' '}
        {titleHighlight && <span className="gold-text">{titleHighlight}</span>}
      </h2>
      {subtitle && (
        <p className={cn(
          'text-cream/60 text-lg leading-relaxed',
          centered && 'max-w-2xl mx-auto'
        )}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
