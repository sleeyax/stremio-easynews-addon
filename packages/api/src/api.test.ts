import { afterEach, describe, expect, it, vi } from 'vitest';
import { EasynewsAPI } from './api.js';

describe('search', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['Thor: Ragnarok', 'Thor Ragnarok'],
    ['Star Trek: Discovery S01E01', 'Star Trek Discovery S01E01'],
    ['What About Bob?', 'What About Bob'],
    ['Fahrenheit 9/11', 'Fahrenheit 9 11'],
    ['Thor – Ragnarok', 'Thor Ragnarok'],
    // characters that Easynews handles fine are left alone
    ["Ocean's Eleven", "Ocean's Eleven"],
    ['Mr. & Mrs. Smith', 'Mr. & Mrs. Smith'],
    ['Spider-Man', 'Spider-Man'],
    ['Amélie', 'Amélie'],
    // nothing would be left to search for
    ['?', '?'],
  ])("searches for '%s' as '%s'", async (query, expected) => {
    const fetchMock = vi.fn(async (_url: URL) => Response.json({ data: [] }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new EasynewsAPI({ username: 'user', password: 'pass' });
    await api.search({ query });

    const url = fetchMock.mock.calls[0]![0];
    expect(url.searchParams.get('gps')).toBe(expected);
  });
});
