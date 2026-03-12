import type { ApiResponse } from '../types/product';

export const API_BASE = 'https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net';

export async function fetchProducts(): Promise<ApiResponse> {
  // Always relative — proxied via Vite (dev) or hosting platform (prod)
  const response = await fetch('/api/v1/products');
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

export function getImageUrl(imageName: string): string {
  return `${API_BASE}/storage/${imageName}`;
}
