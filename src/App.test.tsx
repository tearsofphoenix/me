import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const mockStatus = {
  status: 'Online',
  runtime: 'Cloudflare Worker',
  location: 'SJC',
  timestamp: '2026-03-27T00:00:00.000Z',
};

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => mockStatus,
      })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the hero and worker status', async () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /bridging code .*physical reality/i }),
    ).toBeInTheDocument();

    await screen.findByText(/online/i);
    expect(
      screen.getByText(/rényi entropy fingerprints of mutant subcategories/i),
    ).toBeInTheDocument();
  });

  it('hides the archive toggle when there are not enough entries to expand', () => {
    render(<App />);

    expect(screen.queryByRole('button', { name: /load complete archive/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /show less/i })).not.toBeInTheDocument();
  });
});
