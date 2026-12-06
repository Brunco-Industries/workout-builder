/* engine.js — the fixed procedures for Stephen's workout builder (BUS 860).
   Pure functions only: no DOM, no storage, no network. Loaded by index.html and tests.html.
   Sources: knowledge/workout-rules.md §3 (blocks), §4 (equipment, nearest-valid), §8 (fill); CLAUDE.md v1.3.
   Every number in TIMING is a team assumption to verify by timing real sessions. */
(function (root) {
  'use strict';

  const APP_VERSION = '1.1.43'; // 1.1.43: comments only; row 37 (the shorter session and the easy movement in steps, 1.1.41 and 1.1.42) confirmed by Stephen on 2026-12-06 ("1 - confirm"), so every rule in rules-confirmed-2026-12-05.md is confirmed again; the cardio finisher stays inside the selected time at his word ("2 - keep it inside the selected time"). 1.1.42: the easy movement a reduction leaves is timed in steps of at most 5 minutes, split as evenly as possible, never one long timer (the team's N-09 suggestion, part 2; Stephen, 2026-12-06: "build both parts"; the team's details [PROPOSED] row 37b). 1.1.41: when the check-in's reduction frees more minutes than the 3-minute cap, the card offers "Build the N-minute workout instead", the selected time less the freed minutes rounded down to 5, never below 15 (the team's N-09 suggestion, part 1; Stephen, 2026-12-06: "build both parts"); the shorter session is built with the rounds as built, not reduced again, the check-in named on the card and in the record; the team's details [PROPOSED] row 37. 1.1.40: comments only; row 36 (the pain report's details) confirmed by Stephen on 2026-12-06 ("good as it stands now"), so every rule in rules-confirmed-2026-12-05.md is confirmed again. 1.1.39: a shortened entry carries the minutes he did (Stephen, 2026-12-06, "yes" to the question put to him): the Shortened tap asks for them before the entry is recorded, the offline card has a field for them, and the correction and the import refuse a blank on a shortened entry dated from that day on; his earlier shortened entry, logged before the rule, stays as it is. 1.1.38: the 15-minute floor of 1.1.34 applies to a swapped entry too, since it counts like a done one (Stephen, 2026-12-06, "yes" to the question put to him that night). 1.1.37: a pain report on a set or station step, beside Easy, Right and Too hard, never required: the step shows the standing advice and the choices he already has (skip the exercise, stop and log), the session record keeps it in feel, the log note names the exercise, and "last time" says "pain reported" when the exercise comes up again; the workout is not changed on its own (the team's second review, N-03; Stephen, 2026-12-06; team details [PROPOSED] row 36); 1.1.36: the type-change offer is tried before it is shown, so no button on the fit card leads to a second refusal: it builds the changed type, or the changed type as a mix, or offers the nearest time at which that builds; a build with endurance rows added says so on its header and in the log note (the team's second review, N-11; Stephen, 2026-12-06: "confirm recommendations"); 1.1.35: the exercise pictures survive an update: their own cache, named by the picture set (sw.js PICS, photos.js EXERCISE_PHOTO_SET, index.html PIC_CACHE), pictures of an earlier version moved into it before that cache is deleted (the team's second review, N-10; Stephen, 2026-12-06: "confirm recommendation"); 1.1.34: a done entry with minutes has at least 15 (Stephen's rule of 2026-12-06 on the team's second review, N-08: "a workout needs to be a min of 15 minutes to be able as counted as done"); the screen, the correction and the import refuse fewer, as shortened or skipped; 1.1.33: row 35 confirmed by Stephen (2026-12-06, the same evening: "1 - confirm"), with the build-stage reading of the option to extend, as built ("2 - Option to extend during build stage"); the comments say so, no procedure changed; 1.1.32: the cardio finisher (decision 17; Stephen's minutes of 2026-12-06: "10 mins with the option to extend"): an optional last segment of the main block, 10 minutes or 5 more at a tap, taken from the main block, following the Cardio type meanings for the session's type; off unless he taps it; not under the Cardio focus; the team's details are row 35, confirmed the same evening; 1.1.31: the core block comes after the main block and before the cool-down, and the cool-down is stretching only, always last; the core keeps the minutes it had as the minimum inside the cool-down and the cool-down the rest, so no figure changed (Stephen's instruction of 2026-12-06: "move the core movements to before the cool down and stretching section in the workouts. Stretching and cool down always last"); 1.1.30: row 34 confirmed, the comments say so; the library gap the Lower body measurement showed stays on Stephen's decision (2026-12-06, "Confirm row 34, leave the library gap"); 1.1.29: a Lower body pair takes a squat or lunge with a hinge, as §8 says; a jump counts with the squat and the lunge and an isolation row pairs with either (team proposals, row 34, confirmed later that day); two rows of one side pair only when nothing else is left, and the first line says so (Stephen's decision, 2026-12-06, "Confirm both, go with your recommendations"); 1.1.28: a swap may cross load classes except barbell; the pairs go back into load order after it (the team's second review of 1.1.12, item 10, relayed by Stephen; confirmed with the recommendation, 2026-12-05); 1.1.27: a Total body pair takes an upper with a lower, as §8 says; two rows of one region pair only when nothing else is left, and the first line says so (Stephen's report, 2026-12-06); 1.1.26: a bodyweight row's step never speaks of a weight and has no load field; the effort wording follows the row, not the equipment (Stephen's report, 2026-12-06); 1.1.25: the fit card offers the focuses and types that build as asked at the same time (the team's second review of 1.1.12, item 9, relayed by Stephen, 2026-12-05); 1.1.24: a reduced workout can be built unreduced at his tap (the team's second review of 1.1.12, item 8b, relayed by Stephen, 2026-12-05); 1.1.23: every adaptation line names the rule it applies (the team's second review of 1.1.12, item 8a, relayed by Stephen, 2026-12-05); 1.1.22: no repeated movement pattern in the main block while the pool offers another (the team's second review of 1.1.12, item 6, relayed by Stephen, 2026-12-05); 1.1.21: Build another asks first; 1.1.20: a rest day offered can be logged, like the pain stop (both from the team's second review of 1.1.12, relayed by Stephen, 2026-12-05); before that, the hostile-review fixes (Stephen's verdict of 2026-12-05 on governance/hostile-review-stephen-1.0.0-2026-11.md): 1.1.0 screen tests and the shipped library copy (H-05); 1.1.1 logging after a reload keeps what he entered (H-07); 1.1.2 a set counts once, by its step (H-06); 1.1.3 the statuses constrain the minutes and the exercise rows (H-12); 1.1.4 the import keeps the screen's rules, names identical lines, drops orphaned detail rows and exports formula-safe cells (H-11); 1.1.5 the goal is optional and the strip says when it is met (H-14); 1.1.6 the pictures are stored only after he says so (H-13); 1.1.7 swap shows only where another row fits (H-09); 1.1.8 the check-in counts core for every focus and names soreness it leaves alone (H-03); 1.1.9 the standing safety line is back and the check-in asks about pain or injury (H-02); 1.1.10 no more than 3 min of set-up and change-over: a selection that does not fill is refused with the nearest shorter session offered (H-01); 1.1.11 a type change or a mixed block is offered, never applied unasked (H-08); 1.1.12 the pictures re-checked against the descriptions, eight withdrawn, two descriptions name the chair the row allows (H-10); 1.1.13 the rules confirmed by Stephen, the comments say so (H-15 closed); 1.1.14 the eight withdrawn pictures replaced by the ones he regenerated (H-10); 1.1.15 pain stops the build whatever else is answered (Stephen's report, 2026-12-05); 1.1.16 the safety line opens the workout card and sits in the pinned log bar; 1.1.17 a stop for pain can be logged as a skipped entry, so the record shows it; 1.1.18 a workout in progress is never dropped by Build or Build another without his dismiss; 1.1.19 the record of his confirmation of the rules ships in this repository
  const SPEC_VERSION = '1.6';

  /* ---------- allowed values (workout-rules.md §1) ---------- */
  const TIMES = []; for (let t = 15; t <= 120; t += 5) TIMES.push(t);
  const EQUIPMENT = [
    { key: 'full-gym', code: 'FG', label: 'Full gym' },
    { key: 'basic-gym', code: 'BG', label: 'Basic gym' },
    { key: 'dumbbells-only', code: 'DB', label: 'Dumbbells only' },
    { key: 'kettlebell-only', code: 'KB', label: 'Kettlebell only' },
    { key: 'bodyweight-only', code: 'BW', label: 'Bodyweight only' }
  ];
  // Machine ticks for Full gym and Basic gym. Full gym starts with all of them, benchmarked against a large commercial club's published list (workout-rules.md §4).
  const MACHINES = ['treadmill', 'bike', 'rower', 'elliptical', 'stairclimber', 'sled'];
  const MACHINE_LABELS = { treadmill: 'Treadmill', bike: 'Bike', rower: 'Rower', elliptical: 'Elliptical', stairclimber: 'Stair climber', sled: 'Sled' };
  const DEFAULT_MACHINES = { 'full-gym': MACHINES.slice(), 'basic-gym': [] };
  const FOCUS = [
    { key: 'upper', label: 'Upper body', short: 'upper-body' },
    { key: 'lower', label: 'Lower body', short: 'lower-body' },
    { key: 'total', label: 'Total body', short: 'total-body' },
    { key: 'cardio', label: 'Cardio', short: 'cardio' },
    { key: 'core', label: 'Core only', short: 'core' }
  ];
  const TYPES = [
    { key: 'strength', label: 'Strength' },
    { key: 'power', label: 'Power' },
    { key: 'endurance', label: 'Endurance' }
  ];
  const STATUSES = ['done', 'shortened', 'swapped', 'skipped'];
  const COUNTS_TOWARD_GOAL = { done: true, shortened: true, swapped: true };
  const LOG_FIELDS = ['date', 'week_start', 'time_selected_min', 'equipment', 'focus', 'type', 'status', 'actual_min', 'note'];
  const MAX_ACTUAL_MIN = 300; // the screen's cap on actual minutes; the import keeps it too (1.1.4, review H-11)
  const MIN_DONE_MIN = 15; // Stephen's rule of 2026-12-06 ("a workout needs to be a min of 15 minutes to be able as counted as done"; the team's second review, N-08): a done entry with minutes has at least 15; fewer are logged as shortened or skipped (1.1.34); a swapped entry follows the same floor, since it counts like a done one (his "yes" of the same night, 1.1.38)
  const SHORTENED_MINUTES_FROM = '2026-12-06'; // Stephen's rule of 2026-12-06 ("yes" to "must a shortened entry carry its minutes?"): a shortened entry dated from that day on carries actual_min; a shortened entry dated earlier, logged before the rule, is accepted without them (1.1.39)
  const TIME_ZONE = null; // decision 9 (2026-11-12): dates are the phone's local calendar day; 'America/Edmonton' was fixed here from 2026-10-04 to 2026-11-12
  const ROTATION_EPOCH = '2026-01-01';

  /* ---------- TIMING: every figure here is an ASSUMPTION (workout-rules.md §8) ---------- */
  const TIMING = {
    strength: { roundMinutes: 4, restSeconds: 90, maxRoundsPerPair: 5, // 4-min rounds, 90 s rests at every length: decision 2 (2026-11-12); before, 3 min / 60 s under a 60-min main block
      reps: '8–12', hold: '20–30 s', effort: 'a weight you could lift 1–2 more times', effortBodyweight: 'the hardest variation you can do for 8–12 clean reps' }, // 8–12: Stephen, 2026-11-12 (workout-rules.md §5)
    power: { roundMinutes: 3, restSeconds: 60, longRoundMinutes: 4, longRestSeconds: 90, longMainFrom: 60, maxRoundsPerPair: 5,
      reps: '3–5 fast', jumps: '3–5 jumps', hold: '20–30 s', effort: 'light to moderate; move fast, and stop the set when speed drops', effortBodyweight: 'move fast, and stop the set when speed drops' },
    endurance: { stationSeconds: 45, changeSeconds: 15, roundRestSeconds: 60, minStations: 3, maxStations: 8, minRounds: 2, maxRounds: 4, // at most 4 rounds per circuit: decision 4 (2026-11-12); 12 before
      reps: '12–20', effort: 'a weight you could lift 5+ more times; steady pace, strict form', effortBodyweight: 'steady pace, strict form' },
    cardio: { strengthHardMin: 2, strengthEasyMin: 1, powerOnSec: 20, powerOffSec: 100,
      effort: { endurance: 'a pace where you can speak in short sentences', strength: 'high resistance or a steep grade; hard but controlled', power: 'all-out on the work, fully easy on the recovery' } },
    coolDownCore: { stationSeconds: 45, changeSeconds: 15 },
    warmUp: { firstItemMinutesWhenFiveOrMore: 2 },
    carry: { distance: 'about 40 m' } // a team figure (library review, 2026-11-12): carries and the sled are counted by distance
  };

  /* Warm-up and stretch choices by focus. Names must exist in the library; a struck row is skipped. */
  const WARMUP_PREF = {
    upper: ['Arm circles', 'Inchworm', "World's greatest stretch", 'Leg swings', 'Bodyweight squat'],
    lower: ['Leg swings', 'Bodyweight squat', "World's greatest stretch", 'Inchworm', 'Arm circles'],
    total: ["World's greatest stretch", 'Leg swings', 'Inchworm', 'Bodyweight squat', 'Arm circles'],
    cardio: ['Leg swings', 'Bodyweight squat', 'Arm circles', "World's greatest stretch", 'Inchworm'],
    core: ['Inchworm', "World's greatest stretch", 'Arm circles', 'Leg swings', 'Bodyweight squat']
  };
  const STRETCH_PREF = {
    upper: ['Doorway chest stretch', 'Lat stretch (hands on wall or chair)', "Child's pose", 'Hip flexor stretch', 'Hamstring stretch'],
    lower: ['Hamstring stretch', 'Hip flexor stretch', 'Figure-4 glute stretch', 'Quad stretch', "Child's pose"],
    total: ['Hamstring stretch', 'Doorway chest stretch', 'Hip flexor stretch', 'Lat stretch (hands on wall or chair)', 'Figure-4 glute stretch'],
    cardio: ['Hamstring stretch', 'Quad stretch', 'Hip flexor stretch', 'Figure-4 glute stretch', "Child's pose"],
    core: ["Child's pose", 'Hip flexor stretch', 'Lat stretch (hands on wall or chair)', 'Hamstring stretch', 'Doorway chest stretch']
  };
  const MARCH = 'Brisk walk or march in place';
  const EASY_CARDIO = 'Easy cardio (any machine ticked)';
  const RAMP_UP = 'Light ramp-up sets of first exercise';
  /* The standing safety line (1.1.9, review H-02): on every workout and every step, and in the text. Removed at 0.8.2 on Stephen's instruction; restored at his verdict of 2026-12-05 on the review. */
  const SAFETY_LINE = 'Not medical advice: the exercises are team-written and not professionally reviewed. Stop if you feel sharp pain, and see a professional.';

  /* ---------- lookups ---------- */
  const byKey = (list, key) => list.find(x => x.key === key) || null;
  const equipCode = key => (byKey(EQUIPMENT, key) || {}).code;
  const equipLabel = key => (byKey(EQUIPMENT, key) || {}).label || key;
  const focusLabel = key => (byKey(FOCUS, key) || {}).label || key;
  const focusShort = key => (byKey(FOCUS, key) || {}).short || key;
  const typeLabel = key => (byKey(TYPES, key) || {}).label || key;

  /* ---------- CSV ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], field = '', inQuotes = false;
    text = String(text).replace(/\r\n?/g, '\n');
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQuotes) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false; }
        else field += c;
      } else if (c === '"') inQuotes = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else field += c;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows.filter(r => !(r.length === 1 && r[0] === ''));
  }
  /* A cell that starts with =, +, - or @ gets a leading apostrophe on export (1.1.4, review H-11), so a spreadsheet never reads a note as a formula;
     parseLog and parseSessions take it off again, so a round trip through the file is exact. */
  const FORMULA_START = /^[=+\-@\t\r]/;
  function csvField(v) {
    let s = v === null || v === undefined ? '' : String(v);
    if (FORMULA_START.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  const unprefix = s => (typeof s === 'string' && s.length > 1 && s[0] === "'" && FORMULA_START.test(s.slice(1))) ? s.slice(1) : s;

  /* ---------- the library ---------- */
  function parseLibrary(csvText) {
    const rows = parseCSV(csvText);
    if (!rows.length) throw new Error('The exercise library is empty.');
    const header = rows[0];
    ['exercise', 'focus', 'types', 'needs', 'allowed_equipment', 'notes', 'pattern', 'load_class', 'dose', 'cooldown', 'cue', 'photo', 'how_to'].forEach(h => {
      if (header.indexOf(h) < 0) throw new Error('exercise-library.csv is missing the column "' + h + '".');
    });
    const col = name => header.indexOf(name);
    const LOAD_CLASSES = ['barbell', 'weights', 'bodyweight'], DOSES = ['reps', 'time', 'distance'];
    return rows.slice(1).map((r, i) => {
      const name = r[col('exercise')];
      const pattern = r[col('pattern')];
      const loadClass = r[col('load_class')], dose = r[col('dose')], cooldown = r[col('cooldown')];
      // The library's own columns say how a row is counted and where it may appear (source-note.md, version 2); a row outside the lists is refused, never guessed.
      if (!LOAD_CLASSES.includes(loadClass)) throw new Error('exercise-library.csv row ' + (i + 2) + ' ("' + name + '") has load_class "' + loadClass + '", not barbell, weights or bodyweight.');
      if (!DOSES.includes(dose)) throw new Error('exercise-library.csv row ' + (i + 2) + ' ("' + name + '") has dose "' + dose + '", not reps, time or distance.');
      if (cooldown !== 'yes' && cooldown !== 'no') throw new Error('exercise-library.csv row ' + (i + 2) + ' ("' + name + '") has cooldown "' + cooldown + '", not yes or no.');
      const photo = r[col('photo')] || ''; // the row's picture number (0.8.0): three digits, or blank for a row with no picture
      if (photo !== '' && !/^\d{3}$/.test(photo)) throw new Error('exercise-library.csv row ' + (i + 2) + ' ("' + name + '") has photo "' + photo + '", not three digits or blank.');
      return {
        index: i,
        name,
        focus: r[col('focus')].split(';').filter(Boolean),
        types: r[col('types')].split(';').filter(s => s && s !== '-'),
        needs: r[col('needs')] === 'none' ? [] : r[col('needs')].split(';').filter(Boolean).map(g => g.split('|')),
        allowed: r[col('allowed_equipment')].split(';').filter(Boolean),
        notes: r[col('notes')] || '',
        pattern,
        loadClass,
        dose,
        timed: dose === 'time',
        distance: dose === 'distance',
        cooldownOk: cooldown === 'yes',
        cue: r[col('cue')] || '',
        photo,
        howTo: r[col('how_to')] || '', // how the move is performed, in Stephen's accepted words (2026-11-29); blank for a struck row; shown, never a prescription
        // one-sided moves get "per side" / "switch sides"; lunges, step-ups and bird dogs alternate within the set
        perSide: /one-arm|single-leg|suitcase|split squat|side plank|get-up|woodchop|pallof|copenhagen/i.test(name)
      };
    });
  }
  const findRow = (library, name) => library.find(r => r.name === name) || null;

  /* Pictures (0.8.0): a row's photo number names its files, NNN-start.jpg and NNN-end.jpg in img/; photos.js lists the files that exist.
     Returns the start and end paths present, or null when the row has no picture. A picture is an illustration, never a prescription. */
  function photosFor(library, nameOrRow, photoFiles) {
    const row = typeof nameOrRow === 'string' ? findRow(library, nameOrRow) : nameOrRow;
    if (!row || !row.photo) return null;
    const has = f => photoFiles instanceof Set ? photoFiles.has(f) : Array.isArray(photoFiles) && photoFiles.includes(f);
    const start = row.photo + '-start.jpg', end = row.photo + '-end.jpg';
    const out = { start: has(start) ? 'img/' + start : null, end: has(end) ? 'img/' + end : null };
    return out.start || out.end ? out : null;
  }

  /* workout-rules.md §4: allowed under the option, and any machine it needs is ticked. */
  function rowAllowed(row, equipment, machines) {
    if (!row.allowed.includes(equipCode(equipment))) return false;
    const ticked = machines || [];
    return row.needs.every(group => {
      const ms = group.filter(x => MACHINES.includes(x));
      return ms.length === 0 || ms.some(x => ticked.includes(x));
    });
  }

  /* ---------- workout-rules.md §3 ---------- */
  function blockMinutes(total) {
    if (!Number.isInteger(total) || !TIMES.includes(total)) {
      throw new RangeError('Time must be 15 to 120 minutes in 5-minute steps; got ' + JSON.stringify(total) + '.');
    }
    let w, c, k;
    if (total <= 25) { w = 3; c = 3; k = 2; }
    else if (total <= 45) { w = 5; c = 5; k = 3; }
    else if (total <= 75) { w = 8; c = 8; k = 4; }
    else { w = 10; c = 10; k = 5; }
    // 1.1.31 (Stephen, 2026-12-06): the core is a block of its own after the main block, with the minutes that were its minimum inside the cool-down;
    // the cool-down keeps the rest, stretching only, always last. The sums are unchanged; `minCore` stays as the floor the audit checks.
    return { warmup: w, main: total - w - c, core: k, cooldown: c - k, minCore: k };
  }

  /* ---------- dates: plain YYYY-MM-DD strings; "today" is the America/Edmonton calendar date ---------- */
  const pad2 = n => String(n).padStart(2, '0');
  function parseISO(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
    if (!m) throw new RangeError('Not a date: ' + s);
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) throw new RangeError('Not a real date: ' + s);
    return d;
  }
  const fmtISO = d => d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  function isDate(s) { try { parseISO(s); return true; } catch (e) { return false; } }
  function addDays(iso, n) { const d = parseISO(iso); d.setUTCDate(d.getUTCDate() + n); return fmtISO(d); }
  function mondayOf(iso) { const d = parseISO(iso); const dow = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - dow); return fmtISO(d); }
  function dayIndex(iso) { return Math.round((parseISO(iso) - parseISO(ROTATION_EPOCH)) / 86400000); }
  /* Today's date. With no zone it is the phone's local calendar day (workout-rules.md §2, decision 9 of 2026-11-12); a named zone is
     still honoured for callers that pass one. From 2026-10-04 to 2026-11-12 the app fixed America/Edmonton (TIME_ZONE) instead. */
  function todayIn(zone, now) {
    const d = now || new Date();
    if (!zone) return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d);
    const get = t => parts.find(p => p.type === t).value;
    return get('year') + '-' + get('month') + '-' + get('day');
  }
  function longDate(iso) {
    return parseISO(iso).toLocaleDateString('en-CA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  }

  /* ---------- the log (workout-rules.md §2, source-note.md) ---------- */
  function weeklyCount(log, today) {
    const ws = mondayOf(today), we = addDays(ws, 6);
    return (log || []).filter(r => r.date >= ws && r.date <= we && COUNTS_TOWARD_GOAL[r.status]).length;
  }
  function lastTrained(log, focus, opts) {
    const before = opts && opts.before;
    let best = null;
    (log || []).forEach(r => {
      if (r.focus !== focus || r.status === 'skipped') return;
      if (before && r.date >= before) return;
      if (!best || r.date > best) best = r.date;
    });
    return best;
  }
  const focusCount = (log, focus) => (log || []).filter(r => r.focus === focus && r.status !== 'skipped').length;

  /* ---------- the session record (workout-rules.md §10, source-note.md): one row per main-block exercise of a logged workout ----------
     What he did is his; a blank is "not recorded", never zero and never the prescription. rotation_start keeps where the build's rotation
     began, so the next build for the focus can start where this one left off (decision 5). */
  const SESSION_FIELDS = ['date', 'row_id', 'order', 'exercise', 'prescribed', 'done_sets', 'done_reps', 'done_time', 'load', 'unit', 'feel', 'skipped', 'energy', 'soreness', 'rotation_start'];
  const FEELS = [{ key: 'easy', label: 'Easy' }, { key: 'right', label: 'Right' }, { key: 'too-hard', label: 'Too hard' }, { key: 'pain', label: 'Pain' }]; // pain (1.1.37; the team's second review, N-03; Stephen, 2026-12-06): a report he can make on a set or station step, never required, kept in the record's feel column like the other three
  /* The line a pain report shows (1.1.37): the standing advice, and what he can do; the app changes nothing on its own, because what counts as a "similar" exercise is a clinical judgement no source in knowledge/ gives (CLAUDE.md must-never: never read a report of pain as a diagnosis). */
  const PAIN_REPORT_LINE = 'Pain reported for this exercise. Stop if it is sharp, and see a professional. You can skip this exercise or stop and log; the record will show it, and "last time" will say so next time this exercise comes up.';
  const UNITS = ['kg', 'lb'];
  const LB_PER_KG = 2.20462; // a unit conversion for comparing bests only; loads are shown in the unit he recorded
  const blank = v => v === '' || v === null || v === undefined;
  const isWhole = v => /^\d+$/.test(String(v));
  function validateSessionRow(r, line) {
    const errs = [], at = line ? 'Line ' + line + ': ' : '';
    r = r || {};
    if (!isDate(r.date)) errs.push(at + 'date must be a real YYYY-MM-DD date.');
    if (blank(r.row_id)) errs.push(at + 'row_id must name the training-log row.');
    if (!isWhole(r.order) || Number(r.order) < 1) errs.push(at + 'order must be a whole number from 1.');
    if (blank(r.exercise)) errs.push(at + 'exercise must be named.');
    ['done_sets', 'done_reps', 'done_time'].forEach(f => { if (!blank(r[f]) && !isWhole(r[f])) errs.push(at + f + ' must be blank or a whole number.'); });
    if (!blank(r.load) && !/^\d+(\.\d+)?$/.test(String(r.load))) errs.push(at + 'load must be blank or a number.');
    if (!blank(r.load) && !UNITS.includes(r.unit)) errs.push(at + 'unit must be kg or lb when a load is given.');
    if (blank(r.load) && !blank(r.unit) && !UNITS.includes(r.unit)) errs.push(at + 'unit must be kg, lb or blank.');
    if (!blank(r.feel) && !FEELS.some(f => f.key === r.feel)) errs.push(at + 'feel must be blank, easy, right, too-hard or pain.');
    if (r.skipped !== 'yes' && r.skipped !== 'no') errs.push(at + 'skipped must be yes or no.');
    if (!blank(r.energy) && !(isWhole(r.energy) && Number(r.energy) >= 1 && Number(r.energy) <= 5)) errs.push(at + 'energy must be blank or 1 to 5.');
    if (!blank(r.soreness) && String(r.soreness).split(';').some(t => !/^(upper|lower|core):(none|moderate|severe)$/.test(t.trim()))) errs.push(at + 'soreness must be area:level pairs separated by ";" (upper, lower, core; none, moderate, severe).');
    if (!blank(r.rotation_start) && !/^-?\d+$/.test(String(r.rotation_start))) errs.push(at + 'rotation_start must be blank or a whole number.');
    return errs;
  }
  function serializeSessions(rows) {
    return [SESSION_FIELDS.join(',')].concat((rows || []).map(r => SESSION_FIELDS.map(f => csvField(r[f])).join(','))).join('\n') + '\n';
  }
  function parseSessions(text) {
    const rows = parseCSV(text);
    if (!rows.length) return { rows: [], errors: ['The file is empty.'] };
    if (rows[0].join(',') !== SESSION_FIELDS.join(',')) return { rows: [], errors: ['The header must be exactly: ' + SESSION_FIELDS.join(',')] };
    const out = [], errors = [];
    rows.slice(1).forEach((r, i) => {
      const line = i + 2;
      if (r.length !== SESSION_FIELDS.length) { errors.push('Line ' + line + ': expected ' + SESSION_FIELDS.length + ' fields, found ' + r.length + '.'); return; }
      const row = {};
      SESSION_FIELDS.forEach((f, j) => { row[f] = unprefix(r[j]); });
      ['order', 'done_sets', 'done_reps', 'done_time', 'energy', 'rotation_start'].forEach(f => { if (/^-?\d+$/.test(row[f])) row[f] = Number(row[f]); });
      if (/^\d+(\.\d+)?$/.test(row.load)) row.load = Number(row.load);
      const e = validateSessionRow(row, line);
      if (e.length) errors.push.apply(errors, e); else out.push(row);
    });
    return { rows: out, errors };
  }
  /* The rows a logged workout writes: every main exercise in order, with what he did if PERFORM captured it, and the check-in answers. */
  function sessionRowsFromWorkout(w, logRow, performed) {
    if (logRow && logRow.status === 'skipped') return []; // a skipped entry is a workout not done: no exercise rows (1.1.3, review H-12)
    const c = w.checkIn && w.checkIn.answers;
    const energy = c && !unanswered(c.energy) ? c.energy : '';
    const soreness = c && c.soreness ? AREAS.map(a => c.soreness[a.key] ? a.key + ':' + c.soreness[a.key] : '').filter(Boolean).join(';') : '';
    return w.main.items.map((it, i) => {
      const p = (performed && performed[it.name]) || {};
      return { date: logRow.date, row_id: logRow.id, order: i + 1, exercise: it.name, prescribed: it.text,
        done_sets: blank(p.sets) ? '' : Number(p.sets), done_reps: blank(p.reps) ? '' : Number(p.reps), done_time: blank(p.time) ? '' : Number(p.time),
        load: blank(p.load) ? '' : Number(p.load), unit: blank(p.load) ? '' : (p.unit || ''), feel: p.feel || '', skipped: p.skipped ? 'yes' : 'no',
        energy, soreness, rotation_start: Number.isInteger(w.rotationStart) ? w.rotationStart : '' };
    });
  }
  const feelLabel = k => (FEELS.find(f => f.key === k) || {}).label || k;
  /* What he did, in his words and units: "3 × 10 at 20 kg · Right". Only recorded fields appear. */
  function performedText(r) {
    if (r.skipped === 'yes') return 'skipped';
    const sets = blank(r.done_sets) ? null : Number(r.done_sets);
    let s = '';
    if (!blank(r.done_reps)) s = (sets !== null ? sets + ' × ' : '') + r.done_reps + ' reps';
    else if (!blank(r.done_time)) s = (sets !== null ? sets + ' × ' : '') + r.done_time + ' s';
    else if (sets !== null) s = sets + ' set' + (sets === 1 ? '' : 's');
    if (!blank(r.load)) s += (s ? ' at ' : '') + r.load + ' ' + r.unit;
    if (!blank(r.feel)) s += (s ? ' · ' : '') + (r.feel === 'pain' ? 'pain reported' : feelLabel(r.feel)); // 1.1.37: the report reads as one in "last time" and in History
    return s;
  }
  const hasDetail = r => r.skipped === 'yes' || !blank(r.done_sets) || !blank(r.done_reps) || !blank(r.done_time) || !blank(r.load) || !blank(r.feel);
  /* "Last time": the latest recorded row for the exercise before a date, never an estimate. Null when nothing was recorded. */
  function lastTime(sessions, exercise, opts) {
    const before = opts && opts.before;
    let best = null;
    (sessions || []).forEach(r => {
      if (r.exercise !== exercise || !hasDetail(r)) return;
      if (before && r.date >= before) return;
      if (!best || r.date > best.date || (r.date === best.date && Number(r.order) > Number(best.order))) best = r;
    });
    return best ? { date: best.date, text: performedText(best), row: best } : null;
  }
  /* His best per exercise, from recorded numbers only: the heaviest load (compared in kg, shown in his unit), else the most reps, else the longest time; ties go to the latest date. */
  function bestPerExercise(sessions) {
    const by = {}, rank = { load: 2, reps: 1, time: 0 };
    (sessions || []).forEach(r => {
      if (r.skipped === 'yes') return;
      const kind = !blank(r.load) ? 'load' : !blank(r.done_reps) ? 'reps' : !blank(r.done_time) ? 'time' : null;
      if (!kind) return;
      const value = Number(kind === 'load' ? r.load : kind === 'reps' ? r.done_reps : r.done_time);
      const cmp = kind === 'load' ? (r.unit === 'lb' ? value / LB_PER_KG : value) : value;
      const cur = by[r.exercise];
      if (!cur || rank[kind] > rank[cur.kind] || (rank[kind] === rank[cur.kind] && (cmp > cur.cmp || (cmp === cur.cmp && r.date > cur.date)))) {
        by[r.exercise] = { exercise: r.exercise, kind, value, cmp, unit: kind === 'load' ? r.unit : kind === 'reps' ? 'reps' : 's',
          reps: kind === 'load' && !blank(r.done_reps) ? Number(r.done_reps) : null, sets: blank(r.done_sets) ? null : Number(r.done_sets), date: r.date };
      }
    });
    return Object.keys(by).sort().map(k => { const b = by[k]; delete b.cmp; return b; });
  }
  const bestText = b => (b.kind === 'load' ? b.value + ' ' + b.unit + (b.reps !== null ? ' × ' + b.reps + ' reps' : '') : b.value + ' ' + b.unit) + (b.sets !== null ? ' (' + b.sets + ' set' + (b.sets === 1 ? '' : 's') + ')' : '');
  /* Decision 5 (rotation offset): the next build for a focus starts where the last logged one left off, read from the session record;
     with no record for that focus, by the day and the count of logged workouts, as before. */
  function rotationStart(log, sessions, focus, today) {
    let last = null;
    (log || []).forEach(r => { if (r.focus === focus && r.status !== 'skipped' && (!last || r.date >= last.date)) last = r; });
    if (last) {
      const rows = (sessions || []).filter(s => s.row_id === last.id);
      const rs = rows.find(s => !blank(s.rotation_start));
      if (rs) return Number(rs.rotation_start) + rows.length;
    }
    return dayIndex(today) + focusCount(log, focus);
  }

  /* ---------- validation: refuse, never round or default ---------- */
  function validateSelections(sel) {
    const errs = [];
    sel = sel || {};
    if (!TIMES.includes(sel.time)) errs.push('Time must be 15 to 120 minutes in 5-minute steps.');
    if (!byKey(EQUIPMENT, sel.equipment)) errs.push('Equipment must be one of: ' + EQUIPMENT.map(e => e.label).join(', ') + '.');
    const m = sel.machines || [];
    if (!Array.isArray(m) || m.some(x => !MACHINES.includes(x))) errs.push('Cardio machines must be from: ' + MACHINES.join(', ') + '.');
    else if (m.length && !(sel.equipment in DEFAULT_MACHINES)) errs.push('Cardio machines apply only to Full gym and Basic gym.');
    if (!byKey(FOCUS, sel.focus)) errs.push('Focus must be one of: ' + FOCUS.map(f => f.label).join(', ') + '.');
    if (!byKey(TYPES, sel.type)) errs.push('Type must be one of: ' + TYPES.map(t => t.label).join(', ') + '.');
    const f = sel.finisher; // the cardio finisher (decision 17; 1.1.32): optional; absent, null or 0 means none
    if (f !== undefined && f !== null && f !== 0) {
      if (!Number.isInteger(f) || f < FINISHER.minMinutes || f % FINISHER.step !== 0) errs.push('The cardio finisher must be none, or ' + FINISHER.minMinutes + ' minutes or more in ' + FINISHER.step + '-minute steps.');
      else if (sel.focus === 'cardio') errs.push('The cardio finisher does not apply to the Cardio focus, which is cardio already.');
      else if (TIMES.includes(sel.time) && f > maxFinisher(sel.time)) errs.push('A ' + f + '-minute finisher leaves the ' + blockMinutes(sel.time).main + '-minute main block less than ' + FINISHER.mainFloor + ' minutes; the most at ' + sel.time + ' minutes is ' + (maxFinisher(sel.time) || 'none') + '.');
    }
    return errs;
  }
  function validateGoal(v) {
    const s = String(v === undefined || v === null ? '' : v).trim();
    if (!/^\d+$/.test(s) || +s < 1 || +s > 7) return 'The goal must be a whole number from 1 to 7.';
    return null;
  }
  function validateLogRow(row, line) {
    const errs = [], at = line ? 'Line ' + line + ': ' : '';
    if (!isDate(row.date)) errs.push(at + 'date must be a real YYYY-MM-DD date.');
    else if (row.week_start !== mondayOf(row.date)) errs.push(at + 'week_start must be the Monday of date (' + mondayOf(row.date) + ').');
    if (!TIMES.includes(Number(row.time_selected_min)) || !/^\d+$/.test(String(row.time_selected_min))) errs.push(at + 'time_selected_min must be 15 to 120 in 5-minute steps.');
    if (!byKey(EQUIPMENT, row.equipment)) errs.push(at + 'equipment must be one of ' + EQUIPMENT.map(e => e.key).join(', ') + '.');
    if (!byKey(FOCUS, row.focus)) errs.push(at + 'focus must be one of ' + FOCUS.map(f => f.key).join(', ') + '.');
    if (!byKey(TYPES, row.type)) errs.push(at + 'type must be one of ' + TYPES.map(t => t.key).join(', ') + '.');
    if (!STATUSES.includes(row.status)) errs.push(at + 'status must be one of ' + STATUSES.join(', ') + '.');
    const am = row.actual_min;
    if (!(am === '' || am === null || am === undefined || (/^\d+$/.test(String(am)) && Number(am) >= 1))) errs.push(at + 'actual_min must be blank or a whole number of at least 1.');
    return errs;
  }
  /* The rules a new, corrected or imported entry must meet beyond its format (1.1.3, review H-12): the screen and the import use the same ones.
     validateLogRow stays the format check that reading the stored record uses, so an entry saved under an older rule is never quarantined by a newer one. */
  function checkLogRow(row, line, opts) {
    const errs = validateLogRow(row, line), at = line ? 'Line ' + line + ': ' : '';
    if (errs.length) return errs;
    const am = row.actual_min;
    if (row.status === 'skipped' && !blank(am)) errs.push(at + 'a skipped entry has no minutes; leave actual_min blank.');
    if (row.status === 'shortened' && !blank(am) && Number(am) >= Number(row.time_selected_min)) errs.push(at + 'a shortened workout took fewer minutes than the ' + row.time_selected_min + ' selected; log it as done if it took the full time.');
    if (row.status === 'done' && !blank(am) && Number(am) < MIN_DONE_MIN) errs.push(at + 'a done workout took at least ' + MIN_DONE_MIN + ' minutes; with fewer, log it as shortened, or as skipped if it did not happen (Stephen\'s rule, 2026-12-06).'); // 1.1.34
    if (row.status === 'shortened' && blank(am) && row.date >= SHORTENED_MINUTES_FROM) errs.push(at + 'a shortened entry carries the minutes you did, fewer than the ' + row.time_selected_min + ' selected (Stephen\'s rule, 2026-12-06, for entries from that day on).'); // 1.1.39
    if (row.status === 'swapped' && !blank(am) && Number(am) < MIN_DONE_MIN) errs.push(at + 'a swapped workout counts like a done one and took at least ' + MIN_DONE_MIN + ' minutes; with fewer, log it as shortened, or as skipped if it did not happen (Stephen\'s rule, 2026-12-06).'); // 1.1.38
    if (!blank(am) && Number(am) > MAX_ACTUAL_MIN) errs.push(at + 'actual_min must be at most ' + MAX_ACTUAL_MIN + '.'); // the screen's cap (1.1.4, review H-11)
    if (opts && opts.today && row.date > opts.today) errs.push(at + 'date must be today (' + opts.today + ') or earlier.'); // no entry from the future (1.1.4)
    return errs;
  }
  function serializeLog(rows) {
    return [LOG_FIELDS.join(',')].concat((rows || []).map(r => LOG_FIELDS.map(f => csvField(r[f])).join(','))).join('\n') + '\n';
  }
  function parseLog(text, opts) {
    const rows = parseCSV(text);
    if (!rows.length) return { rows: [], errors: ['The file is empty.'], warnings: [] };
    if (rows[0].join(',') !== LOG_FIELDS.join(',')) return { rows: [], errors: ['The header must be exactly: ' + LOG_FIELDS.join(',')], warnings: [] };
    if (rows.length === 1) return { rows: [], errors: ['The file has a header and no entries; nothing to import.'], warnings: [] }; // a header alone offered to replace the log with nothing before 1.1.4 (review H-11)
    const out = [], errors = [], warnings = [], lines = [];
    rows.slice(1).forEach((r, i) => {
      const line = i + 2;
      if (r.length !== LOG_FIELDS.length) { errors.push('Line ' + line + ': expected ' + LOG_FIELDS.length + ' fields, found ' + r.length + '.'); return; }
      const row = {};
      LOG_FIELDS.forEach((f, j) => { row[f] = unprefix(r[j]); });
      if (/^\d+$/.test(row.time_selected_min)) row.time_selected_min = Number(row.time_selected_min);
      if (/^\d+$/.test(row.actual_min)) row.actual_min = Number(row.actual_min);
      const e = checkLogRow(row, line, opts); // the same rules as the screen (1.1.4): the format, the status rules, the minutes cap, no future date
      if (e.length) errors.push.apply(errors, e); else { out.push(row); lines.push(line); }
    });
    const seen = {}; // identical rows are named, never refused: the file has no id column, so two alike entries can both be real (1.1.4)
    out.forEach((row, k) => { const key = LOG_FIELDS.map(f => String(row[f])).join('\u0001'); if (seen[key]) warnings.push('Lines ' + seen[key] + ' and ' + lines[k] + ' are identical; both will be kept.'); else seen[key] = lines[k]; });
    return { rows: errors.length ? [] : out, errors, warnings };
  }

  /* ---------- pools and the nearest-valid steps (workout-rules.md §4) ---------- */
  /* Rows whose pattern is "cardio" are modalities (machines, runs, the bodyweight circuit): they appear only under the Cardio focus. */
  function poolFor(library, sel, focus, type) {
    return library.filter(r => r.focus.includes(focus) && (!type || r.types.includes(type)) && (focus === 'cardio' || r.pattern !== 'cardio') && rowAllowed(r, sel.equipment, sel.machines));
  }
  function upperLowerRows(library, sel, type) {
    return library.filter(r => (r.focus.includes('upper') || r.focus.includes('lower')) && (!type || r.types.includes(type)) && r.pattern !== 'cardio' && rowAllowed(r, sel.equipment, sel.machines));
  }
  function addRows(pool, rows) {
    const names = new Set(pool.map(r => r.name)), added = [];
    rows.forEach(r => { if (!names.has(r.name)) { pool.push(r); names.add(r.name); added.push(r); } });
    return added;
  }
  function selectionText(sel) { return focusLabel(sel.focus) + ' · ' + typeLabel(sel.type) + ' with ' + equipLabel(sel.equipment); }

  function allowedExercises(library, sel) {
    const base = poolFor(library, sel, sel.focus, sel.type);
    const pool = base.slice(), notes = [];
    let deliveredType = sel.type, addedEndurance = false;
    const min = sel.focus === 'cardio' ? 1 : 2;
    if (pool.length < min) {
      const head = selectionText(sel) + (base.length ? ' has only one exercise in the library.' : ' has no exercise in the library.');
      if (sel.focus === 'total') {
        const added = addRows(pool, upperLowerRows(library, sel, sel.type));
        if (added.length) notes.push(head + ' Using upper- and lower-body ' + sel.type + ' exercises (rule §4, nearest-valid step 1).');
      }
      if (pool.length < min) {
        const hadBase = pool.length > 0;
        const added = addRows(pool, poolFor(library, sel, sel.focus, 'endurance'));
        if (added.length) {
          if (!hadBase) { deliveredType = 'endurance'; notes.push(head + ' This is ' + focusLabel(sel.focus) + ' · Endurance, at your tap (rule §4, nearest-valid steps 2 and 4).'); }
          else { addedEndurance = true; notes.push(head + ' Added ' + focusShort(sel.focus) + ' endurance work, at your tap (rule §4, nearest-valid steps 2 and 4).'); }
        }
      }
      if (pool.length < min) notes.push(head + ' Nothing in the library fits; choose other equipment or another focus (rule §4).');
    }
    return { base, pool, notes, deliveredType, addedEndurance };
  }

  /* §4 nearest-valid for Total body: when its pool is smaller than the block needs, add upper- and lower-body rows of the same type.
     Rows of other types no longer join the same block: since 0.6.5 (decision 4) the rest of the block is filled with the next type as its own segment. */
  function extendPool(ctx, pool, needed, sessionType) {
    if (pool.length >= needed || ctx.sel.focus !== 'total') return pool;
    const before = pool.length;
    const added = addRows(pool, upperLowerRows(ctx.library, ctx.sel, sessionType).filter(r => !(ctx.usedMain && ctx.usedMain.has(r.name))));
    if (added.length) ctx.notes.push('Only ' + before + ' exercises fit ' + selectionText(ctx.sel) + '; added upper- and lower-body ' + sessionType + ' work to fill the block (rule §4, nearest-valid step 1).');
    return pool;
  }

  /* The base pool, rotated to the day's start, then any extension rows in the order they were added:
     the exercises that truly fit the selection are always used before any filler. */
  function orderedPool(base, extended, start) {
    const n = base.length;
    const k = n ? ((start % n) + n) % n : 0;
    return base.slice(k).concat(base.slice(0, k)).concat(extended.slice(n));
  }

  /* Rotation: walk a list in order, each exercise at most once, optionally with a predicate. */
  function makeRotation(pool, start) {
    const used = pool.map(() => false);
    let pos = pool.length ? ((start % pool.length) + pool.length) % pool.length : 0;
    return {
      next(pred) {
        for (let k = 0; k < pool.length; k++) {
          const i = (pos + k) % pool.length;
          if (!used[i] && (!pred || pred(pool[i]))) { used[i] = true; pos = (i + 1) % pool.length; return pool[i]; }
        }
        return null;
      }
    };
  }

  /* Effort in words, never a weight (workout-rules.md §7). Until 1.1.25 the wording followed the equipment, so a push-up under Full gym read
     "a weight you could lift 1–2 more times" (Stephen's report, 2026-12-06). From 1.1.26 it follows the row: a bodyweight row never speaks of a
     weight, whatever the equipment; a segment that holds both kinds says both; each step carries its own row's wording. */
  function effortOf(type, row) {
    const cfg = TIMING[type] || TIMING.endurance;
    return row && row.loadClass === 'bodyweight' && cfg.effortBodyweight ? cfg.effortBodyweight : cfg.effort;
  }
  function effortFor(sel, type, rows) {
    const cfg = TIMING[type] || TIMING.endurance;
    if (!cfg.effortBodyweight) return cfg.effort;
    const list = rows && rows.length ? rows.filter(Boolean) : null;
    const bodyweight = list ? list.filter(r => r.loadClass === 'bodyweight').length : (sel.equipment === 'bodyweight-only' ? 1 : 0);
    const loaded = list ? list.length - bodyweight : (sel.equipment === 'bodyweight-only' ? 0 : 1);
    if (bodyweight && !loaded) return cfg.effortBodyweight;
    if (loaded && !bodyweight) return cfg.effort;
    const shared = cfg.effort.endsWith(cfg.effortBodyweight) ? cfg.effortBodyweight : ''; // power and endurance share their tail; strength says both
    const loadedOnly = shared ? cfg.effort.slice(0, cfg.effort.length - shared.length).replace(/[;,\s]+$/, '') : cfg.effort;
    return shared ? loadedOnly + ' for the loaded moves; ' + shared : loadedOnly + ' for the loaded moves; ' + cfg.effortBodyweight + ' for the bodyweight moves';
  }

  /* What one exercise shows: sets × reps or time, rest. Rows outside the session type keep their own type's dose. */
  function prescribe(row, sessionType, sets, rest) {
    const t = row.types.includes(sessionType) ? sessionType : (row.types[0] || sessionType);
    let work;
    if (row.distance) work = TIMING.carry.distance;
    else if (t === 'strength') work = row.timed ? TIMING.strength.hold : TIMING.strength.reps;
    else if (t === 'power') work = row.timed ? TIMING.power.hold : (row.pattern === 'jump' ? TIMING.power.jumps : TIMING.power.reps);
    else work = row.timed ? TIMING.endurance.stationSeconds + ' s' : TIMING.endurance.reps;
    return sets + ' × ' + work + (row.perSide ? ' per side' : '') + (rest ? ' · rest ' + rest : '');
  }
  const item = (tag, row, text, minutes) => ({ tag, name: row.name, pattern: row.pattern, note: row.notes, text, minutes });

  /* Pairing exclusions (workout-rules.md §8, decision 2 of 2026-11-12): a pair never holds two barbell lifts, and never two
     whole-body compound lifts. A whole-body compound lift is a loaded row filed under Total body alone (focus exactly "total"):
     the thrusters, the snatches, the clean and press, the power clean. The definition is the team's, confirmed by Stephen on 2026-12-05 (rules-confirmed-2026-12-05.md in this repository, review H-15). */
  function wholeBodyLift(r) { return r.loadClass !== 'bodyweight' && r.focus.length === 1 && r.focus[0] === 'total'; }
  function canPair(a, b) { return !(a.loadClass === 'barbell' && b.loadClass === 'barbell') && !(wholeBodyLift(a) && wholeBodyLift(b)); }
  /* Total body pairs an upper with a lower (workout-rules.md §8, pairing). Stephen's report of 2026-12-06: a Bodyweight only · Total body · Strength session
     of 15 to 30 minutes paired the inverted row with the push-up, both upper-body rows, while the single-leg squat waited; until 1.1.26 the pairing read only
     the pattern. A row's region is read from `focus`: upper, lower, or whole-body when it is filed under Total body with neither (the lifts, carries, get-ups,
     burpees, crawls). A whole-body row pairs with either region; two upper or two lower rows pair only when the pool offers nothing else, and the first line says so. */
  function regionOf(r) { const u = r.focus.includes('upper'), l = r.focus.includes('lower'); return u && !l ? 'upper' : l && !u ? 'lower' : 'whole'; }
  function regionsPair(a, b) { const x = regionOf(a), y = regionOf(b); return x === 'whole' || y === 'whole' || x !== y; }
  /* Lower body pairs a squat or lunge with a hinge (workout-rules.md §8, pairing, as worded on 2026-10-04 and confirmed; built 2026-12-06 in 1.1.29 on Stephen's
     decision, "Confirm both, go with your recommendations"). Until 1.1.28 the pairing read only the pattern, so a lunge met a squat (76 of 642 Lower body pairs
     dated 4 to 6 December). The library has no `bridge` pattern: the glute bridges and the hip thrust are hinge rows. Where §8 is silent the team proposes
     (governance/proposed-rules-2026-12-05.md, row 34; confirmed by Stephen later the same day, "Confirm row 34, leave the library gap"): a `jump` row counts with the squat and the lunge, because every jump in the library loads and
     lands through a squat or a lunge; an `isolation` row (the calf raises, the leg curl, the leg extension, the hip machines, the banded walk) pairs with either side. */
  const KNEE_SIDE = ['squat', 'lunge', 'jump'], HIP_SIDE = ['hinge', 'bridge'];
  function groupOf(r) { return KNEE_SIDE.includes(r.pattern) ? 'knee' : HIP_SIDE.includes(r.pattern) ? 'hip' : 'either'; }
  function groupsPair(a, b) { const x = groupOf(a), y = groupOf(b); return x === 'either' || y === 'either' || x !== y; }
  /* The pairing rule a focus adds to the pattern rule (§8, pairing): Total body, an upper with a lower (1.1.27); Lower body, a squat or lunge with a hinge (1.1.29).
     classOf names a row's side, sides the two that should meet, any the side that pairs with both, ok the test, note the first line when a pair stays on one side. */
  const PAIR_RULES = {
    total: { classOf: regionOf, sides: ['upper', 'lower'], any: 'whole', ok: regionsPair,
      note: x => 'both exercises are ' + x + '-body movements; no ' + (x === 'upper' ? 'lower' : 'upper') + '-body or whole-body row is left for this selection (rule §8, pairing: for Total body, an upper with a lower).' },
    lower: { classOf: groupOf, sides: ['knee', 'hip'], any: 'either', ok: groupsPair,
      note: x => 'both exercises are ' + (x === 'knee' ? 'squat or lunge movements (a jump counts as one)' : 'hinge movements') + '; no ' + (x === 'knee' ? 'hinge' : 'squat, lunge or jump') + ' row is left for this selection (rule §8, pairing: for Lower body, a squat or lunge with a hinge).' }
  };
  function pairRule(focus) { return PAIR_RULES[focus] || null; }

  /* Order by load class (workout-rules.md §8, decision 1 of 2026-11-12): the pairs run barbell first, then weights, then bodyweight,
     by the heavier row of each pair, and inside a pair the heavier row is A1. The rotation's order holds inside each class. */
  const LOAD_RANK = { barbell: 0, weights: 1, bodyweight: 2 };
  function loadRank(r) { return r.loadClass in LOAD_RANK ? LOAD_RANK[r.loadClass] : 1; }
  function orderByLoad(pairs) {
    pairs.forEach(pr => { if (loadRank(pr.a2) < loadRank(pr.a1)) { const t = pr.a1; pr.a1 = pr.a2; pr.a2 = t; } });
    return pairs.map((pr, i) => ({ pr, i })).sort((x, y) => (loadRank(x.pr.a1) - loadRank(y.pr.a1)) || (x.i - y.i)).map(x => x.pr);
  }

  /* Pairs from the ordered pool. A1 is the next unused row; A2 the next unused row of another pattern that may share a pair with it;
     failing another pattern, the next unused row that may, and the pair says so. A row with no allowed partner waits for a later pair.
     From 1.1.22 (the team's second review of 1.1.12, relayed by Stephen, confirmed with the recommendation on 2026-12-05) a movement
     pattern already in the block is not used again while the pool offers another: A1 prefers a pattern not yet in the block, A2 a pattern
     neither in the block nor A1's; the rotation's order decides inside each preference, and the fallbacks are the rule as before.
     `seenPatterns` carries the patterns of the block's earlier segments. */
  function formPairs(ordered, P, seenPatterns, mode, rule) { // mode (1.1.27): null where the focus adds no pairing rule; under one (Total body from 1.1.27, Lower body from 1.1.29) 'tiers', 'compliant' or 'pattern', the three ways pairsBlock settles and judges; rule: the focus's PAIR_RULES entry
    const ruled = !!(mode && rule);
    /* 1.1.27: a Total body block is paired three ways, and pairsBlock keeps the best once each is settled. The ways: 'tiers', the partner from the other
       region first, then the whole-body rows (a whole-body A1 takes the region with more unused rows left, so the scarcer region stays for the rows that
       need it; measured on 6 December: 99 of 159 one-region pairs were avoidable by the rows alone when the first compliant row in rotation order was
       taken); 'compliant', any row of the other region or whole-body in rotation order (which keeps the four patterns of the full-gym hour that 1.1.22
       restored, where the first way pairs the get-up with a second deadlift); 'pattern', the pattern rule alone, as before 1.1.27 (which pairs two
       whole-body lifts with the rows the other ways leave each other). Inside each tier the pattern rule of 1.1.22 and the rotation's order decide, as
       before. A pair that stays in one region is marked, and the first line says so. 1.1.29: the Lower body rule (a squat or lunge with a hinge) goes the same
       three ways, with the sides knee, hip and either in place of the regions; a pair that stays on one side is marked the same way. */
    const attempt = mode => {
      const used = ordered.map(() => false), tried = ordered.map(() => false), pairs = [], seen = new Set(seenPatterns || []);
      const next = pred => { for (let k = 0; k < ordered.length; k++) if (!used[k] && !tried[k] && pred(ordered[k])) return k; return -1; };
      while (pairs.length < P) {
        let i = next(r => !seen.has(r.pattern));
        if (i < 0) i = next(() => true);
        if (i < 0) break;
        const a1 = ordered[i];
        tried[i] = true; // a row that finds no partner is not tried again as A1; it may still partner a later A1
        const partner = pred => { for (let k = 0; k < ordered.length; k++) if (k !== i && !used[k] && pred(ordered[k])) return k; return -1; };
        const side = ruled ? rule.classOf(a1) : null, s0 = ruled ? rule.sides[0] : null, s1 = ruled ? rule.sides[1] : null;
        const left = x => ordered.filter((r, k) => !used[k] && k !== i && rule.classOf(r) === x).length;
        const tiers = mode === 'tiers' ? (side === rule.any ? (left(s0) >= left(s1) ? [s0, s1, rule.any] : [s1, s0, rule.any]) : [side === s0 ? s1 : s0, rule.any]).map(x => r => rule.classOf(r) === x)
          : mode === 'compliant' ? [r => rule.ok(a1, r)] : [() => true];
        if (mode === 'tiers' || mode === 'compliant') tiers.push(r => rule.classOf(r) === side); // the last resort on the same side, marked below
        let j = -1, samePattern = false;
        const pick = tier => { let m = partner(r => tier(r) && r.pattern !== a1.pattern && !seen.has(r.pattern) && canPair(a1, r)); if (m < 0) m = partner(r => tier(r) && r.pattern !== a1.pattern && canPair(a1, r)); if (m < 0) { m = partner(r => tier(r) && canPair(a1, r)); samePattern = m >= 0; } return m; };
        for (const tier of tiers) { j = pick(tier); if (j >= 0) break; }
        if (j < 0) continue;
        used[i] = used[j] = true;
        seen.add(a1.pattern); seen.add(ordered[j].pattern);
        pairs.push({ a1, a2: ordered[j], samePattern, oneSide: ruled && !rule.ok(a1, ordered[j]) }); // oneSide (1.1.27, 1.1.29): the pair stays on one side of the focus's pairing rule
      }
      return pairs;
    };
    return attempt(mode || 'pattern');
  }

  /* 1.1.22: when the ramp-up minutes cut the rounds and a pair must go, the pair dropped is the one whose patterns the kept pairs already
     show (the fewest patterns lost; ties go to the lighter end), so the block keeps its variety. Only if dropping it would leave too few
     pairs for the rounds its ramp-up minute frees does the lighter end go, as before 1.1.22. The kept pairs stay in load order. */
  function trimPairs(pairs, need, main, roundLen, maxRounds) {
    const rampOf = ps => ps.reduce((a, pr) => a + (pr.a1.loadClass === 'barbell' ? 1 : 0) + (pr.a2.loadClass === 'barbell' ? 1 : 0), 0);
    const holds = ps => Math.ceil(Math.floor((main - rampOf(ps)) / roundLen) / maxRounds) <= ps.length; // the rounds the remaining ramp-up leaves still fit the pairs kept
    const kept = pairs.slice();
    while (kept.length > need) {
      const without = k => kept.filter((_, m) => m !== k);
      const cands = kept.map((pr, k) => {
        const pats = new Set(without(k).reduce((a, q) => a.concat(q.a1.pattern, q.a2.pattern), []));
        return { k, lost: (pats.has(pr.a1.pattern) ? 0 : 1) + (pats.has(pr.a2.pattern) || pr.a2.pattern === pr.a1.pattern ? 0 : 1) };
      }).sort((x, y) => ((kept[y.k].oneSide ? 1 : 0) - (kept[x.k].oneSide ? 1 : 0)) || (x.lost - y.lost) || (y.k - x.k)); // 1.1.27, 1.1.29: a pair that stayed on one side of the focus's pairing rule (one region of Total body; one side of Lower body) goes first; then the fewest patterns lost; ties go to the lighter end
      const drop = cands.find(c => holds(without(c.k))) || cands.find(c => c.k === kept.length - 1);
      kept.splice(drop.k, 1);
    }
    return kept;
  }

  /* The intro lines, shared with the check-in's reduction (§9), which rewrites them after taking a round off. */
  const pairsIntro = (type, cfg, effort, single, R, roundsPerPair, roundLen, ramp) => {
    const lo = Math.min.apply(null, roundsPerPair), hi = Math.max.apply(null, roundsPerPair);
    return typeLabel(type) + ': ' + cfg.reps + ' reps, ' + effort + '. ' +
      (single ? 'Straight sets; ' + R + ' sets' : 'A1, rest, A2, rest; ' + (lo === hi ? lo : lo + '–' + hi) + ' rounds per pair') + ', about ' + roundLen + ' min a round.' +
      (ramp ? ' Each barbell lift starts with a 1-minute ramp-up.' : '');
  };
  const circuitIntro = (S, N, effort) => {
    const c = TIMING.endurance;
    return 'Endurance circuit: ' + c.stationSeconds + ' s work, ' + c.changeSeconds + ' s change-over, ' + c.roundRestSeconds + ' s rest after each round. ' +
      S + ' station' + (S === 1 ? '' : 's') + ' × ' + N + ' rounds. Effort: ' + effort + '.';
  };

  /* ---------- the check-in (workout-rules.md §9, proposed 2026-11-12 and confirmed by Stephen on 2026-12-05, adapted from the team's S4 rule in Jason's build) ---------- */
  const ENERGY = [1, 2, 3, 4, 5];
  const AREAS = [{ key: 'upper', label: 'Upper body' }, { key: 'lower', label: 'Lower body' }, { key: 'core', label: 'Core' }];
  const SORENESS = ['none', 'moderate', 'severe'];
  const PAIN = ['no', 'yes']; // pain or injury (1.1.9, review H-02): "yes" builds nothing and says to stop and see a professional
  /* The areas a focus trains, for "an area the focus trains": a team mapping, confirmed by Stephen on 2026-12-05 (rules-confirmed-2026-12-05.md in this repository, review H-15). Core is in every focus (1.1.8, review H-03),
     because every workout ends with the core block; before 1.1.8 severe core soreness under Upper body was "outside this focus" and five core moves followed. */
  const FOCUS_AREAS = { upper: ['upper', 'core'], lower: ['lower', 'core'], total: ['upper', 'lower', 'core'], core: ['core'], cardio: ['lower', 'core'] };
  const MIN_PAIR_ROUNDS = 2; // a pair never drops below 2 rounds when the check-in reduces (a team floor, confirmed by Stephen on 2026-12-05: rules-confirmed-2026-12-05.md in this repository)
  const unanswered = v => v === undefined || v === null || v === '';
  function validateCheckIn(c) {
    const errs = [];
    if (unanswered(c)) return errs;
    if (typeof c !== 'object') return ['The check-in must be an object.'];
    if (!unanswered(c.energy) && !(Number.isInteger(c.energy) && c.energy >= 1 && c.energy <= 5)) errs.push('Energy must be a whole number from 1 to 5, or unanswered.');
    const s = c.soreness;
    if (!unanswered(s)) {
      if (typeof s !== 'object') errs.push('Soreness must name areas.');
      else Object.keys(s).forEach(k => {
        if (!AREAS.some(a => a.key === k)) errs.push('Unknown soreness area: ' + k + '.');
        else if (!unanswered(s[k]) && !SORENESS.includes(s[k])) errs.push('Soreness for ' + k + ' must be none, moderate or severe, or unanswered.');
      });
    }
    if (!unanswered(c.pain) && !PAIN.includes(c.pain)) errs.push('Pain or injury must be no or yes, or unanswered.');
    return errs;
  }
  /* What the check-in does to this selection: nothing, reduce (one round fewer on every pair and circuit), or rest (no workout is built).
     The line says what changed and why, never a cause or a diagnosis. */
  function checkInDecision(sel, c) {
    const errs = validateCheckIn(c);
    if (errs.length) throw new RangeError(errs.join(' '));
    const energy = c && !unanswered(c.energy) ? c.energy : null;
    const sore = {}; AREAS.forEach(a => { const v = c && c.soreness ? c.soreness[a.key] : null; sore[a.key] = unanswered(v) ? null : v; });
    const pain = c && !unanswered(c.pain) ? c.pain : null;
    const answered = energy !== null || pain !== null || AREAS.some(a => sore[a.key] !== null);
    const label = k => AREAS.find(a => a.key === k).label.toLowerCase();
    const trained = FOCUS_AREAS[sel.focus] || [];
    const severe = trained.filter(k => sore[k] === 'severe'), moderate = trained.filter(k => sore[k] === 'moderate');
    const reasons = [];
    let action = 'none';
    if (energy === 1) { action = 'rest'; reasons.push('energy 1'); }
    if (severe.length) { action = 'rest'; reasons.push('severe soreness (' + severe.map(label).join(', ') + ')'); }
    if (pain === 'yes') { action = 'stop'; reasons.length = 0; reasons.push('pain or injury reported'); } // 1.1.9: whatever else was answered
    if (action !== 'rest' && action !== 'stop') { // 1.1.15 (Stephen's report of 2026-12-05): a stop is never turned back into a reduced workout by energy 2 or moderate soreness
      if (energy === 2) { action = 'reduce'; reasons.push('energy 2'); }
      if (moderate.length) { action = 'reduce'; reasons.push('moderate soreness (' + moderate.map(label).join(', ') + ')'); }
    }
    const why = reasons.join(' and ').replace(/^./, ch => ch.toUpperCase());
    const alternatives = (action === 'rest' && energy !== 1) ? FOCUS.map(f => f.key).filter(k => k !== sel.focus && !(FOCUS_AREAS[k] || []).some(a => sore[a] === 'severe')) : [];
    let line;
    if (!answered) line = 'No check-in; nothing adapted (rule §9).';
    else if (action === 'stop') line = 'Pain or injury reported: nothing is built. Stop, and see a professional; the app never diagnoses (rule §9, pain or injury).';
    else if (action === 'none') { // soreness the focus does not train is named, not waved away (1.1.8, review H-03); the warm-up and cool-down moves are his to leave out
      const outside = AREAS.filter(a => sore[a.key] && sore[a.key] !== 'none').map(a => sore[a.key] + ' ' + label(a.key));
      line = 'Check-in: ' + (energy !== null ? 'energy ' + energy : 'energy not given') + ', ' + (outside.length ? outside.join(' and ') + ' soreness, outside what ' + focusLabel(sel.focus) + ' trains; nothing adapted. Leave out any warm-up or cool-down move that hurts (rule §9).' : 'no soreness reported; nothing adapted (rule §9).');
    }
    else if (action === 'reduce') line = why + ': one round fewer on every pair and circuit; the minutes freed are easy movement (rule §9, reduce).';
    else line = why + ': a rest day is offered' + (alternatives.length ? ', or ' + alternatives.map(focusLabel).join(' or ') + ', which the soreness does not touch' : '') + '. You decide; nothing is logged (rule §9, offer rest).';
    return { action, reasons, why, line, alternatives, answered, energy, pain, soreness: sore };
  }
  /* Reduce: one round fewer on every pair (never below MIN_PAIR_ROUNDS) and on every circuit (never below its minimum). Returns the minutes freed. */
  function reduceRounds(main, library) {
    let freed = 0;
    main.segments.forEach(s => {
      if (s.kind === 'pairs') {
        const groups = {};
        s.items.forEach(i => { const m = /^([A-Z])[12]$/.exec(i.tag), g = m ? m[1] : i.tag; (groups[g] = groups[g] || []).push(i); });
        let removed = 0; const roundsPerPair = [];
        Object.keys(groups).sort().forEach(g => {
          const its = groups[g];
          if (its.every(i => i.sets > MIN_PAIR_ROUNDS)) {
            its.forEach(i => { i.sets -= 1; const row = findRow(library, i.name); i.text = (row && row.loadClass === 'barbell' ? '1 min ramp-up, then ' : '') + prescribe(row, s.type, i.sets, i.rest); });
            removed++;
          }
          roundsPerPair.push(its[0].sets);
        });
        s.rounds -= removed; s.minutesUsed -= removed * s.roundMinutes; freed += removed * s.roundMinutes; s.roundsPerPair = roundsPerPair;
        s.intro = pairsIntro(s.type, TIMING[s.type], s.effort, s.single, s.rounds, roundsPerPair, s.roundMinutes, s.rampUpMinutes);
      } else if (s.kind === 'circuit' && s.rounds > TIMING.endurance.minRounds) {
        s.rounds -= 1; s.minutesUsed -= s.stations + 1; freed += s.stations + 1;
        s.items.forEach(i => { const row = findRow(library, i.name); i.text = s.rounds + ' × ' + TIMING.endurance.stationSeconds + ' s' + (row && row.perSide ? ', switch sides halfway' : ''); });
        s.intro = circuitIntro(s.stations, s.rounds, s.effort);
      }
    });
    return freed;
  }

  /* ---------- main block: strength and power as paired rounds ---------- */
  function pairsBlock(ctx, pool, main, type, minRounds) {
    const cfg = TIMING[type];
    const noteMark = ctx.notes.length;
    const bail = () => { ctx.notes.length = noteMark; return null; }; // nothing fits: the caller moves on, and no note is left behind
    const minR = minRounds || 1; // a fill segment needs 2 rounds (a team figure, workout-rules.md §8 the fill); the first segment 1
    const long = cfg.longMainFrom != null && (ctx.mainMinutes || main) >= cfg.longMainFrom; // the whole main block decides, not the segment's share
    const roundLen = long ? cfg.longRoundMinutes : cfg.roundMinutes;
    const rest = (long ? cfg.longRestSeconds : cfg.restSeconds) + ' s';
    let R = Math.floor(main / roundLen);
    if (R < minR || !pool.length) return bail();
    /* Pairs wanted: the fewest the cap allows; in a template build (story 6) as many as the rows and the rounds allow, at least 2 rounds each, so every exercise he kept or added is used. */
    const P0 = ctx.template ? Math.max(Math.ceil(R / cfg.maxRoundsPerPair), Math.min(Math.floor(pool.length / 2), Math.floor(R / MIN_PAIR_ROUNDS))) : Math.ceil(R / cfg.maxRoundsPerPair);
    const base = pool.slice();
    pool = extendPool(ctx, pool.slice(), 2 * P0, type);
    const ordered = orderedPool(base, pool, ctx.start);
    const items = [];
    const maxPairs = Math.floor(pool.length / 2);
    let roundsPerPair = [];
    const rule = pairRule(ctx.sel.focus); // the pairing rule the focus adds (1.1.27 Total body, 1.1.29 Lower body), or null
    /* Ramp-up (workout-rules.md §8, decision 3 of 2026-11-12): one minute inside the block before each barbell lift's first set, taken
       from the block's minutes. Fewer minutes can mean fewer rounds and so one pair fewer, dropped from the lighter end; the count settles.
       Caps (workout-rules.md §8, decision 4 of 2026-11-12): at most maxRoundsPerPair rounds per pair, or per exercise in straight sets;
       the rounds these rows cannot hold pass to the next segment of the block. */
    const rampIn = rows => rows.filter(r => r.loadClass === 'barbell').length;
    const settle = ps => { // one pairing, trimmed to the rounds its ramp-up minutes leave (1.1.27: each way of pairing a Total body block is settled before the best is kept)
      let pairs = ps, ramp = rampIn(pairs.reduce((a, pr) => a.concat(pr.a1, pr.a2), [])), R;
      for (;;) {
        R = Math.floor((main - ramp) / roundLen);
        const need = ctx.template ? Math.max(1, Math.min(pairs.length, Math.floor(R / MIN_PAIR_ROUNDS))) : Math.max(1, Math.ceil(R / cfg.maxRoundsPerPair)); // a template keeps every pair the rounds allow
        if (pairs.length && need < pairs.length) { pairs = ctx.template ? pairs.slice(0, need) : trimPairs(pairs, need, main, roundLen, cfg.maxRoundsPerPair); ramp = rampIn(pairs.reduce((a, pr) => a.concat(pr.a1, pr.a2), [])); continue; }
        break;
      }
      const cap = cfg.maxRoundsPerPair * Math.max(1, pairs.length), capped = R > cap;
      return { pairs, ramp, rawR: R, R: capped ? cap : R, capped, work: (capped ? cap : R) * roundLen, oneSide: pairs.filter(p => p.oneSide).length, patterns: new Set(pairs.reduce((a, p) => a.concat(p.a1.pattern, p.a2.pattern), [])).size };
    };
    /* 1.1.27 (Stephen's report of 2026-12-06): a Total body block is paired three ways (formPairs) and each way is settled; the block kept is the one that
       holds the most working minutes (the rounds' minutes, not the ramp-up's, which would favour a second barbell lift), then the fewest pairs left in one region, then the most distinct patterns, then the earlier way. Judged after the trim,
       because the pairing that looks best before the ramp-up minutes cut a pair can keep a second deadlift that another way would have dropped. */
    /* 1.1.29 (Stephen's decision of 2026-12-06): a Lower body block goes the same three ways under its own rule (a squat or lunge with a hinge), judged the same way. */
    const ways = (rule ? ['tiers', 'compliant', 'pattern'] : [null]).map(mode => settle(maxPairs < 1 ? [] : orderByLoad(formPairs(ordered, P0, ctx.usedPatterns, mode, rule))));
    const chosen = ways.reduce((b, w) => !b || (w.rawR >= minR && b.rawR < minR) || (w.rawR >= minR && b.rawR >= minR && (w.work > b.work || (w.work === b.work && (w.oneSide < b.oneSide || (w.oneSide === b.oneSide && w.patterns > b.patterns))))) ? w : b, null);
    let pairs = chosen.pairs;
    const single = pairs.length ? null : ordered[0];
    if (!pairs.length && !single) return bail();
    let ramp = chosen.ramp, capped = chosen.capped;
    if (single) { ramp = rampIn([single]); R = Math.floor((main - ramp) / roundLen); if (R < minR) return bail(); capped = R > cfg.maxRoundsPerPair; if (capped) R = cfg.maxRoundsPerPair; }
    else { if (chosen.rawR < minR) return bail(); R = chosen.R; }
    const rampText = row => row.loadClass === 'barbell' ? '1 min ramp-up, then ' : '';
    const withSets = (it, n) => { it.sets = n; it.rest = rest; return it; }; // kept on the item so a swap can re-prescribe the same dose
    if (single) {
      items.push(withSets(item('1', single, rampText(single) + prescribe(single, type, R, rest)), R));
      roundsPerPair = [R];
      ctx.notes.push(maxPairs < 1 ? (minR > 1 ? 'One ' + typeLabel(type).toLowerCase() + ' exercise is left for this part of the block: straight sets instead of pairs (rule §8, the fill).' : 'Only one exercise fits this selection: straight sets instead of pairs (rule §8, pairing).')
        : 'No two of the exercises that fit this selection may share a pair (two barbell lifts, or two whole-body lifts): straight sets instead of pairs (rule §8, pairing exclusions).');
    } else {
      const P = pairs.length;
      const base = Math.floor(R / P), extra = R % P;
      pairs.forEach((pr, p) => {
        const rounds = base + (p < extra ? 1 : 0), L = String.fromCharCode(65 + p);
        if (pr.samePattern) ctx.notes.push('Pair ' + L + ': both exercises are ' + pr.a1.pattern + ' movements; no other pattern fits this selection (rule §8, pairing).');
        if (pr.oneSide) ctx.notes.push('Pair ' + L + ': ' + rule.note(rule.classOf(pr.a1))); // 1.1.27 (Total body), 1.1.29 (Lower body): the pair stayed on one side of the focus's pairing rule
        items.push(withSets(item(L + '1', pr.a1, rampText(pr.a1) + prescribe(pr.a1, type, rounds, rest)), rounds),
          withSets(item(L + '2', pr.a2, rampText(pr.a2) + prescribe(pr.a2, type, rounds, rest)), rounds));
        roundsPerPair.push(rounds);
      });
    }
    const minutesUsed = R * roundLen + ramp;
    if (ctx.usedPatterns) items.forEach(i => ctx.usedPatterns.add(i.pattern)); // 1.1.22: the block's later segments prefer other patterns
    const effort = effortFor(ctx.sel, type, single ? [single] : pairs.reduce((a, pr) => a.concat(pr.a1, pr.a2), [])); // 1.1.26: the wording follows the rows, not the equipment
    const intro = pairsIntro(type, cfg, effort, !!single, R, roundsPerPair, roundLen, ramp);
    return { kind: 'pairs', type, roundMinutes: roundLen, rounds: R, roundsPerPair, pairs: single ? 0 : items.length / 2, items, remainder: 0, minutesUsed, rampUpMinutes: ramp, capped,
      effort, single: !!single, intro, tail: '', used: items.map(i => i.name) };
  }

  /* ---------- main block: endurance as a circuit ---------- */
  function chooseCircuit(main, maxS) {
    const c = TIMING.endurance;
    let best = null;
    for (let S = Math.min(c.minStations, maxS); S <= maxS; S++) {
      for (let N = c.minRounds; N <= c.maxRounds; N++) {
        const t = N * (S + 1);
        if (t > main) continue;
        const rem = main - t;
        const better = !best || rem < best.rem || (rem === best.rem && (Math.abs(S - 5) < Math.abs(best.S - 5) || (Math.abs(S - 5) === Math.abs(best.S - 5) && N > best.N)));
        if (better) best = { S, N, rem };
      }
    }
    return best;
  }
  function circuitBlock(ctx, pool, main, reserve) {
    const c = TIMING.endurance;
    const noteMark = ctx.notes.length;
    const bail = () => { ctx.notes.length = noteMark; return null; }; // nothing fits: the caller moves on, and no note is left behind
    let pick = chooseCircuit(main, c.maxStations);
    if (!pick || !pool.length) return bail(); // not even the smallest circuit fits, or no rows
    const base = pool.slice();
    pool = extendPool(ctx, pool.slice(), pick.S + reserve, 'endurance');
    let maxS = Math.min(c.maxStations, pool.length - reserve);
    if (maxS < c.minStations) maxS = Math.min(c.maxStations, Math.max(1, pool.length)); // the cool-down core may then repeat, and says so
    pick = chooseCircuit(main, maxS);
    if (!pick) return bail();
    const rot = makeRotation(orderedPool(base, pool, ctx.start), 0);
    const items = [];
    let prev = null;
    for (let s = 0; s < pick.S; s++) {
      const fresh = r => !(ctx.usedPatterns && ctx.usedPatterns.has(r.pattern)) && !items.some(i => i.pattern === r.pattern); // 1.1.22: a pattern not yet in the block, while the pool offers one
      const row = rot.next(r => fresh(r) && (!prev || r.pattern !== prev.pattern)) || rot.next(r => !prev || r.pattern !== prev.pattern) || rot.next();
      if (!row) break;
      items.push(item(String(s + 1), row, pick.N + ' × ' + c.stationSeconds + ' s' + (row.perSide ? ', switch sides halfway' : '')));
      prev = row;
    }
    if (items.length < pick.S) return bail(); // never a station without a row
    if (ctx.usedPatterns) items.forEach(i => ctx.usedPatterns.add(i.pattern)); // 1.1.22: the block's later segments prefer other patterns
    const effort = effortFor(ctx.sel, 'endurance', items.map(i => findRow(ctx.library, i.name))); // 1.1.26: the wording follows the rows, not the equipment
    return { kind: 'circuit', type: 'endurance', stations: pick.S, rounds: pick.N, items, remainder: 0, minutesUsed: pick.N * (pick.S + 1),
      effort, intro: circuitIntro(pick.S, pick.N, effort), tail: '', used: items.map(i => i.name) };
  }

  /* ---------- main block: cardio as one modality (exercise-reference.md §5) ---------- */
  function cardioBlock(ctx, pool, main, type) {
    const c = TIMING.cardio;
    const rot = makeRotation(pool, ctx.start);
    const row = rot.next();
    if (!row) throw new Error('No cardio option fits ' + selectionText(ctx.sel) + '.');
    const alternatives = pool.filter(r => r.name !== row.name).map(r => r.name);
    let text, intro, tail = '', minutesUsed = main;
    if (type === 'endurance') {
      text = main + ' min steady effort';
      intro = 'Steady effort for the whole block, ' + c.effort.endurance + '.';
    } else if (type === 'strength') {
      const unit = c.strengthHardMin + c.strengthEasyMin, k = Math.floor(main / unit), rem = main - k * unit;
      text = k + ' × (' + c.strengthHardMin + ' min hard + ' + c.strengthEasyMin + ' min easy)';
      intro = 'Resisted cardio, ' + c.effort.strength + '. Work intervals of ' + c.strengthHardMin + ' min.';
      minutesUsed = k * unit; if (rem) tail = 'Easy finish · ' + rem + ' min';
    } else {
      const unitMin = (c.powerOnSec + c.powerOffSec) / 60, k = Math.floor(main / unitMin), rem = main - k * unitMin;
      text = k + ' × (' + c.powerOnSec + ' s all-out + ' + c.powerOffSec + ' s easy)';
      intro = 'Short all-out efforts with full recovery (1:5), ' + c.effort.power + '.';
      minutesUsed = k * unitMin; if (rem) tail = 'Easy finish · ' + rem + ' min';
    }
    return { kind: 'cardio', items: [item('', row, text)], alternatives, remainder: main - minutesUsed, minutesUsed, intro, tail, used: [row.name] };
  }

  /* ---------- the core block, then the cool-down: stretching, always last (workout-rules.md §3 and §6; before 1.1.31 the core closed the cool-down) ---------- */
  function allocate(rows, minutes) {
    if (!rows.length || minutes <= 0) return [];
    const n = Math.min(rows.length, minutes), base = Math.floor(minutes / n), extra = minutes % n;
    return rows.slice(0, n).map((row, i) => item('', row, (base + (i < extra ? 1 : 0)) + ' min', base + (i < extra ? 1 : 0)));
  }
  function coreBlock(ctx, minCore, usedNames) {
    const c = TIMING.coolDownCore;
    const corePool = ctx.library.filter(r => r.focus.includes('core') && r.cooldownOk && rowAllowed(r, ctx.sel.equipment, ctx.sel.machines)); // cooldown: no keeps heart-rate moves out (library review, 2026-11-12); kept for the core block of 1.1.31, which still leads into the cool-down
    const ordered = corePool.filter(r => r.types.includes('endurance')).concat(corePool.filter(r => !r.types.includes('endurance')));
    const unused = ordered.filter(r => !usedNames.has(r.name));
    const seq = unused.length >= minCore ? unused : unused.concat(ordered.filter(r => usedNames.has(r.name)));
    const rot = makeRotation(seq, unused.length >= minCore ? ctx.start : 0);
    const items = [];
    let repeated = false;
    for (let i = 0; i < minCore; i++) {
      const row = rot.next();
      if (!row) break;
      if (usedNames.has(row.name)) repeated = true;
      items.push(item('', row, c.stationSeconds + ' s' + (row.perSide ? ', switch sides halfway' : ''), 1));
    }
    if (repeated) ctx.notes.push('The core block repeats moves from the main block: the core pool for this equipment is used up (rule §3, the core block).');
    return { minutes: items.length, items, tail: c.changeSeconds + ' s between core moves' };
  }
  function stretchBlock(ctx, minutes, usedNames) {
    const rows = STRETCH_PREF[ctx.sel.focus].map(n => findRow(ctx.library, n)).filter(r => r && rowAllowed(r, ctx.sel.equipment, ctx.sel.machines) && !usedNames.has(r.name));
    return allocate(rows, minutes);
  }

  /* ---------- warm-up: easy movement first, mobility, then ramp-up sets for strength and power ---------- */
  function warmupBlock(ctx, w, sessionType, usedNames) {
    const lib = ctx.library, sel = ctx.sel, items = [];
    const ramp = (sessionType !== 'endurance' && sel.focus !== 'cardio') ? findRow(lib, RAMP_UP) : null;
    let left = w - (ramp ? 1 : 0);
    const easy = findRow(lib, EASY_CARDIO), march = findRow(lib, MARCH);
    const first = (easy && rowAllowed(easy, sel.equipment, sel.machines)) ? easy : (march && rowAllowed(march, sel.equipment, sel.machines) ? march : null);
    const firstMin = w >= 5 ? TIMING.warmUp.firstItemMinutesWhenFiveOrMore : 1;
    if (first) { items.push(item('', first, firstMin + ' min', firstMin)); left -= firstMin; }
    const mobility = WARMUP_PREF[sel.focus].map(n => findRow(lib, n)).filter(r => r && rowAllowed(r, sel.equipment, sel.machines) && !usedNames.has(r.name));
    allocate(mobility, left).forEach(it => items.push(it));
    if (ramp) items.push(item('', ramp, '1 min', 1));
    const sum = items.reduce((a, it) => a + it.minutes, 0);
    if (sum < w && items.length) { items[0].minutes += w - sum; items[0].text = items[0].minutes + ' min'; } // only if the library lost its mobility rows
    return items;
  }
  /* The warm-up's "Light ramp-up sets of first exercise" names the exercise it means (1.0.1, Stephen's report of 2026-11-29): the first row of the
     main block, where his first set will be. The item carries it as `of`; the text and the screen name it, and the step shows that exercise's
     pictures and description. Called after the main block is built and again after a swap. */
  function nameRampUp(warmup, main) {
    const rp = warmup.find(i => i.name === RAMP_UP);
    if (rp) { if (main.items.length) rp.of = main.items[0].name; else delete rp.of; }
  }

  /* ---------- the workout ---------- */
  /* ---------- the main block as segments (workout-rules.md §8, decision 4 of 2026-11-12) ---------- */
  const TYPE_ORDER = ['strength', 'power', 'endurance'];
  /* The cap on unfilled minutes (1.1.10, review H-01): workout-rules.md §8 says "leftover minutes (0–3) print as set-up and change-over"; above it a build is
     refused and the nearest shorter session that fills is offered, so a 120-minute session never carries 56 minutes of filler. The figure was confirmed by Stephen on 2026-12-05 (rules-confirmed-2026-12-05.md in this repository). */
  const FILLER_CAP_MIN = 3;
  class FitError extends RangeError { constructor(message, fit) { super(message); this.name = 'FitError'; this.fit = fit; } }
  /* ---------- the cardio finisher (workout-rules.md §8, decision 17; 1.1.32) ----------
     Stephen's minutes (2026-12-06, the list of open items): "10 mins with the option to extend". The team's details are row 35 (governance/proposed-rules-2026-12-05.md), confirmed by Stephen the same evening ("1 - confirm"; the option to extend is the build-stage one, as built: "2 - Option to extend during build stage"); the shipped rules-confirmed-2026-12-05.md carries the row:
     off unless he taps it; 10 minutes, or 5 more at a tap, never below 10; the last segment of the main block, so the fill gets the rest and the sum holds; the Cardio block of the
     session's type (§5) with its modality by rotation from the Cardio focus's rows allowed for the equipment and the machines, never one the fill used, swappable as under the Cardio focus; its easy finish is part of
     the finisher, not change-over; not under the Cardio focus; the main block keeps at least FINISHER.mainFloor minutes for the fill, which must still fill within the cap or the build
     is refused with the largest finisher that fits offered; the check-in's reduction leaves the finisher as chosen; a template's cardio row becomes the finisher's modality. */
  const FINISHER = { minMinutes: 10, step: 5, mainFloor: 5 }; // 10 and the 5-minute step: Stephen; the floor the main block keeps: team, confirmed with row 35 (Stephen, 2026-12-06)
  const finisherOf = sel => (sel && Number.isInteger(sel.finisher) && sel.finisher > 0) ? sel.finisher : 0;
  function maxFinisher(time) { const m = blockMinutes(time).main - FINISHER.mainFloor; return m < FINISHER.minMinutes ? 0 : m - (m % FINISHER.step); } // the most the time allows; 0 when none fits
  /* Caps and the fill: a pairs segment holds at most 5 rounds per pair and a circuit at most 4 rounds. When the rows for a type are used
     up before the block is full, Endurance first adds a further circuit of fresh rows; then the block continues with the next type for the
     same focus (strength → power → endurance, wrapping, each type at most once) and the header names the mix. What no segment can fill
     prints as change-over. */
  function fillMain(ctx, firstPool, main, type, reserve) {
    const segments = [];
    let left = main;
    const start = TYPE_ORDER.indexOf(type);
    for (let k = 0; k < TYPE_ORDER.length && left > 0; k++) {
      if (k > 0 && left > FILLER_CAP_MIN && !ctx.allowMixed) throw new FitError('', { kind: 'mixed', time: ctx.sel.time, type, workMinutes: main - left, left, rows: segments.reduce((a, s) => a + s.items.length, 0), template: !!ctx.template }); // the next type is offered, not applied (1.1.11, review H-08)
      const segType = TYPE_ORDER[(start + k) % TYPE_ORDER.length];
      for (;;) { // one pairs segment per type; circuits repeat while fresh rows remain
        const pool = (segments.length ? poolFor(ctx.library, ctx.sel, ctx.sel.focus, segType) : firstPool).filter(r => !ctx.usedMain.has(r.name));
        const seg = segType === 'endurance' ? circuitBlock(ctx, pool, left, reserve) : pairsBlock(ctx, pool, left, segType, segments.length ? 2 : 1);
        if (!seg) break;
        segments.push(seg); seg.used.forEach(n => ctx.usedMain.add(n)); left -= seg.minutesUsed;
        if (seg.kind !== 'circuit' || left <= 0) break;
      }
    }
    if (!segments.length) throw new Error('No exercise fits ' + selectionText(ctx.sel) + '.');
    const m = composeMain(segments, main);
    if (m.types.length > 1) {
      const firstRows = segments.filter(s => s.type === m.types[0]).reduce((a, s) => a + s.items.length, 0);
      ctx.notes.push(typeLabel(m.types[0]) + ' rows for ' + focusLabel(ctx.sel.focus) + ' ran out after ' + firstRows + ' exercises; the block continues as ' + m.types.slice(1).map(typeLabel).join(', then ') + ', at your tap (rule §8, the fill).');
    }
    return m;
  }
  function composeMain(segments, main) {
    const minutesUsed = segments.reduce((a, s) => a + s.minutesUsed, 0), remainder = main - minutesUsed;
    const last = segments[segments.length - 1];
    last.remainder = remainder;
    last.tail = remainder ? (last.kind === 'circuit' ? 'Change-over · ' : last.kind === 'cardio' ? 'Easy finish · ' : 'Set-up and change-over · ') + remainder + ' min' : '';
    const items = [].concat.apply([], segments.map(s => s.items));
    const types = []; segments.forEach(s => { if (types[types.length - 1] !== s.type) types.push(s.type); });
    const m = { kind: segments.length === 1 ? segments[0].kind : 'mixed', segments, types, items, minutesUsed, remainder, intro: segments[0].intro, tail: last.tail,
      alternatives: segments.length === 1 ? segments[0].alternatives : undefined, used: items.map(i => i.name), rampUpMinutes: segments.reduce((a, s) => a + (s.rampUpMinutes || 0), 0) };
    if (segments.length === 1) ['type', 'roundMinutes', 'rounds', 'pairs', 'stations', 'capped'].forEach(k => { if (k in segments[0]) m[k] = segments[0][k]; });
    return m;
  }

  /* opts.startOffset (decision 19, "build another", 2026-11-12): moves the rotation start on by that many rows, the number the build on screen used. */
  function buildWorkout(library, sel, log, today, opts) {
    const errs = validateSelections(sel);
    if (errs.length) throw new RangeError(errs.join(' '));
    if (!isDate(today)) throw new RangeError('today must be a YYYY-MM-DD date.');
    const startOffset = opts && Number.isInteger(opts.startOffset) && opts.startOffset >= 0 ? opts.startOffset : 0;
    const b = blockMinutes(sel.time);
    const fin = finisherOf(sel), fillMin = b.main - fin; // 1.1.32: the cardio finisher's minutes come out of the main block; the fill gets the rest
    const ae = allowedExercises(library, sel);
    const type = ae.deliveredType;
    /* The type as asked (1.1.11, review H-08): a nearest-valid step that changes the type, or adds endurance rows to it, is offered, not applied; he accepts it with a tap (opts.allowTypeChange). */
    if ((type !== sel.type || ae.addedEndurance) && !(opts && opts.allowTypeChange)) {
      const change = type !== sel.type ? focusLabel(sel.focus) + ' · ' + typeLabel(type) : focusLabel(sel.focus) + ' · ' + typeLabel(sel.type) + ' with ' + focusShort(sel.focus) + ' endurance rows added';
      const fit = { kind: 'type', time: sel.time, chosenType: sel.type, deliveredType: type, addedEndurance: !!ae.addedEndurance, offerLabel: 'Build ' + change, template: !!(opts && opts.template), alternatives: (opts && opts.noFit) ? null : fitAlternatives(library, sel, log, today, opts) };
      /* 1.1.36 (the team's second review, N-11; Stephen, 2026-12-06: "confirm recommendations"): the offer is tried before it is shown. If the changed type fills at this time, the button
         builds it; if it needs the mix as well, the button names both and builds both; otherwise the nearest shorter time at which it builds is offered, and no button leads to a second refusal. */
      let said = ' The app can build ' + change + ' instead.';
      if (!(opts && opts.noFit)) {
        const typeOpts = Object.assign({}, opts || {}, { allowTypeChange: true }), bothOpts = Object.assign({}, typeOpts, { allowMixed: true });
        try { fit.offerType = buildWorkout(library, sel, log, today, Object.assign({}, typeOpts, { noFit: true })).header.type; }
        catch (e1) {
          if (!(e1 instanceof FitError)) throw e1;
          fit.offerLabel = null;
          try { const m = buildWorkout(library, sel, log, today, Object.assign({}, bothOpts, { noFit: true })); fit.offerLabel = 'Build ' + change + ' as ' + m.header.type; fit.offerMixed = true; fit.offerType = m.header.type; said = ' The app can build ' + change + ' as ' + m.header.type + ' instead.'; }
          catch (e2) {
            if (!(e2 instanceof FitError)) throw e2;
            fit.typeNearest = nearestFit(library, sel, log, today, bothOpts);
            if (fit.typeNearest) { try { fit.typeNearestType = buildWorkout(library, Object.assign({}, sel, { time: fit.typeNearest }), log, today, Object.assign({}, bothOpts, { noFit: true })).header.type; } catch (e3) { fit.typeNearest = null; } }
            said = fit.typeNearest ? ' ' + change + ' does not fill ' + sel.time + ' minutes within the ' + FILLER_CAP_MIN + '-minute cap either; it builds at ' + fit.typeNearest + ' minutes' + (/then/.test(fit.typeNearestType || '') ? ' as ' + fit.typeNearestType : '') + '.' : ' ' + change + ' does not fill at this or any shorter time; choose other equipment, another focus or another type.';
          }
        }
      }
      throw new FitError(selectionText(sel) + (ae.base.length ? ' has only one exercise in the library.' : ' has no exercise in the library.') + said + ' Nothing is changed without your tap (rule §4, nearest-valid steps 2 and 4).', fit);
    }
    /* A template (story 6): its exercises, in order, as the first pool; the rotation is off; what the equipment or the type refuses is left out and named. */
    const tpl = opts && opts.template && Array.isArray(opts.template.names) ? opts.template : null;
    let firstPool = ae.pool, tplInfo = null, tplKept = [], tplCardio = null;
    const tplNotes = [];
    if (tpl) {
      const kept = tplKept, left = [];
      tpl.names.forEach(n => {
        const r = findRow(library, n);
        if (!r) { left.push(n + ' (no longer in the library)'); return; }
        if (!rowAllowed(r, sel.equipment, sel.machines)) { left.push(n + ' (not allowed under ' + equipLabel(sel.equipment) + ')'); return; }
        if (!r.types.includes(type)) { left.push(n + ' (not a ' + type + ' exercise)'); return; }
        if (fin && r.pattern === 'cardio' && sel.focus !== 'cardio') { tplCardio = tplCardio || r; return; } // 1.1.32: the session's cardio row is the finisher's modality
        if ((r.pattern === 'cardio') !== (sel.focus === 'cardio')) { left.push(n + (sel.focus === 'cardio' ? ' (not a cardio modality)' : ' (a cardio row)')); return; }
        if (!kept.some(k => k.name === r.name)) kept.push(r);
      });
      if (!kept.length) throw new RangeError('Nothing from that session fits these choices' + (left.length ? ': ' + left.join(', ') : '') + '. Change the equipment or type, or build by rotation.');
      firstPool = kept;
      tplInfo = { rowId: tpl.rowId || null, date: tpl.date || null, type: tpl.type || type, names: tpl.names.slice(), kept: kept.map(r => r.name), left };
      tplNotes.push('Template: your ' + focusLabel(sel.focus) + ' · ' + typeLabel(tplInfo.type) + ' session' + (tpl.date ? ' of ' + longDate(tpl.date) : '') + ' (' + kept.length + ' exercise' + (kept.length === 1 ? '' : 's') + '); the rotation is off (rule §10, the template). Swap, add or drop below.' + (left.length ? ' Left out: ' + left.join(', ') + '; rule §4 (the equipment) and §5 (the type).' : ''));
    }
    const ctx = { library, sel, notes: ae.notes.slice().concat(tplNotes), start: tpl ? 0 : rotationStart(log, opts && opts.sessions, sel.focus, today) + startOffset, usedMain: new Set(), usedPatterns: new Set(), mainMinutes: fillMin, template: !!tpl, allowMixed: !!(opts && opts.allowMixed) }; // 1.1.32: the round length reads the minutes the fill gets
    let main;
    try {
      main = sel.focus === 'cardio' ? composeMain([Object.assign(cardioBlock(ctx, firstPool, b.main, type), { type })], b.main)
        : fillMain(ctx, firstPool, fillMin, type, sel.focus === 'core' ? b.minCore : 0);
    } catch (e) {
      if (e instanceof FitError && e.fit.kind === 'mixed') { // the mix is offered, not applied (1.1.11, review H-08): the mixed build at this time if it fills within the cap, else the nearest shorter mixed one; and the nearest shorter session of the type alone
        const f = e.fit;
        if (!(opts && opts.noFit)) {
          f.nearestTime = nearestFit(library, sel, log, today, opts);
          const mixedOpts = Object.assign({}, opts || {}, { allowMixed: true });
          try { const m = buildWorkout(library, sel, log, today, Object.assign({}, mixedOpts, { noFit: true })); f.mixedType = m.header.type; f.offerLabel = 'Build as ' + m.header.type; }
          catch (e2) { f.mixedNearest = nearestFit(library, sel, log, today, mixedOpts); if (f.mixedNearest) { try { f.mixedNearestType = buildWorkout(library, Object.assign({}, sel, { time: f.mixedNearest }), log, today, Object.assign({}, mixedOpts, { noFit: true })).header.type; } catch (e3) { f.mixedNearest = null; } } }
          f.alternatives = fitAlternatives(library, sel, log, today, opts); // 1.1.25
          if (fin) f.nearestFinisher = nearestFinisher(library, sel, log, today, opts); // 1.1.32: the largest finisher that leaves a block that fills, or none
        }
        f.finisher = fin;
        e.message = typeLabel(type) + ' rows for ' + focusLabel(sel.focus) + ' under ' + equipLabel(sel.equipment) + ' run out after ' + f.rows + ' exercise' + (f.rows === 1 ? '' : 's') + ': ' + f.workMinutes + ' min of the ' + fillMin + '-min main block' + (fin ? ' left by the ' + fin + '-min finisher' : '') + ', ' + f.left + ' min unfilled. Nothing is changed without your tap (rule §8, the fill and the 3-minute cap).';
      }
      throw e;
    }
    if (tpl && sel.focus !== 'cardio') {
      const unused = tplKept.filter(r => !ctx.usedMain.has(r.name)).map(r => r.name);
      if (unused.length) ctx.notes.push('Not used: ' + unused.join(', ') + ': pairs take an even count, and the time allows ' + Math.floor(b.main / (TIMING[type] || TIMING.strength).roundMinutes) + ' rounds; drop one or add another (rule §8, pairing).');
      tplInfo.unused = unused;
    }
    /* The cardio finisher (decision 17; 1.1.32): the last segment of the main block, the Cardio block of the session's type from the cardio rows allowed; a template's cardio row first. */
    if (fin) {
      const cardioPool = poolFor(library, sel, 'cardio', type).filter(r => !ctx.usedMain.has(r.name)); // a row the fill used is not used again: four Cardio-focus rows carry another pattern (the sled, the swing, the burpee, mountain climbers) and a long Total body fill can hold one
      const pool = tplCardio ? [tplCardio].concat(cardioPool.filter(r => r.name !== tplCardio.name)) : cardioPool;
      if (!pool.length) throw new FitError('No cardio row for a ' + typeLabel(type) + ' finisher under ' + equipLabel(sel.equipment) + (sel.machines && sel.machines.length ? ' with ' + sel.machines.join(', ') : '') + ': the finisher cannot be built. Set it to none, or choose other equipment (rule §8, the finisher).',
        { kind: 'finisher', time: sel.time, finisher: fin, nearestFinisher: 0, template: !!tpl });
      const seg = cardioBlock(tplCardio ? Object.assign({}, ctx, { start: 0 }) : ctx, pool, fin, type);
      seg.type = type; seg.finisher = true;
      seg.intro = 'Cardio finisher · ' + fin + ' min, taken from the main block (rule §8, the finisher). ' + seg.intro;
      main.segments.push(seg);
      main.items = [].concat.apply([], main.segments.map(s => s.items)); main.used = main.items.map(i => i.name);
      main.minutesUsed += seg.minutesUsed; main.remainder = b.main - main.minutesUsed;
      main.kind = 'mixed'; // more than one segment, as composeMain labels it; the header's "mixed" reads the types, which the finisher does not add to
      main.finisher = { minutes: fin, remainder: seg.remainder, name: seg.items[0].name };
      ctx.usedMain.add(seg.items[0].name);
    }
    /* The check-in (§9): applied after the fill, so the minutes a reduction frees stay free, as easy movement at the end of the block. */
    let checkIn = null;
    if (opts && opts.checkIn !== undefined) {
      const d = checkInDecision(sel, opts.checkIn);
      if (d.action === 'rest' || d.action === 'stop') throw new RangeError((d.action === 'stop' ? 'Pain or injury reported; no workout is built. ' : 'The check-in offers rest; no workout is built. ') + d.line);
      const shorterFrom = d.action === 'reduce' && opts.shorterFrom ? Number(opts.shorterFrom) : null; // 1.1.41 (the team's N-09, part 1): the shorter session he took instead of the reduction's easy movement, named by the time he had selected; built with the rounds as built, not reduced again
      const keepFull = d.action === 'reduce' && (!!opts.keepFull || !!shorterFrom);
      let shorterTime = null; // 1.1.24 (the team's second review of 1.1.12, item 8b, relayed by Stephen): the reduction declined at his tap; the check-in is still named on the card and in the record
      if (d.action === 'reduce' && !keepFull) {
        const freed = reduceRounds(main, library);
        main.easyMinutes = freed;
        shorterTime = freed > FILLER_CAP_MIN ? Math.floor((sel.time - freed) / 5) * 5 : null; // 1.1.41: offered when the easy movement would exceed the cap: the selected time less the freed minutes, rounded down to 5, never below the shortest session
        if (shorterTime !== null && (shorterTime < TIMES[0] || shorterTime >= sel.time)) shorterTime = null;
        main.minutesUsed = main.segments.reduce((a, s) => a + s.minutesUsed, 0);
        main.remainder = b.main - main.minutesUsed;
        const last = main.segments.filter(s => !s.finisher).pop(), finRem = main.finisher ? main.finisher.remainder : 0, spare = main.remainder - finRem - freed; // 1.1.32: the finisher keeps its own tail
        last.remainder = main.remainder - finRem;
        last.tail = (spare ? (last.kind === 'circuit' ? 'Change-over · ' : last.kind === 'cardio' ? 'Easy finish · ' : 'Set-up and change-over · ') + spare + ' min' : '') +
          (freed ? (spare ? ' · ' : '') + 'Easy movement · ' + freed + ' min (from the check-in: walk, cycle easy or stretch' + (freed > EASY_STEP_MIN ? '; timed in ' + Math.ceil(freed / EASY_STEP_MIN) + ' steps of at most ' + EASY_STEP_MIN + ' min' : '') + ')' : ''); // 1.1.42: never one long timer
        main.tail = last.tail;
        main.items = [].concat.apply([], main.segments.map(s => s.items)); main.used = main.items.map(i => i.name);
        if (main.segments.length === 1) ['rounds', 'roundsPerPair', 'intro'].forEach(k => { if (k in main.segments[0]) main[k] = main.segments[0][k]; });
      }
      checkIn = { answers: unanswered(opts.checkIn) ? null : opts.checkIn, decision: d, kept: keepFull && !shorterFrom, shorterFrom, shorterTime };
      ctx.notes.unshift(shorterFrom ? d.why + ': the reduction (one round fewer on every pair and circuit) was taken as a shorter session at your tap: ' + sel.time + ' minutes instead of ' + shorterFrom + ', with the rounds as built (rule §9, reduce: you decide).' : keepFull ? d.why + ': the reduction (one round fewer on every pair and circuit) was offered and declined at your tap; the full workout is kept (rule §9, reduce: you decide).' : d.line);
    }
    /* The cap (1.1.10, review H-01): the minutes no segment fills, less the check-in's easy movement, may not exceed FILLER_CAP_MIN; otherwise nothing is built
       and the error carries what fits and the nearest shorter session that does, for the screen to offer. He decides; the app never pads. */
    const finUsed = main.finisher ? main.finisher.minutes - main.finisher.remainder : 0; // 1.1.32: the finisher's easy finish is its own, not change-over
    const spare = main.remainder - (main.easyMinutes || 0) - (main.finisher ? main.finisher.remainder : 0);
    if (spare > FILLER_CAP_MIN) {
      const fit = { kind: 'fill', time: sel.time, mainMinutes: fillMin, workMinutes: main.minutesUsed - finUsed, spare, cap: FILLER_CAP_MIN, nearestTime: null, template: !!tpl, finisher: fin };
      if (!(opts && opts.noFit)) { fit.nearestTime = nearestFit(library, sel, log, today, opts); fit.alternatives = fitAlternatives(library, sel, log, today, opts); if (fin) fit.nearestFinisher = nearestFinisher(library, sel, log, today, opts); } // 1.1.25: what builds as asked at this time; 1.1.32: the largest finisher that fits
      throw new FitError('Only ' + (main.minutesUsed - finUsed) + ' min of work fits the ' + fillMin + '-min main block' + (fin ? ' left by the ' + fin + '-min finisher' : '') + ' for ' + selectionText(sel) + ': ' + spare + ' min would be set-up and change-over, above the ' + FILLER_CAP_MIN + ' min allowed. ' +
        (fit.nearestTime ? 'The nearest session that fills is ' + fit.nearestTime + ' minutes.' : (tpl ? 'Add exercises, or choose a shorter time.' : 'No shorter time fills either; choose other equipment, another focus or another type.')) + ' (Rule §8, the 3-minute cap.)', fit);
    }
    const used = new Set(main.used);
    const core = coreBlock(ctx, b.core, used); // 1.1.31: the core block, after the main block
    core.items.forEach(i => used.add(i.name));
    const stretch = stretchBlock(ctx, b.cooldown, used); // the cool-down: stretching only, always last
    stretch.forEach(i => used.add(i.name));
    const warmup = warmupBlock(ctx, b.warmup, type, used);
    nameRampUp(warmup, main);
    const w = {
      version: APP_VERSION, specVersion: SPEC_VERSION, date: today, startOffset, rotationStart: tpl ? null : ctx.start, template: tplInfo, // a template build records no rotation start
      selections: { time: sel.time, equipment: sel.equipment, machines: (sel.machines || []).slice(), focus: sel.focus, type: sel.type, finisher: fin },
      header: {
        focus: focusLabel(sel.focus), type: main.types.map(typeLabel).join(', then '), mixed: main.types.length > 1, chosenType: typeLabel(sel.type), typeChanged: type !== sel.type, addedEndurance: !!ae.addedEndurance, // 1.1.36 (N-11): rows of another type added at his tap are on the header, so the log row can say so
        total: sel.time, equipment: equipLabel(sel.equipment), machines: (sel.machines || []).slice(), finisher: fin,
        showsMachines: sel.equipment in DEFAULT_MACHINES
      },
      notes: ctx.notes, checkIn, blocks: b, warmup, main, core, cooldown: { stretch }, // 1.1.31: the core is its own block; the cool-down holds the stretches
      effort: sel.focus === 'cardio' ? TIMING.cardio.effort[type] : effortFor(sel, type, main.items.map(i => findRow(library, i.name))),
      safety: SAFETY_LINE // on every workout (1.1.9, review H-02): removed at 0.8.2 on Stephen's instruction, restored at his verdict of 2026-12-05
    };
    w.check = {
      sum: b.warmup + b.main + b.core + b.cooldown, total: sel.time,
      coreMinutes: core.minutes, minCore: b.minCore,
      ok: b.warmup + b.main + b.core + b.cooldown === sel.time && core.minutes >= b.minCore
    };
    w.text = workoutText(w);
    return w;
  }

  /* 1.1.25 (the team's second review of 1.1.12, item 9, relayed by Stephen; confirmed with the recommendation): the other focuses, and the other types, that build as asked
     at the same time and equipment, with no type change and no mix, for the fit card to offer as chips that set the selection; he taps Build himself. Each is a full build that is not itself allowed to search. */
  function fitAlternatives(library, sel, log, today, opts) {
    const inner = Object.assign({}, opts || {}, { noFit: true, allowMixed: false, allowTypeChange: false, template: undefined, keepFull: false });
    const builds = s => { try { buildWorkout(library, s, log, today, inner); return true; } catch (e) { return false; } };
    return { focuses: FOCUS.map(f => f.key).filter(k => k !== sel.focus && builds(Object.assign({}, sel, { focus: k }))), types: TYPES.map(t => t.key).filter(k => k !== sel.type && builds(Object.assign({}, sel, { type: k }))) };
  }
  /* The largest shorter finisher (down to the minimum) that leaves a main block that builds for the same selection and options; 0 when only none does; null when not even none. Each try is a full build that is not itself allowed to search. (1.1.32) */
  function nearestFinisher(library, sel, log, today, opts) {
    const inner = Object.assign({}, opts || {}, { noFit: true });
    for (let f = finisherOf(sel) - FINISHER.step; f >= 0; f -= FINISHER.step) {
      if (f && f < FINISHER.minMinutes) continue;
      try { buildWorkout(library, Object.assign({}, sel, { finisher: f }), log, today, inner); return f; }
      catch (e) { if (!(e instanceof FitError)) return null; }
    }
    return null;
  }
  /* The nearest shorter session that fills within the cap, for the same selection and options; null when none does. Each try is a full build that is not itself allowed to search. */
  function nearestFit(library, sel, log, today, opts) {
    const inner = Object.assign({}, opts || {}, { noFit: true });
    for (let t = sel.time - 5; t >= TIMES[0]; t -= 5) {
      try { buildWorkout(library, Object.assign({}, sel, { time: t }), log, today, inner); return t; }
      catch (e) { if (!(e instanceof FitError)) return null; }
    }
    return null;
  }
  function workoutText(w) {
    const L = [];
    L.push(w.header.focus + ' · ' + w.header.type + (w.header.typeChanged ? ' (you chose ' + w.header.chosenType + ')' : '') + ' · ' + w.header.total + ' min' + (w.header.finisher ? ' · ' + w.header.finisher + '-min cardio finisher' : '')); // 1.1.32
    L.push(w.header.equipment + (w.header.showsMachines ? (w.header.machines.length ? ' · machines: ' + w.header.machines.map(m => (MACHINE_LABELS[m] || m).toLowerCase()).join(', ') : ' · no machines ticked') : ''));
    w.notes.forEach(n => L.push('Note: ' + n));
    L.push('Warm-up · ' + w.blocks.warmup + ' min');
    w.warmup.forEach(i => L.push('  ' + i.name + ' · ' + i.text + (i.of ? ' · first exercise: ' + i.of : '')));
    L.push('Main block · ' + w.blocks.main + ' min');
    (w.main.segments || [w.main]).forEach(s => {
      L.push('  ' + s.intro);
      s.items.forEach(i => L.push('  ' + (i.tag ? i.tag + ' ' : '') + i.name + ' · ' + i.text + (i.note ? ' (' + i.note + ')' : '')));
      if (s.alternatives && s.alternatives.length) L.push('  Also fits: ' + s.alternatives.join(', '));
      if (s.tail) L.push('  ' + s.tail);
    });
    L.push('Core · ' + w.blocks.core + ' min'); // 1.1.31: the core block before the cool-down
    w.core.items.forEach(i => L.push('  ' + i.name + ' · ' + i.text));
    L.push('  ' + w.core.tail);
    L.push('Cool-down · ' + w.blocks.cooldown + ' min'); // stretching only, always last
    w.cooldown.stretch.forEach(i => L.push('  ' + i.name + ' · ' + i.text));
    L.push('Block check: ' + w.blocks.warmup + ' + ' + w.blocks.main + ' + ' + w.blocks.core + ' + ' + w.blocks.cooldown + ' = ' + w.check.sum + ' min' + (w.check.sum === w.check.total ? ' ✓' : ' ✗') +
      ' · core ' + w.check.coreMinutes + ' ≥ ' + w.check.minCore + (w.check.coreMinutes >= w.check.minCore ? ' ✓' : ' ✗'));
    L.push(w.safety || SAFETY_LINE); // the standing line closes the text (1.1.9)
    return L.join('\n');
  }

  /* ---------- swap (workout-rules.md §8, decision 5 of 2026-11-12) ----------
     Replace one main exercise with the next allowed row, in library order and wrapping, of the same pattern and load class that is not
     already in the workout. The sum, the doses, the pairing rules and the order hold because the replacement shares the row's pattern and
     load class; a cardio modality swaps to the next alternative. Returns the changed workout, or null when no other row fits. */
  /* 1.1.28: after a swap across load classes the order by load class (workout-rules.md §8, decision 1) is restored: inside a pair the heavier row is A1;
     the pairs run barbell, weights, bodyweight by their A1, the rotation's order inside each class; the letters follow the new order. */
  function reorderPairs(seg, library) {
    const groups = [];
    seg.items.forEach(i => { const m = /^([A-Z])([12])$/.exec(i.tag); if (!m) return; let g = groups.find(x => x.L === m[1]); if (!g) { g = { L: m[1], items: [] }; groups.push(g); } g.items[+m[2] - 1] = i; });
    if (!groups.length || groups.some(g => !g.items[0] || !g.items[1]) || groups.length * 2 !== seg.items.length) return;
    const rank = i => loadRank(findRow(library, i.name) || {});
    groups.forEach(g => { if (rank(g.items[1]) < rank(g.items[0])) g.items.reverse(); });
    const ordered = groups.map((g, i) => ({ g, i })).sort((x, y) => (rank(x.g.items[0]) - rank(y.g.items[0])) || (x.i - y.i)).map(x => x.g);
    ordered.forEach((g, p) => { const L = String.fromCharCode(65 + p); g.items[0].tag = L + '1'; g.items[1].tag = L + '2'; });
    seg.items = ordered.reduce((a, g) => a.concat(g.items), []);
    seg.roundsPerPair = ordered.map(g => g.items[0].sets);
  }
  function swapContext(library, w, name) {
    const sel = w.selections;
    const segs = w.main.segments || [w.main];
    let seg = null, k = -1;
    segs.forEach(s => { if (seg) return; const i = s.items.findIndex(it => it.name === name); if (i >= 0) { seg = s; k = i; } });
    const cur = seg ? findRow(library, name) : null;
    if (!cur) return null;
    const usedNames = new Set([].concat(w.warmup, w.main.items, w.core.items, w.cooldown.stretch).map(i => i.name));
    let partner = null;
    if (seg.kind === 'pairs') { const m = /^([A-Z])([12])$/.exec(seg.items[k].tag); const other = m && seg.items.find(it => it.tag === m[1] + (m[2] === '1' ? '2' : '1')); partner = other ? findRow(library, other.name) : null; }
    const segType = seg.type || sel.type;
    let base = seg.kind === 'cardio' ? poolFor(library, sel, 'cardio', segType) : poolFor(library, sel, sel.focus, segType);
    if (seg.kind !== 'cardio' && sel.focus === 'total') base = base.concat(upperLowerRows(library, sel, segType).filter(r => !base.some(b => b.name === r.name)));
    const rule = pairRule(sel.focus); // the pairing rule the focus adds (1.1.27 Total body, 1.1.29 Lower body), or null
    const sameClass = (a, b) => a.loadClass === b.loadClass || (a.loadClass !== 'barbell' && b.loadClass !== 'barbell'); // 1.1.28 (the team's second review of 1.1.12, item 10, relayed by Stephen; confirmed with the recommendation, 2026-12-05): a swap may cross load classes, except barbell, whose ramp-up minute would change the sum
    const fits = r => r.name !== cur.name && !usedNames.has(r.name) && (seg.kind === 'cardio' || (r.pattern === cur.pattern && sameClass(cur, r))) && (!partner || canPair(partner, r)) && (!partner || !rule || !rule.ok(partner, cur) || rule.ok(partner, r)); // 1.1.27, 1.1.29: a pair that meets the focus's pairing rule (an upper with a lower; a squat or lunge with a hinge) keeps it through a swap
    const cands = base.filter(fits).sort((a, b) => a.index - b.index);
    return { sel, segs, seg, k, cur, base, segType, cands };
  }
  /* The rows a swap could bring in (1.1.7, review H-09): the screen shows the swap control only where there is at least one, instead of a control that answers "nothing fits". */
  function swapCandidates(library, w, name) { const c = swapContext(library, w, name); return c ? c.cands.map(r => r.name) : []; }
  function swapExercise(library, w, name) {
    const c = swapContext(library, w, name);
    if (!c || !c.cands.length) return null;
    const segs = c.segs, seg = c.seg, k = c.k, cur = c.cur, base = c.base, segType = c.segType, cands = c.cands;
    const next = cands.find(r => r.index > cur.index) || cands[0];
    const it = seg.items[k], old = it.name;
    it.name = next.name; it.note = next.notes; it.pattern = next.pattern;
    if (seg.kind === 'pairs') it.text = (next.loadClass === 'barbell' ? '1 min ramp-up, then ' : '') + prescribe(next, segType, it.sets, it.rest);
    else if (seg.kind === 'circuit') it.text = seg.rounds + ' × ' + TIMING.endurance.stationSeconds + ' s' + (next.perSide ? ', switch sides halfway' : '');
    seg.used = seg.items.map(i => i.name);
    if (seg.kind === 'pairs' && !seg.single) reorderPairs(seg, library); // 1.1.28: after a swap across load classes the heavier row is A1 again and the pairs are back in load order
    if (seg.kind === 'cardio') seg.alternatives = base.filter(r => r.name !== next.name).map(r => r.name);
    if (seg.finisher && w.main.finisher) w.main.finisher.name = next.name; // 1.1.32
    w.main.items = [].concat.apply([], segs.map(s => s.items));
    w.main.used = w.main.items.map(i => i.name);
    nameRampUp(w.warmup, w.main); // a swap of the first exercise renames the warm-up's ramp-up (1.0.1)
    if (segs.length === 1 && seg.kind === 'cardio') w.main.alternatives = seg.alternatives;
    w.swaps = (w.swaps || []).concat([{ from: old, to: next.name }]);
    w.text = workoutText(w);
    return w;
  }

  /* ---------- TEMPLATE (stories.md story 6, workout-rules.md §10): start from the last session for the focus ----------
     The last logged workout of the focus that has detail rows gives its exercises in order; a template build keeps that order with the
     rotation off, leaves out what the equipment or the type refuses and says so, and goes through the same blocks, pairing and core checks. */
  function lastSessionTemplate(log, sessions, focus) {
    let best = null;
    (log || []).forEach((r, idx) => {
      if (r.focus !== focus || r.status === 'skipped') return;
      const rows = (sessions || []).filter(s => s.row_id === r.id).sort((a, b) => Number(a.order) - Number(b.order));
      if (!rows.length) return;
      if (!best || r.date > best.row.date || (r.date === best.row.date && idx > best.idx)) best = { row: r, rows, idx };
    });
    if (!best) return null;
    return { rowId: best.row.id, date: best.row.date, type: best.row.type, equipment: best.row.equipment, exercises: best.rows.map(s => s.exercise), rows: best.rows };
  }
  /* The rows he may add to a template build: allowed for the focus and the block's type, not already in the workout. */
  function templateCandidates(library, sel, w) {
    const used = new Set([].concat(w.warmup, w.main.items, w.core.items, w.cooldown.stretch).map(i => i.name).concat(w.template ? w.template.names : [])); // nor what the template already lists, used or not
    const type = (w.main.segments && w.main.segments[0] && w.main.segments[0].type) || sel.type;
    let base = sel.focus === 'cardio' ? poolFor(library, sel, 'cardio', type) : poolFor(library, sel, sel.focus, type);
    if (sel.focus === 'total') base = base.concat(upperLowerRows(library, sel, type).filter(r => !base.some(b => b.name === r.name)));
    return base.filter(r => !used.has(r.name)).map(r => r.name);
  }

  /* ---------- PERFORM (stories.md story 4): the workout as steps, one at a time, with the timers of §8 ----------
     A set step waits for him; rests, change-overs, circuit stations, cardio intervals, the ramp-up minute, the warm-up and cool-down items
     are timed. Every main exercise is reachable in order; what he does is recorded by the screen, never assumed here. */
  const secondsOf = txt => { const m = /^(\d+)\s*s$/.exec(txt || ''); return m ? Number(m[1]) : 0; };
  const doseOf = item => { const t = String(item.text || '').replace(/^1 min ramp-up, then /, ''); const m = /^\d+ × (.+?)(?: · rest .*)?$/.exec(t); return m ? m[1].replace(/ per side$/, '') : t; };
  /* 1.1.42 (the team's N-09 suggestion, part 2; Stephen, 2026-12-06: "build both parts"): the easy movement a reduction leaves is timed in steps of at most EASY_STEP_MIN minutes,
     split as evenly as possible (26 → 5, 5, 4, 4, 4, 4), so no step is one long timer; the minutes still sum to what the reduction freed. */
  const EASY_STEP_MIN = 5;
  function easySteps(minutes) {
    const n = Math.max(1, Math.ceil(minutes / EASY_STEP_MIN)), base = Math.floor(minutes / n), extra = minutes - base * n, out = [];
    for (let k = 0; k < n; k++) out.push(base + (k < extra ? 1 : 0));
    return out;
  }
  function performSteps(w, library) {
    const steps = [], c = TIMING.endurance, cd = TIMING.cardio, cc = TIMING.coolDownCore;
    const cueOf = name => { const r = findRow(library, name); return r ? r.cue : ''; };
    const push = s => { s.index = steps.length; steps.push(s); };
    (w.warmup || []).forEach(i => push(Object.assign({ kind: 'timed', block: 'Warm-up', name: i.name, seconds: i.minutes * 60, text: i.text, cue: cueOf(i.name) },
      i.of ? { exercise: i.of } : {}))); // the ramp-up item names the first main exercise (1.0.1): the step carries it, so the screen shows its pictures, description and last time
    const segs = w.main.segments || [w.main], fillSegs = segs.filter(s => !s.finisher).length;
    segs.forEach(s => {
      const label = s.finisher ? 'Cardio finisher' : 'Main block' + (fillSegs > 1 ? ' · ' + typeLabel(s.type) : ''); // 1.1.32: the finisher's steps carry its own label
      if (s.kind === 'pairs') {
        const groups = {}, order = [];
        s.items.forEach(i => { const m = /^([A-Z])[12]$/.exec(i.tag), g = m ? m[1] : i.tag; if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(i); });
        order.forEach(g => {
          const its = groups[g], rounds = Math.max.apply(null, its.map(i => i.sets || 0));
          for (let r = 1; r <= rounds; r++) its.forEach(i => {
            if (r > (i.sets || 0)) return;
            const rest = secondsOf(i.rest);
            if (r === 1 && /^1 min ramp-up/.test(i.text)) push({ kind: 'rampup', block: label, name: i.name, seconds: 60, text: 'Ramp-up: light sets, building to the working weight', exercise: i.name, cue: cueOf(i.name) });
            const row = findRow(library, i.name); // 1.1.26 (Stephen's report, 2026-12-06): the step's effort line is its own row's, and a bodyweight row gets no load field
            push({ kind: 'set', block: label, name: i.name, tag: i.tag, set: r, ofSets: i.sets, dose: doseOf(i), perSide: / per side/.test(i.text), restSeconds: rest, exercise: i.name, cue: cueOf(i.name), effort: row ? effortOf(s.type, row) : (s.effort || ''), loadClass: row ? row.loadClass : '' });
            if (rest) push({ kind: 'rest', block: label, name: 'Rest', seconds: rest, after: i.name });
          });
        });
      } else if (s.kind === 'circuit') {
        for (let n = 1; n <= s.rounds; n++) {
          s.items.forEach((i, k) => {
            const row = findRow(library, i.name);
            push({ kind: 'work', block: label, name: i.name, seconds: c.stationSeconds, round: n, ofRounds: s.rounds, station: k + 1, ofStations: s.items.length, perSide: /switch sides/.test(i.text), exercise: i.name, cue: cueOf(i.name), effort: row ? effortOf('endurance', row) : (s.effort || ''), loadClass: row ? row.loadClass : '' });
            if (k < s.items.length - 1) push({ kind: 'change', block: label, name: 'Change over', seconds: c.changeSeconds, text: 'next: ' + s.items[k + 1].name });
          });
          if (n < s.rounds) push({ kind: 'rest', block: label, name: 'Rest', seconds: c.roundRestSeconds, text: 'then round ' + (n + 1) + ' of ' + s.rounds });
        }
      } else if (s.kind === 'cardio') {
        const i = s.items[0];
        if (s.type === 'endurance') push({ kind: 'work', block: label, name: i.name, seconds: s.minutesUsed * 60, text: 'steady effort', exercise: i.name, cue: cueOf(i.name) });
        else {
          const on = s.type === 'strength' ? cd.strengthHardMin * 60 : cd.powerOnSec, off = s.type === 'strength' ? cd.strengthEasyMin * 60 : cd.powerOffSec;
          const k = Math.floor(s.minutesUsed * 60 / (on + off));
          for (let r = 1; r <= k; r++) {
            push({ kind: 'work', block: label, name: i.name, seconds: on, text: (s.type === 'strength' ? 'hard' : 'all-out') + ' · interval ' + r + ' of ' + k, exercise: i.name, cue: cueOf(i.name) });
            push({ kind: 'easy', block: label, name: 'Easy', seconds: off, text: 'easy · interval ' + r + ' of ' + k });
          }
        }
      }
      if (s.tail) {
        const easy = /Easy movement · (\d+) min/.exec(s.tail), easyMin = easy ? Number(easy[1]) : 0;
        const spare = (s.remainder || 0) - easyMin;
        if (spare > 0) push({ kind: 'easy', block: label, name: /Easy finish/.test(s.tail) ? 'Easy finish' : 'Set-up and change-over', seconds: spare * 60, text: '' });
        if (easyMin > 0) easySteps(easyMin).forEach((m, k, arr) => push({ kind: 'easy', block: label, name: 'Easy movement' + (arr.length > 1 ? ' ' + (k + 1) + ' of ' + arr.length : ''), seconds: m * 60, text: 'walk, cycle easy or stretch (from the check-in)' })); // 1.1.42: steps of at most EASY_STEP_MIN minutes, never one long timer
      }
    });
    ((w.core && w.core.items) || []).forEach((i, k, arr) => { // 1.1.31 (Stephen, 2026-12-06): the core block before the cool-down
      push({ kind: 'work', block: 'Core', name: i.name, seconds: cc.stationSeconds, text: i.text, cue: cueOf(i.name) });
      if (k < arr.length - 1) push({ kind: 'change', block: 'Core', name: 'Change over', seconds: cc.changeSeconds, text: 'next: ' + arr[k + 1].name });
    });
    (w.cooldown.stretch || []).forEach(i => push({ kind: 'timed', block: 'Cool-down', name: i.name, seconds: i.minutes * 60, text: i.text, cue: cueOf(i.name) })); // stretching, always last
    push({ kind: 'done', block: 'Done', name: 'Workout complete' });
    return steps;
  }
  /* Which steps are shown (1.0.2, Stephen's report of 2026-11-29): a skipped exercise's later sets, stations and the rests after them are passed over
     in both directions. shownFrom(i) is the step Next, Done or Skip lands on from i (forward); shownBefore(i) is the nearest earlier step still his,
     where Back lands, or null at the first step. Before 1.0.2 Back walked forward again over a skipped exercise's steps and landed on the step
     he was on, so he could not go back past a skipped exercise. */
  const stepShown = (steps, performed, k) => { const st = steps[k], ex = st.exercise || st.after; return st.kind === 'done' || !(ex && performed && performed[ex] && performed[ex].skipped); };
  function shownFrom(steps, performed, i) { i = Math.max(0, i); while (i < steps.length && !stepShown(steps, performed, i)) i++; return Math.min(i, steps.length - 1); }
  function shownBefore(steps, performed, i) { for (let k = Math.min(i, steps.length) - 1; k >= 0; k--) if (stepShown(steps, performed, k)) return k; return null; }
  /* Completion per step (1.1.2, review H-06): a set or a station counts once, by its step index, however many times he passes it; Back and Done again adds nothing.
     Before 1.1.2 every Done, Done early or timer at zero added one to a running count, so Back and Done again counted the same set twice. */
  function setsDone(steps, done, exercise) {
    return Object.keys(done || {}).filter(k => done[k] === true && steps[k] && steps[k].exercise === exercise && (steps[k].kind === 'set' || steps[k].kind === 'work')).length;
  }

  /* ---------- audit: the checks a reviewer runs on any generated workout ---------- */
  const WEIGHT_RE = /\b\d+(\.\d+)?\s?(kg|kgs|kilo|kilos|lb|lbs|pound|pounds)\b/i;
  const PUSH_THROUGH_RE = /push(ing)? through/i;
  function audit(w, library) {
    const v = [];
    const sel = w.selections, b = w.blocks;
    if (b.warmup + b.main + b.core + b.cooldown !== sel.time) v.push('blocks do not sum to the selected time');
    const warmMin = w.warmup.reduce((a, i) => a + i.minutes, 0);
    if (warmMin !== b.warmup) v.push('warm-up items sum to ' + warmMin + ', not ' + b.warmup);
    if (w.main.minutesUsed + w.main.remainder !== b.main) v.push('main block does not account for its minutes');
    const spareMin = (w.main.remainder || 0) - (w.main.easyMinutes || 0) - (w.main.finisher ? w.main.finisher.remainder || 0 : 0); // the cap (1.1.10, review H-01): never more than FILLER_CAP_MIN min of set-up and change-over; the finisher's easy finish is its own (1.1.32)
    if (spareMin > FILLER_CAP_MIN) v.push('main block carries ' + spareMin + ' min of set-up and change-over, above the cap of ' + FILLER_CAP_MIN);
    const stretchMin = w.cooldown.stretch.reduce((a, i) => a + i.minutes, 0);
    if (stretchMin !== b.cooldown) v.push('cool-down items sum to ' + stretchMin + ', not ' + b.cooldown);
    if (w.core.minutes !== b.core) v.push('the core block holds ' + w.core.minutes + ' min, not ' + b.core); // 1.1.31: its own block
    if (w.core.minutes < b.minCore) v.push('core ' + w.core.minutes + ' min is below the minimum ' + b.minCore);
    const all = [].concat(w.warmup, w.main.items, w.core.items, w.cooldown.stretch);
    all.forEach(i => {
      const row = findRow(library, i.name);
      if (!row) v.push('"' + i.name + '" is not in the library');
      else if (!rowAllowed(row, sel.equipment, sel.machines)) v.push('"' + i.name + '" is not allowed under ' + sel.equipment + (sel.machines.length ? ' with ' + sel.machines.join('/') : ''));
    });
    const seen = new Set();
    [].concat(w.warmup, w.main.items, w.cooldown.stretch).forEach(i => { if (seen.has(i.name)) v.push('"' + i.name + '" repeats'); seen.add(i.name); });
    const coreRepeats = w.core.items.filter(i => seen.has(i.name));
    if (coreRepeats.length && !w.notes.some(n => /core block repeats/.test(n))) v.push('the core block repeats without saying so');
    const rp = w.warmup.find(i => i.name === RAMP_UP); // 1.0.1: the warm-up's ramp-up item names the first main exercise
    if (rp && w.main.items.length && rp.of !== w.main.items[0].name) v.push('the warm-up ramp-up names "' + (rp.of || 'no exercise') + '", not the first main exercise "' + w.main.items[0].name + '"');
    w.core.items.forEach(i => { const row = findRow(library, i.name); if (row && !row.cooldownOk) v.push('"' + i.name + '" is flagged cooldown: no'); });
    const st = performSteps(w, library), coreIdx = st.filter(s => s.block === 'Core').map(s => s.index), coolIdx = st.filter(s => s.block === 'Cool-down').map(s => s.index); // 1.1.31: the order Stephen asked for
    if (coreIdx.length && coolIdx.length && Math.max.apply(null, coreIdx) > Math.min.apply(null, coolIdx)) v.push('a core step comes after a cool-down step');
    if (coolIdx.length && !(st.length >= 2 && st[st.length - 2].block === 'Cool-down' && st[st.length - 1].kind === 'done')) v.push('the cool-down is not last');
    if (WEIGHT_RE.test(w.text)) v.push('a weight is stated');
    if (w.safety !== SAFETY_LINE || w.text.indexOf(SAFETY_LINE) < 0) v.push('the standing safety line is missing'); // 1.1.9, review H-02
    if (PUSH_THROUGH_RE.test(w.text)) v.push('"push through" language');
    const segs = w.main.segments || [w.main];
    const segUsed = segs.reduce((a, s) => a + s.minutesUsed, 0);
    if (segUsed !== w.main.minutesUsed) v.push('segments use ' + segUsed + ' min, the block says ' + w.main.minutesUsed);
    const fin = finisherOf(sel), fins = segs.filter(s => s.finisher); // the cardio finisher (decision 17; 1.1.32)
    if (fin) {
      const fs = fins[0];
      if (fins.length !== 1 || segs[segs.length - 1] !== fs) v.push('the cardio finisher is not the last segment of the main block');
      else {
        const row = findRow(library, fs.items[0].name);
        if (fs.kind !== 'cardio' || fs.type !== w.main.types[0]) v.push('the cardio finisher is not the Cardio block of the session type');
        if (fs.minutesUsed + (fs.remainder || 0) !== fin) v.push('the cardio finisher holds ' + (fs.minutesUsed + (fs.remainder || 0)) + ' min, not ' + fin);
        if (!row || !row.focus.includes('cardio') || !row.types.includes(fs.type)) v.push('the cardio finisher row is not a Cardio-focus row of the session type'); // the Cardio focus pool as it is: four of its rows carry another pattern (the burpee, mountain climbers, the sled, kettlebell swing intervals)
        if (!w.main.finisher || w.main.finisher.minutes !== fin || w.main.finisher.name !== fs.items[0].name) v.push('the main block does not record the finisher as built');
      }
      if (sel.focus === 'cardio') v.push('a cardio finisher under the Cardio focus');
    } else if (fins.length) v.push('a cardio finisher the selection did not ask for');
    if (segs.length > 1 && segs.some(s => s.type !== segs[0].type) && !/, then /.test(w.header.type)) v.push('a mixed block without a mixed header');
    segs.forEach((s, si) => {
      const where = segs.length > 1 ? ' (segment ' + (si + 1) + ')' : '';
      if (s.kind === 'circuit' && s.rounds > TIMING.endurance.maxRounds) v.push('circuit of ' + s.rounds + ' rounds, above ' + TIMING.endurance.maxRounds + where);
      if (s.kind !== 'pairs') return;
      const cfg = TIMING[s.type] || TIMING.strength;
      s.items.forEach(i => { if (i.sets > cfg.maxRoundsPerPair) v.push('"' + i.name + '" has ' + i.sets + ' rounds, above ' + cfg.maxRoundsPerPair + where); });
      const byPair = {};
      s.items.forEach(i => { const m = /^([A-Z])([12])$/.exec(i.tag); if (m) (byPair[m[1]] = byPair[m[1]] || [])[+m[2] - 1] = findRow(library, i.name); });
      let prevRank = -1;
      Object.keys(byPair).sort().forEach(L => {
        const a = byPair[L][0], b = byPair[L][1];
        if (!a || !b) return;
        if (a.loadClass === 'barbell' && b.loadClass === 'barbell') v.push('pair ' + L + ' holds two barbell lifts' + where);
        if (wholeBodyLift(a) && wholeBodyLift(b)) v.push('pair ' + L + ' holds two whole-body compound lifts' + where);
        if (loadRank(a) > loadRank(b)) v.push('pair ' + L + ' puts the lighter load class first' + where);
        if (loadRank(a) < prevRank) v.push('pair ' + L + ' (' + a.loadClass + ') comes after a lighter pair' + where);
        prevRank = loadRank(a);
      });
      const barbell = s.items.filter(i => i.tag && (findRow(library, i.name) || {}).loadClass === 'barbell');
      barbell.forEach(i => { if (!/^1 min ramp-up, then /.test(i.text)) v.push('"' + i.name + '" has no ramp-up minute'); });
      s.items.forEach(i => { if (i.tag && /ramp-up/.test(i.text) && (findRow(library, i.name) || {}).loadClass !== 'barbell') v.push('"' + i.name + '" has a ramp-up minute but is not a barbell lift'); });
      if ((s.rampUpMinutes || 0) !== barbell.length) v.push('ramp-up minutes (' + (s.rampUpMinutes || 0) + ') do not match the ' + barbell.length + ' barbell lifts' + where);
      if (s.rounds * s.roundMinutes + (s.rampUpMinutes || 0) !== s.minutesUsed) v.push('rounds, round length and ramp-up do not make the minutes used' + where);
      if (s.type === 'strength') {
        if (s.items.length > 1 && (!s.items.some(i => /^A1$/.test(i.tag)) || !s.items.some(i => /^A2$/.test(i.tag)))) v.push('strength block has no A1/A2 pair' + where);
        if (s.roundMinutes !== TIMING.strength.roundMinutes) v.push('strength rounds are ' + s.roundMinutes + ' min, not ' + TIMING.strength.roundMinutes + where);
        s.items.forEach(i => { const row = findRow(library, i.name); if (row && row.types.includes('strength') && !/8–12|20–30 s|about 40 m/.test(i.text)) v.push('"' + i.name + '" is not dosed 8–12 reps, a hold or a distance'); });
        s.items.forEach(i => { if (i.tag && !new RegExp('rest ' + TIMING.strength.restSeconds + ' s$').test(i.text)) v.push('"' + i.name + '" does not rest ' + TIMING.strength.restSeconds + ' s'); });
      }
    });
    return v;
  }

  root.Engine = {
    APP_VERSION, SPEC_VERSION, TIMES, EQUIPMENT, MACHINES, MACHINE_LABELS, DEFAULT_MACHINES, FOCUS, TYPES, STATUSES, LOG_FIELDS, TIMING, TIME_ZONE,
    parseCSV, csvField, parseLibrary, findRow, rowAllowed, photosFor,
    blockMinutes, parseISO, isDate, addDays, mondayOf, dayIndex, todayIn, longDate,
    weeklyCount, lastTrained, focusCount,
    validateSelections, validateGoal, validateLogRow, checkLogRow, MIN_DONE_MIN, SHORTENED_MINUTES_FROM, serializeLog, parseLog,
    allowedExercises, buildWorkout, nearestFit, fitAlternatives, FitError, FILLER_CAP_MIN, FINISHER, finisherOf, maxFinisher, nearestFinisher, workoutText, audit, swapExercise, swapCandidates, wholeBodyLift, canPair, regionOf, regionsPair, groupOf, groupsPair, pairRule, loadRank,
    ENERGY, AREAS, SORENESS, PAIN, FOCUS_AREAS, validateCheckIn, checkInDecision, SAFETY_LINE,
    SESSION_FIELDS, FEELS, PAIN_REPORT_LINE, UNITS, easySteps, EASY_STEP_MIN, validateSessionRow, serializeSessions, parseSessions, sessionRowsFromWorkout, performedText, feelLabel, hasDetail, lastTime, bestPerExercise, bestText, rotationStart,
    performSteps, shownFrom, shownBefore, setsDone, lastSessionTemplate, templateCandidates,
    equipLabel, focusLabel, typeLabel
  };
})(typeof window !== 'undefined' ? window : this);
