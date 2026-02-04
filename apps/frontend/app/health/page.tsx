import Link from 'next/link';
import { getBackendHealth } from '@/lib/api';

export default async function HealthPage() {
  const health = await getBackendHealth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Backend Health</h1>
        <p className="text-slate-600">
          This page calls the backend root endpoint and shows its response.
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <pre className="whitespace-pre-wrap text-sm text-slate-800">
          {JSON.stringify(health, null, 2)}
        </pre>
      </div>

      <Link
        href="/demo"
        className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Go to Demo Payroll
      </Link>
    </div>
  );
}
