import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '../data/seoConfig';
import { AppLink } from '../lib/router';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#7E7970]/70 dark:text-[#6E6B76]"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="text-[#141311] dark:text-[#F8DCA6]"
                >
                  {item.name}
                </span>
              ) : (
                <AppLink
                  to={item.path}
                  className="transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  {item.name}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
