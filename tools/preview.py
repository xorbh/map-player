#!/usr/bin/env python3
"""Screenshot a step of a map, the way the projector shows it, without opening a browser by hand.

    npm run preview -- rocks-and-gems/rocks-people-build-with
    npm run preview -- coffee --live                       the live maps, not the local test server's
    python3 tools/preview.py rocks-and-gems/rocks-people-build-with [--size 1600x900] [--out shot.png]
    python3 tools/preview.py rocks-and-gems --all          every step of the map, one picture each
    python3 tools/preview.py coffee                        the map's first step

It opens the site on this computer, which must be running (npm run dev-site), so the maps come
from the local test database (put a map there with npm run maps-d1 -- push --local); with --live
they come from the live server.

It opens http://127.0.0.1:8790/<map>/<step> in a headless Chromium, waits about 5 seconds for the arrows,
markers and pictures to settle, saves a PNG (in a temporary folder unless --out says where; with
--all, --out is a folder) and prints its path, then lists the page's console errors and warnings
(the red messages the player shows, such as a misspelt name) and pictures that failed to load.

Needs Python Playwright and its Chromium, once:
    pip install playwright && playwright install chromium
"""
import argparse
import os
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit('Needs Playwright: pip install playwright && playwright install chromium')

ROOT = Path(__file__).resolve().parent.parent
SITE = 'http://127.0.0.1:8790'
SETTLE = 5.0  # seconds for animations; headless Chrome's --virtual-time-budget was unreliable here


def parse_args():
    p = argparse.ArgumentParser(description='Screenshot a step of a map.')
    p.add_argument('target', help='map-id or map-id/step-id (a step number also works)')
    p.add_argument('--size', default='1600x900', help='window size, WIDTHxHEIGHT (default 1600x900)')
    p.add_argument('--out', help='PNG to write (with --all: a folder)')
    p.add_argument('--all', action='store_true', help='screenshot every step of the map')
    p.add_argument('--live', action='store_true', help='the maps from the live server (default: the local test database)')
    p.add_argument('--site', default=SITE, help=f'the site to open (default {SITE}, npm run dev-site)')
    p.add_argument('--wait', type=float, default=SETTLE, help=f'seconds to wait on each step (default {SETTLE:g})')
    a = p.parse_args()
    try:
        w, h = (int(v) for v in a.size.lower().split('x'))
    except ValueError:
        p.error('--size is WIDTHxHEIGHT, for example 1600x900')
    a.width, a.height = w, h
    return a


def main():
    a = parse_args()
    map_id, _, step = a.target.partition('/')
    url = a.site.rstrip('/') + '/'
    try:
        urllib.request.urlopen(url, timeout=3)
    except urllib.error.HTTPError:
        pass  # it answered (the live site turns away scripts like this one, but the browser below is let in)
    except Exception:
        sys.exit(f'The site is not running at {url}: start it with  npm run dev-site  (and keep it running).')
    problems = []  # (step, text) in the order they happened
    where = {'step': step or '(first)'}

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={'width': a.width, 'height': a.height})
        page.on('console', lambda m: m.type in ('error', 'warning') and problems.append((where['step'], f'console {m.type}: {m.text}')))
        page.on('pageerror', lambda e: problems.append((where['step'], f'page error: {e}')))
        page.on('requestfailed', lambda r: problems.append((where['step'], f'failed to load: {r.url.replace(url, "")}')))

        query = '?server=live' if a.live else ''
        page.goto(f'{url}{map_id}/{step}{query}' if step else f'{url}{map_id}{query}')
        steps = page.evaluate(
            'async (id) => { if (Atlas.loadMaps) await Atlas.loadMaps(); const s = Atlas.scenarios.find((s) => s.id === id); return s ? s.steps.map((st, i) => st.id || String(i + 1)) : null; }',
            map_id)
        if steps is None:
            ids = page.evaluate('Atlas.scenarios.map((s) => s.id)')
            error = page.evaluate('Atlas.mapsError || null')
            browser.close()
            if error:
                sys.exit(error)
            sys.exit(f'No map "{map_id}". Maps: {", ".join(ids)}')

        if a.all:
            out_dir = Path(a.out) if a.out else Path(tempfile.mkdtemp(prefix=f'map-preview-{map_id}-'))
            out_dir.mkdir(parents=True, exist_ok=True)
            shots = [(s, out_dir / f'{n:02d}-{s}.png') for n, s in enumerate(steps, 1)]
        else:
            if a.out:
                out = Path(a.out)
            else:
                out = Path(tempfile.gettempdir()) / 'map-preview' / f'{map_id}--{step or steps[0]}.png'
            out.parent.mkdir(parents=True, exist_ok=True)
            shots = [(step or steps[0], out)]

        for n, (s, out) in enumerate(shots):
            where['step'] = s
            if a.all and n > 0:
                page.evaluate('(h) => { location.hash = h; }', f'{map_id}/{s}')
            settle(page, a.wait)
            page.screenshot(path=str(out))
            print(out)
        browser.close()

    if problems:
        print(f'\n{len(problems)} problem{"s" if len(problems) > 1 else ""} in the page:')
        for s, text in problems:
            print(f'  [{s}] {text}' if a.all else f'  {text}')
    else:
        print('No console errors or warnings.')


def settle(page, seconds):
    """Wait for the drawing-in to finish, then (up to 5 s more) for every picture to load."""
    time.sleep(seconds)
    end = time.time() + 5
    while time.time() < end:
        if page.evaluate('[...document.images].filter((i) => i.offsetParent && i.src).every((i) => i.complete)'):
            break
        time.sleep(0.25)


if __name__ == '__main__':
    main()
