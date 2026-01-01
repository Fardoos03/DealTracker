import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, type Resolver } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, TextArea } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { useToast } from '../components/ui/Toast';
import { useSponsorshipStore } from '../store/sponsorshipStore';
import { formatDate, formatDateTime } from '../utils/date';
import { formatMoney } from '../utils/money';
import { statusOptions } from '../utils/constants';

const editSchema = z.object({
  deliverable: z.string().min(1, 'Deliverable is required'),
  deadlineISO: z.string().min(1, 'Deadline is required'),
  price: z.coerce.number().min(1, 'Enter a price'),
  status: z.enum(['AGREED', 'POSTED', 'PAID']),
  notes: z.string().optional(),
});

type EditValues = z.infer<typeof editSchema>;

export const SponsorshipDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sponsorships, loading, initialize, updateStatus, remove, update } =
    useSponsorshipStore();
  const { push } = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editing, setEditing] = useState(false);

  const sponsorship = useMemo(
    () => sponsorships.find((item) => item.id === id),
    [sponsorships, id],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditValues>({
    resolver: zodResolver(editSchema) as Resolver<EditValues>,
  });

  useEffect(() => {
    void initialize();
  }, [initialize]);

  useEffect(() => {
    if (sponsorship) {
      reset({
        deliverable: sponsorship.deliverable,
        deadlineISO: sponsorship.deadlineISO.slice(0, 16),
        price: sponsorship.price,
        status: sponsorship.status,
        notes: sponsorship.notes ?? '',
      });
    }
  }, [sponsorship, reset]);

  if (!sponsorship && loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!sponsorship) {
    return (
      <div className="space-y-3">
        <p className="text-lg font-semibold text-ink-900">Sponsorship not found</p>
        <Button variant="ghost" onClick={() => navigate('/sponsorships')}>
          Back to list
        </Button>
      </div>
    );
  }

  const onMarkPosted = async () => {
    await updateStatus(sponsorship.id, 'POSTED');
    push({ title: 'Marked as posted' });
  };

  const onMarkPaid = async () => {
    await updateStatus(sponsorship.id, 'PAID');
    push({ title: 'Marked as paid' });
  };

  const onSave = async (values: EditValues) => {
    await update(sponsorship.id, {
      deliverable: values.deliverable,
      deadlineISO: new Date(values.deadlineISO).toISOString(),
      price: Number(values.price),
      status: values.status,
      notes: values.notes,
    });
    push({ title: 'Sponsorship updated' });
    setEditing(false);
  };

  const onDelete = async () => {
    await remove(sponsorship.id);
    push({ title: 'Deleted sponsorship', tone: 'info' });
    navigate('/sponsorships');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Sponsorship
          </p>
          <h1 className="text-2xl font-semibold text-ink-900">{sponsorship.brandName}</h1>
          <p className="text-sm text-ink-600">{sponsorship.platform}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {sponsorship.status === 'AGREED' && (
            <Button size="sm" variant="soft" onClick={onMarkPosted}>
              Mark as Posted
            </Button>
          )}
          {sponsorship.status !== 'PAID' && (
            <Button size="sm" variant="secondary" onClick={onMarkPaid}>
              Mark as Paid
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => setConfirmDelete(true)}>
            Delete
          </Button>
        </div>
      </div>

      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
              Deliverable
            </p>
            <p className="text-lg font-semibold text-ink-900">{sponsorship.deliverable}</p>
            <p className="text-sm text-ink-600">Due {formatDate(sponsorship.deadlineISO, true)}</p>
          </div>
          <div className="flex items-center justify-end gap-3">
            <Badge status={sponsorship.status} />
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide text-ink-500">Value</p>
              <p className="text-xl font-bold text-ink-900">
                {formatMoney(sponsorship.price, sponsorship.currency)}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Notes" subtitle="Key reminders">
          {sponsorship.notes ? (
            <p className="text-sm text-ink-700">{sponsorship.notes}</p>
          ) : (
            <p className="text-sm text-ink-500">No notes yet.</p>
          )}
        </Card>
        <Card title="Timeline" subtitle="Created & updated">
          <div className="space-y-2 text-sm text-ink-700">
            <p>
              Deadline: <span className="font-semibold">{formatDateTime(sponsorship.deadlineISO)}</span>
            </p>
            <p>
              Created: <span className="font-semibold">{formatDateTime(sponsorship.createdAtISO)}</span>
            </p>
            <p>
              Updated:{' '}
              <span className="font-semibold">{formatDateTime(sponsorship.updatedAtISO)}</span>
            </p>
          </div>
        </Card>
      </div>

      <Modal
        open={editing}
        title="Edit sponsorship"
        description="Opdater leverancer, deadline eller status."
        onClose={() => setEditing(false)}
        actions={
          <Button variant="primary" size="sm" loading={isSubmitting} onClick={handleSubmit(onSave)}>
            Save changes
          </Button>
        }
      >
        <form className="grid gap-3">
          <Input
            label="Deliverable"
            {...register('deliverable')}
            error={errors.deliverable?.message}
          />
          <Input
            label="Deadline"
            type="datetime-local"
            {...register('deadlineISO')}
            error={errors.deadlineISO?.message}
          />
          <Input label="Price" type="number" min={0} {...register('price')} error={errors.price?.message} />
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink-800">
            Status
            <select
              className="h-12 rounded-lg border border-ink-100 bg-white px-3 text-ink-900 outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
              {...register('status')}
            >
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </label>
          <TextArea label="Notes" {...register('notes')} />
        </form>
      </Modal>

      <Modal
        open={confirmDelete}
        title="Delete sponsorship"
        description="Dette kan ikke fortrydes."
        onClose={() => setConfirmDelete(false)}
        actions={
          <Button variant="danger" size="sm" onClick={onDelete}>
            Delete
          </Button>
        }
      >
        <p className="text-sm text-ink-700">
          Alle data for dette sponsorat fjernes. Sørg for at have gemt eventuelle noter først.
        </p>
      </Modal>
    </div>
  );
};
