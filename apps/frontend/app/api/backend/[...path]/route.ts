import { NextRequest } from 'next/server';

const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } },
) {
  const path = params.path?.join('/') ?? '';
  const targetUrl = `${apiBase}/${path}${request.nextUrl.search}`;

  const response = await fetch(targetUrl, {
    cache: 'no-store',
    headers: {
      accept: request.headers.get('accept') || 'application/json',
    },
  });

  const body = await response.text();

  return new Response(body, {
    status: response.status,
    headers: {
      'content-type': response.headers.get('content-type') || 'application/json',
    },
  });
}
