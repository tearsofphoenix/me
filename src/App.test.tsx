import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
  });

  it('expands the archive when requested', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /load complete archive/i }));

    expect(
      screen.getByText(/lattice quantum chromodynamics simulation/i),
    ).toBeInTheDocument();
  });
});
