import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Sponsorship } from '../types/sponsorship';
import { useSponsorshipStore } from '../store/sponsorshipStore';
import { Chip } from '../components/ui/Chip';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { SponsorshipList } from '../components/sponsorship/SponsorshipList';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { isDueThisWeek } from '../utils/date';
import { filterOptions } from '../utils/constants';

type Filter = 'all' | 'due' | 'unpaid' | 'posted';

const applyFilter = (items: Sponsorship[], filter: Filter) => {
  switch (filter) {
    case 'due':
      return items.filter((item) => isDueThisWeek(item.deadlineISO));
    case 'unpaid':
      return items.filter((item) => item.status !== 'PAID');
    case 'posted':
      return items.filter((item) => item.status === 'POSTED');
    default:
      return items;
  }
};

export const SponsorshipsPage = () => {
  const { sponsorships, loading, initialize, updateStatus, remove } = useSponsorshipStore();
  const navigate = useNavigate();
  const { push } = useToast();

  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const filtered = useMemo(() => {
    const prepared = applyFilter(sponsorships, filter);
    return prepared
      .filter((item) => item.brandName.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => new Date(a.deadlineISO).getTime() - new Date(b.deadlineISO).getTime());
  }, [sponsorships, filter, query]);

  const handleMarkPosted = async (id: string) => {
    await updateStatus(id, 'POSTED');
    push({ title: 'Marked as posted', tone: 'success' });
  };

  const handleMarkPaid = async (id: string) => {
    await updateStatus(id, 'PAID');
    push({ title: 'Marked as paid', tone: 'success' });
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await remove(deleteId);
    push({ title: 'Sponsorship deleted', tone: 'info' });
    setDeleteId(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Overview</p>
          <h1 className="text-2xl font-semibold text-ink-900">Sponsorships</h1>
          <p className="text-sm text-ink-600">Filtrer, søg og opdater status med få klik.</p>
        </div>
        <Button onClick={() => navigate('/sponsorships/new')}>+ New sponsorship</Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((option) => (
          <Chip key={option.id} active={filter === option.id} onClick={() => setFilter(option.id as Filter)}>
            {option.label}
          </Chip>
        ))}
        <div className="flex-1 min-w-[200px] sm:min-w-[260px]">
          <Input
            placeholder="Search by brand"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No sponsorships found"
          description="Ingen matcher dine filtre. Nulstil filtrering eller opret et nyt sponsorat."
          actionLabel="Reset filters"
          onAction={() => {
            setFilter('all');
            setQuery('');
          }}
        />
      ) : (
        <SponsorshipList
          items={filtered}
          onView={(id) => navigate(`/sponsorships/${id}`)}
          onMarkPaid={handleMarkPaid}
          onMarkPosted={handleMarkPosted}
          onDelete={(id) => setDeleteId(id)}
        />
      )}

      <Modal
        open={Boolean(deleteId)}
        title="Delete sponsorship?"
        description="Dette fjerner sponsoratet permanent fra listen."
        onClose={() => setDeleteId(null)}
        actions={
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Delete
          </Button>
        }
      >
        <p className="text-sm text-ink-700">
          Bekræft sletningen. Du kan altid oprette et nyt sponsorat senere.
        </p>
      </Modal>
    </div>
  );
};
