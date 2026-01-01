import type { Sponsorship } from '../../types/sponsorship';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/date';
import { formatMoney } from '../../utils/money';

interface Props {
  item: Sponsorship;
  onClick?: (id: string) => void;
}

export const SponsorshipSummary = ({ item, onClick }: Props) => {
  return (
    <button
      onClick={() => onClick?.(item.id)}
      className="flex w-full items-center justify-between rounded-xl border border-ink-100 bg-white px-4 py-3 text-left shadow-card transition hover:-translate-y-[1px]"
    >
      <div className="flex flex-col gap-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
          {item.platform}
        </p>
        <p className="text-base font-semibold text-ink-900">{item.brandName}</p>
        <p className="text-sm text-ink-500">{item.deliverable}</p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-600">
          <span>{formatDate(item.deadlineISO)}</span>
          <Badge status={item.status} />
        </div>
      </div>
      <div className="text-right text-sm font-semibold text-ink-900">
        {formatMoney(item.price, item.currency)}
      </div>
    </button>
  );
};
