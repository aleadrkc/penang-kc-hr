'use client';

import { useEffect, useState, useTransition } from 'react';
import { DemoInfo, DemoPayrollResponse, getDemoInfo, runDemoPayroll } from '@/lib/api';
import { Card } from '@/components/Card';
import { KeyValueList } from '@/components/KeyValueList';

export default function DemoClient() {
  const [info, setInfo] = useState<DemoInfo | null>(null);
  const [result, setResult] = useState<DemoPayrollResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let active = true;
    getDemoInfo()
      .then((data) => {
        if (active) {
          setInfo(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to load demo info');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleRun = () => {
    setError(null);
    startTransition(async () => {
      try {
        const response = await runDemoPayroll();
        setResult(response);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to run payroll');
      }
    });
  };

  const items = [
    { label: 'Group', value: info?.group?.name ?? 'Not found' },
    { label: 'Company', value: info?.company?.name ?? 'Not found' },
    { label: 'Admin User', value: info?.user?.email ?? 'Not found' },
    { label: 'Employee', value: info?.employee?.fullName ?? 'Not found' },
  ];

  return (
    <div className="space-y-6">
      <Card title="Demo Seed Data">
        {info ? (
          <KeyValueList items={items} />
        ) : (
          <p className="text-sm text-slate-600">Loading demo data...</p>
        )}
      </Card>

      <Card title="Demo Payroll Run">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleRun}
            disabled={isPending}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {isPending ? 'Running...' : 'Run Demo Payroll'}
          </button>
          {error ? <span className="text-sm text-red-600">{error}</span> : null}
          {result ? (
            <span className="text-sm text-slate-600">
              Run ID: {result.runId}
            </span>
          ) : null}
        </div>

        {result?.lines.length ? (
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-2 pr-4">Employee</th>
                  <th className="py-2 pr-4">Gross</th>
                  <th className="py-2 pr-4">EPF (Emp)</th>
                  <th className="py-2 pr-4">SOCSO</th>
                  <th className="py-2 pr-4">EIS</th>
                  <th className="py-2 pr-4">Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {result.lines.map((line) => (
                  <tr key={line.employeeId}>
                    <td className="py-2 pr-4 font-medium text-slate-900">
                      {line.employeeName}
                    </td>
                    <td className="py-2 pr-4">{line.grossPay.toFixed(2)}</td>
                    <td className="py-2 pr-4">{line.epfEmployee.toFixed(2)}</td>
                    <td className="py-2 pr-4">{line.socsoEmployee.toFixed(2)}</td>
                    <td className="py-2 pr-4">{line.eisEmployee.toFixed(2)}</td>
                    <td className="py-2 pr-4 font-semibold">
                      {line.netPay.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
