import type { Sponsorship } from '../../types/sponsorship';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils/date';
import { formatMoney } from '../../utils/money';
import { buildTimelineCopy } from '../../utils/metrics';

interface Props {
  items: Sponsorship[];
  onView: (id: string) => void;
  onMarkPosted: (id: string) => void;
  onMarkPaid: (id: string) => void;
  onDelete: (id: string) => void;
}

const MobileCard = ({
  item,
  onView,
  onMarkPaid,
  onMarkPosted,
  onDelete,
}: {
  item: Sponsorship;
  onView: (id: string) => void;
  onMarkPosted: (id: string) => void;
  onMarkPaid: (id: string) => void;
  onDelete: (id: string) => void;
}) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-ink-100 bg-white p-4 shadow-card sm:hidden">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink-500">{item.platform}</p>
          <h3 className="text-lg font-semibold text-ink-900">{item.brandName}</h3>
          <p className="text-sm text-ink-500">{item.deliverable}</p>
        </div>
        <Badge status={item.status} />
      </div>
      <div className="flex items-center justify-between text-sm font-semibold text-ink-700">
        <span>{formatMoney(item.price, item.currency)}</span>
        <span className="text-ink-500">{formatDate(item.deadlineISO)}</span>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-ink-500">
        <span>{buildTimelineCopy(item.deadlineISO)}</span>
        <button className="font-semibold text-brand-600" onClick={() => onView(item.id)}>
          View
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {item.status === 'AGREED' && (
          <Button size="sm" variant="soft" onClick={() => onMarkPosted(item.id)}>
            Mark as Posted
          </Button>
        )}
        {item.status !== 'PAID' && (
          <Button size="sm" variant="secondary" onClick={() => onMarkPaid(item.id)}>
            Mark as Paid
          </Button>
        )}
        <button
          onClick={() => onDelete(item.id)}
          className="text-sm font-semibold text-red-600 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export const SponsorshipList = ({
  items,
  onView,
  onMarkPaid,
  onMarkPosted,
  onDelete,
}: Props) => {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border border-ink-100 bg-white shadow-card sm:block">
        <table className="min-w-full divide-y divide-ink-100">
          <thead className="bg-ink-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Brand
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Platform
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Deliverable
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Deadline
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Price
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-ink-500">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-ink-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-ink-50/40">
                <td className="px-4 py-4 text-sm font-semibold text-ink-900">{item.brandName}</td>
                <td className="px-4 py-4 text-sm text-ink-700">{item.platform}</td>
                <td className="px-4 py-4 text-sm text-ink-700">{item.deliverable}</td>
                <td className="px-4 py-4 text-sm text-ink-700">{formatDate(item.deadlineISO)}</td>
                <td className="px-4 py-4 text-sm font-semibold text-ink-900">
                  {formatMoney(item.price, item.currency)}
                </td>
                <td className="px-4 py-4">
                  <Badge status={item.status} />
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="ghost" onClick={() => onView(item.id)}>
                      View / Edit
                    </Button>
                    {item.status === 'AGREED' && (
                      <Button size="sm" variant="soft" onClick={() => onMarkPosted(item.id)}>
                        Mark posted
                      </Button>
                    )}
                    {item.status !== 'PAID' && (
                      <Button size="sm" variant="secondary" onClick={() => onMarkPaid(item.id)}>
                        Mark paid
                      </Button>
                    )}
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-sm font-semibold text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 sm:hidden">
        {items.map((item) => (
          <MobileCard
            key={item.id}
            item={item}
            onView={onView}
            onMarkPaid={onMarkPaid}
            onMarkPosted={onMarkPosted}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
};
