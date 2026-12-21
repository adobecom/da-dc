/**
 * @jest-environment jsdom
 */
/* eslint-env jest */
import checkLinks from '../../nala/libs/link-checker.js';

function response(status) {
  return {
    status: () => status,
    dispose: jest.fn().mockResolvedValue(),
  };
}

function pageWithLinks(html) {
  document.body.innerHTML = html;
  return { locator: () => ({ evaluateAll: async (callback) => callback([...document.querySelectorAll('a[href]')]) }) };
}

describe('Nala link checker', () => {
  it('checks each HTTP destination once and ignores non-navigation links and fragments', async () => {
    const page = pageWithLinks(`
      <a href="https://example.com/checker-dedup#first">First</a>
      <a href="https://example.com/checker-dedup#second">Second</a>
      <a href="#local">Local action</a>
      <a href="mailto:test@example.com">Email</a>
      <a href="tel:123">Phone</a>
      <a href="javascript:void(0)">Action</a>
      <a href="">Empty</a>
    `);
    const request = {
      head: jest.fn().mockResolvedValue(response(200)),
      get: jest.fn(),
    };
    const results = await checkLinks(page, request);
    await checkLinks(page, request);
    expect(results).toHaveLength(1);
    expect(request.head).toHaveBeenCalledTimes(1);
    expect(request.get).not.toHaveBeenCalled();
  });

  it('confirms HEAD 404 responses with GET and reports access blocks without calling them broken', async () => {
    const page = pageWithLinks(`
      <a href="https://example.com/checker-broken">Missing</a>
      <a href="https://example.com/checker-head-only">GET supported</a>
      <a href="https://example.com/checker-blocked">Access blocked</a>
    `);
    const request = {
      head: jest.fn(async (url) => {
        if (url.endsWith('broken')) return response(404);
        if (url.endsWith('head-only')) return response(405);
        return response(403);
      }),
      get: jest.fn(async (url) => response(url.endsWith('broken') ? 404 : 200)),
    };
    const results = await checkLinks(page, request);
    expect(results.filter((result) => result.status === 404)).toEqual([
      { url: 'https://example.com/checker-broken', status: 404 },
    ]);
    expect(results.find((result) => result.url.endsWith('head-only')).status).toBe(200);
    expect(results.find((result) => result.url.endsWith('blocked')).status).toBe(403);
    expect(request.get).toHaveBeenCalledTimes(2);
  });

  it('falls back after a failed HEAD request and records unresolved network errors', async () => {
    const page = pageWithLinks(`
      <a href="https://example.com/checker-recovered">Recovered</a>
      <a href="https://example.com/checker-unavailable">Unavailable</a>
    `);
    const request = {
      head: jest.fn().mockRejectedValue(new Error('HEAD failed')),
      get: jest.fn(async (url) => {
        if (url.endsWith('unavailable')) throw new Error('Network unavailable\nRequest details');
        return response(200);
      }),
    };
    const results = await checkLinks(page, request);
    expect(results).toEqual([
      { url: 'https://example.com/checker-recovered', status: 200 },
      { url: 'https://example.com/checker-unavailable', error: 'Network unavailable' },
    ]);
  });
});
