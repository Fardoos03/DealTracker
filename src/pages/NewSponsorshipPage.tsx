import { useEffect } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input, TextArea } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card } from '../components/ui/Card';
import { platformOptions, statusOptions } from '../utils/constants';
import { useSponsorshipStore } from '../store/sponsorshipStore';
import { useToast } from '../components/ui/Toast';

const schema = z.object({
  brandName: z.string().min(1, 'Brand name is required'),
  platform: z.enum(['Instagram', 'TikTok', 'YouTube', 'Blog', 'Other']),
  deliverable: z.string().min(1, 'Deliverable is required'),
  deadlineISO: z.string().min(1, 'Deadline is required'),
  price: z.coerce.number().min(1, 'Enter a price'),
  currency: z.enum(['USD', 'DKK']),
  status: z.enum(['AGREED', 'POSTED', 'PAID']),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export const NewSponsorshipPage = () => {
  const navigate = useNavigate();
  const { add, initialize } = useSponsorshipStore();
  const { push } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: {
      brandName: '',
      platform: 'Instagram',
      deliverable: '',
      deadlineISO: new Date().toISOString().slice(0, 16),
      price: 500,
      currency: 'USD',
      status: 'AGREED',
      notes: '',
    },
  });

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const onSubmit = async (values: FormValues) => {
    await add({
      ...values,
      price: Number(values.price),
      deadlineISO: new Date(values.deadlineISO).toISOString(),
    });
    reset();
    push({ title: 'Sponsorship created', description: 'Added to your dashboard.' });
    navigate('/dashboard');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Quick add
          </p>
          <h1 className="text-2xl font-semibold text-ink-900">New sponsorship</h1>
          <p className="text-sm text-ink-600">
            6 felter. 1 primær CTA. Du er live på under et minut.
          </p>
        </div>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </div>

      <Card>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Brand name"
            placeholder="Lumen, Northpeak..."
            {...register('brandName')}
            error={errors.brandName?.message}
          />
          <Select label="Platform" {...register('platform')} error={errors.platform?.message}>
            {platformOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          <Input
            label="Deliverable"
            placeholder="1 Reel + 3 Stories"
            {...register('deliverable')}
            error={errors.deliverable?.message}
          />
          <Input
            label="Deadline"
            type="datetime-local"
            {...register('deadlineISO')}
            error={errors.deadlineISO?.message}
          />
          <div className="flex gap-3">
            <Input
              label="Price"
              type="number"
              min={0}
              step={50}
              className="w-full"
              {...register('price')}
              error={errors.price?.message}
            />
            <Select label="Currency" className="w-32" {...register('currency')}>
              <option value="USD">USD</option>
              <option value="DKK">DKK</option>
            </Select>
          </div>
          <Select label="Status" {...register('status')}>
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </Select>
          <div className="md:col-span-2">
            <TextArea
              label="Notes (optional)"
              placeholder="Add constraints, key messaging, hashtags..."
              {...register('notes')}
              error={errors.notes?.message}
            />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" loading={isSubmitting}>
              Save sponsorship
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
