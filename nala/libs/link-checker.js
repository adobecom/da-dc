const checkedLinks = new Map();

async function checkLink(request, url) {
  let response;
  try {
    try {
      response = await request.head(url, { timeout: 10000 });
    } catch {
      response = null;
    }
    if (!response || [404, 405, 501].includes(response.status())) {
      await response?.dispose();
      response = null;
      response = await request.get(url, { timeout: 10000 });
    }
    return { url, status: response.status() };
  } catch (error) {
    return { url, error: error.message.split('\n')[0] };
  } finally {
    await response?.dispose();
  }
}

export default async function checkLinks(page, request) {
  const urls = await page.locator('a[href]').evaluateAll((anchors) => [...new Set(
    anchors.map((anchor) => {
      const href = anchor.getAttribute('href')?.trim();
      if (!href || href.startsWith('#')) return null;
      const url = new URL(anchor.href);
      if (!['http:', 'https:'].includes(url.protocol)) return null;
      url.hash = '';
      return url.href;
    }).filter(Boolean),
  )]);
  const results = new Array(urls.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, urls.length) }, async () => {
    while (next < urls.length) {
      const index = next;
      next += 1;
      const url = urls[index];
      if (!checkedLinks.has(url)) checkedLinks.set(url, checkLink(request, url));
      results[index] = await checkedLinks.get(url);
    }
  }));
  return results;
}
