// Ready-made kinds of page. Each function returns steps to put in a map's  steps  list:
//
//   steps: [
//     ...Atlas.steps.journey({ id: 'salt-march', title: 'The Salt March', stops: [...] }),
//     { id: 'after', title: '…' },
//   ]
//
// Give every step an id (a stop's  id ), as for steps written by hand: links between maps and the
// address bar use them. A missing id is made from the title, so changing that title would change it.
(() => {
  const A = window.Atlas;
  const slug = (t) => String(t || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 5).join('-');
  const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));
  const STEP_KEYS = ['id', 'title', 'caption', 'notes', 'year', 'media', 'duration', 'view', 'when', 'meanwhile'];

  A.steps = {
    // A journey: a pin at the start, then one step per stop with an arrow from the stop before.
    //   journey({ id, title, caption, view, color: 'saffron', token: '🚶',
    //             stops: [{ at: 'Sabarmati Ashram', label: 'Sabarmati', title, caption, year, media, id }, ...] })
    // The first stop is the journey's own first step (its title and caption come from the journey).
    journey(o) {
      const stops = o.stops || [];
      const marker = (st) => ({ at: st.at, label: st.label, side: st.side || 'right', icon: st.icon, media: st.markerMedia });
      return stops.map((st, i) => {
        const step = pick(st, STEP_KEYS);
        if (i === 0) {
          Object.assign(step, pick(o, ['title', 'caption', 'notes', 'year', 'media', 'view']), { clear: true });
          step.id = o.id || st.id || slug(o.title);
          if (st.caption && !o.caption) step.caption = st.caption;
        } else {
          step.id = st.id || slug(st.title || st.label || `stop ${i + 1}`);
          step.title = st.title || st.label;
          step.arrows = [{ from: stops[i - 1].at, via: st.via, to: st.at, color: st.color || o.color || 'red',
            token: st.token ?? o.token, curve: st.curve ?? o.curve ?? 0.15, label: st.arrowLabel, width: o.width }];
        }
        step.markers = [marker(st)];
        return step;
      });
    },

    // Zoom in from the whole world to one place, in a few steps.
    //   zoomIn({ id, at: 'Hampi', titles: ['Our planet', 'South Asia', 'Hampi'], captions: [...], zooms: [6, 25] })
    zoomIn(o) {
      const zooms = o.zooms || [6, 25];
      const views = ['world', ...zooms.map((z) => ({ center: o.at, zoom: z }))];
      const titles = o.titles || [];
      const captions = o.captions || [];
      const ids = o.ids || [];
      return views.map((view, i) => ({
        id: ids[i] || (i === 0 ? o.id || slug(titles[0] || 'the world') : slug(titles[i] || `zoom ${i}`)),
        title: titles[i] || (i === 0 ? 'Our planet' : String(o.at)),
        caption: captions[i],
        view,
        ...(i === views.length - 1 ? { markers: [{ at: o.at, label: o.label, icon: o.icon, side: o.side || 'right', media: o.media }] } : {}),
        ...(i === 0 ? { clear: true } : {}),
      }));
    },

    // The same place then and now: the first step on an old border year, the second on today's map.
    //   thenAndNow({ id: 'bengal', view: {...}, then: { year: 1880, title, caption, history: { colors: {...} } },
    //                now: { title, caption, states: { 'West Bengal': 'green' } } })
    thenAndNow(o) {
      const thenStep = { clear: true, view: o.view, ...o.then, id: (o.then && o.then.id) || `${o.id}-then` };
      if (thenStep.history && thenStep.year != null && thenStep.history.year == null) thenStep.history = { ...thenStep.history, year: thenStep.year };
      const nowStep = { history: null, year: 'Today', ...o.now, id: (o.now && o.now.id) || `${o.id}-now` };
      return [thenStep, nowStep];
    },

    // Find it: one page for each place. The children click where they think it is (each guess gets its own
    // colour; click a guess again to take it back), then → shows the place, a line from every guess and how
    // far away it was. No scores.
    //   find({ id, view, places: [{ at: 'Hampi', id, title, caption, media, reveal: 'The capital of Vijayanagara.' }, ...] })
    // title defaults to 'Where is Hampi?'. media (a picture as a clue) must not give the name away.
    find(o) {
      return (o.places || []).map((st, i) => {
        const name = st.label || (typeof st.at === 'string' ? st.at : 'it');
        const step = { ...pick(st, STEP_KEYS) };
        step.id = st.id || (i === 0 && o.id) || slug(`find ${name}`);
        step.title = st.title || `Where is ${name}?`;
        if (i === 0) { step.clear = true; if (o.view && !step.view) step.view = o.view; }
        step.find = { at: st.at, label: st.label, icon: st.icon, reveal: st.reveal, media: st.markerMedia };
        return step;
      });
    },

    // A quiz page: pins with icons whose names stay hidden ('?') until each is clicked. Press 0 to hide them again.
    //   quiz({ id, title, caption, view, markers: [{ at: 'Hampi', icon: 'rock.fire', label: 'granite' }, ...] })
    quiz(o) {
      return [{ ...pick(o, STEP_KEYS), clear: true, quiz: true, markers: o.markers || [], key: o.key }];
    },
  };
})();
