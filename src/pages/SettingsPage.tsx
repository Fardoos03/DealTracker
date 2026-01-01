import { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const SETTINGS_KEY = 'dt_settings';

interface SettingsState {
  emailAlerts: boolean;
  weeklyDigest: boolean;
}

const readSettings = (): SettingsState => {
  if (typeof window === 'undefined') return { emailAlerts: true, weeklyDigest: true };
  const raw = localStorage.getItem(SETTINGS_KEY);
  return raw ? (JSON.parse(raw) as SettingsState) : { emailAlerts: true, weeklyDigest: true };
};

export const SettingsPage = () => {
  const [settings, setSettings] = useState<SettingsState>(readSettings);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const toggle = (key: keyof SettingsState) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Preferences</p>
        <h1 className="text-2xl font-semibold text-ink-900">Settings</h1>
        <p className="text-sm text-ink-600">Mocked notification toggles for now.</p>
      </div>
      <Card title="Notifications" subtitle="Stay in the loop">
        <div className="space-y-4">
          <label className="flex items-center justify-between rounded-xl border border-ink-100 bg-ink-50/40 px-4 py-3">
            <div>
              <p className="font-semibold text-ink-900">Email alerts</p>
              <p className="text-sm text-ink-500">Deadlines + unpaid reminders.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailAlerts}
              onChange={() => toggle('emailAlerts')}
              className="h-5 w-5 accent-brand-600"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-ink-100 bg-ink-50/40 px-4 py-3">
            <div>
              <p className="font-semibold text-ink-900">Weekly digest</p>
              <p className="text-sm text-ink-500">Status + revenue summary, hver mandag.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.weeklyDigest}
              onChange={() => toggle('weeklyDigest')}
              className="h-5 w-5 accent-brand-600"
            />
          </label>

          <Button variant="ghost" size="sm" onClick={() => setSettings(readSettings())}>
            Reset to defaults
          </Button>
        </div>
      </Card>
    </div>
  );
};
