export type HealthResponse = {
  status: string;
  message: string;
  timestamp: string;
};

export type DemoInfo = {
  group: { id: number; name: string } | null;
  company: { id: number; name: string; countryCode: string; currencyCode: string } | null;
  user: { id: number; email: string; fullName: string; status: string } | null;
  employee: {
    id: number;
    employeeCode: string;
    fullName: string;
    email: string;
    employmentType: string;
  } | null;
};

export type PayrollLine = {
  employeeId: number;
  employeeName: string;
  grossPay: number;
  netPay: number;
  epfEmployee: number;
  epfEmployer: number;
  socsoEmployee: number;
  eisEmployee: number;
};

export type DemoPayrollResponse = {
  runId: number;
  lines: PayrollLine[];
};

const serverBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const clientBaseUrl = '/api/backend';

function getBaseUrl() {
  return typeof window === 'undefined' ? serverBaseUrl : clientBaseUrl;
}

async function apiGet<T>(path: string): Promise<T> {
  const baseUrl = getBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export function getBackendHealth() {
  return apiGet<HealthResponse>('/');
}

export function getDemoInfo() {
  return apiGet<DemoInfo>('/demo/info');
}

export function runDemoPayroll() {
  return apiGet<DemoPayrollResponse>('/demo/payroll');
}
