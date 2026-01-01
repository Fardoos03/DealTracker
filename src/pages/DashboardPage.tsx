import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { SponsorshipSummary } from '../components/sponsorship/SponsorshipSummary';
import { useSponsorshipStore } from '../store/sponsorshipStore';
import { buildMetrics } from '../utils/metrics';
import { formatMoney } from '../utils/money';

export const DashboardPage = () => {
  const { sponsorships, loading, initialize } = useSponsorshipStore();
  const navigate = useNavigate();

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const metrics = buildMetrics(sponsorships);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-brand-50 to-ink-50 p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Next deadlines
          </p>
          <h1 className="text-2xl font-semibold text-ink-900">Keep every deal on track</h1>
          <p className="text-sm text-ink-600">
            Se de vigtigste sponsorater først: forfald i dag, denne uge og ubetalte.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/sponsorships/new')}>
          + New sponsorship
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Due today" subtitle="Deadlines i dag">
          {loading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-3xl font-bold text-ink-900">{metrics.dueToday.length}</p>
          )}
        </Card>
        <Card title="Due this week" subtitle="Næste 7 dage">
          {loading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-3xl font-bold text-ink-900">{metrics.dueThisWeek.length}</p>
          )}
        </Card>
        <Card title="Unpaid" subtitle="Status ≠ Paid">
          {loading ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <p className="text-3xl font-bold text-ink-900">{metrics.unpaid.length}</p>
          )}
        </Card>
        <Card title="Monthly earnings" subtitle="PAID this month">
          {loading ? (
            <Skeleton className="h-8 w-32" />
          ) : (
            <p className="text-3xl font-bold text-ink-900">
              {formatMoney(metrics.monthlyEarnings, 'USD')}
            </p>
          )}
        </Card>
      </div>

      <Card
        title="Upcoming sponsorships"
        subtitle="Sorter efter deadline"
        action={
          <Button variant="ghost" size="sm" onClick={() => navigate('/sponsorships')}>
            View all
          </Button>
        }
      >
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : metrics.upcoming.length === 0 ? (
          <EmptyState
            title="No sponsorships yet"
            description="Tilføj dit første sponsorat og se deadlines, betalinger og status her."
            actionLabel="Create sponsorship"
            onAction={() => navigate('/sponsorships/new')}
          />
        ) : (
          <div className="space-y-2">
            {metrics.upcoming.map((item) => (
              <SponsorshipSummary
                key={item.id}
                item={item}
                onClick={() => navigate(`/sponsorships/${item.id}`)}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
