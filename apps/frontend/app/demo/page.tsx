import DemoClient from './demo-client';
import { AuthGate } from '@/components/AuthGate';

export default function DemoPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Demo Dashboard</h1>
        <p className="text-slate-600">
          Seeded data and a one-click payroll run for the demo company.
        </p>
      </div>
      <AuthGate>
        <DemoClient />
      </AuthGate>
    </div>
  );
}
