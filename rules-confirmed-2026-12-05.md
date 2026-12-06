# The rules Stephen confirmed on 5 December 2026

This file is the record the comments in `engine.js` cite: the user's acceptance, in his own verdict column, of every rule the app relied on while it was marked [PROPOSED]. It is a copy of `governance/proposed-rules-2026-12-05.md` in the project's private repository, published here so the public app repository carries its own record (a point raised on 5 December 2026). A confirmation by the user is not a professional review: no qualified professional has reviewed these rules, the exercise library, the pictures or the descriptions, and the app says so on every workout.

---

# Proposed rules awaiting Stephen's confirmation, 5 December 2026 (review H-15)

The hostile review of 1.0.0 (H-15) pointed out that rules marked **[PROPOSED]** in `knowledge/workout-rules.md`, and cited as such in `engine.js`, ship in a version called complete. This is the one list of them. Each rule is in use now, as written; nothing here is a change. Stephen confirms, changes or strikes each one by filling the last column; a struck rule is removed from the build and its test with its own entry in the progress log. Until then every row stays [PROPOSED] in the rules file and in the code.

**Stephen's answer, 2026-12-05: "confirm"**, taken as confirming every row as written; the marks came off `workout-rules.md`, `engine.js` and `CLAUDE.md` the same day (app 1.1.13), and H-15 is closed. A rule can still be changed or struck later, with its own entry in the progress log.

How to answer: **confirm** (the rule stands as written and loses its [PROPOSED] mark), **change** (say what to; it is rebuilt and re-tested), or **strike** (it comes out). A figure to be timed in real sessions can be confirmed provisionally with "confirm, timing pending".

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 1 | Done, shortened and swapped count toward the weekly goal; skipped does not; a workout built but not logged does not | `workout-rules.md` §2; `engine.js` COUNTS_TOWARD_GOAL | 2026-10-04 | confirm (Stephen, 2026-12-05) |
| 2 | A basic gym has no cable station: cable rows appear only under Full gym | §4 | 2026-10-04 | confirm (Stephen, 2026-12-05) |
| 3 | Nearest-valid steps: Total body adds upper- and lower-body rows of the same type; a focus with fewer than two rows of the type adds endurance rows or switches to Endurance. From 1.1.11 the type step is offered on a card and applied only when he taps it | §4; `engine.js` allowedExercises | 2026-10-04, offered from 2026-12-05 | confirm (Stephen, 2026-12-05) |
| 4 | The rotation start: the day count since 2026-01-01 plus the logged workouts for the focus; from 0.7.0 the last session's rotation_start plus its exercises when a record exists | §8 | 2026-10-04 / 2026-11-12 | confirm (Stephen, 2026-12-05) |
| 5 | Pairing by movement pattern (push with pull, squat or lunge with hinge or bridge, upper with lower, two different core patterns); same-pattern pairs only when nothing else fits, and the workout says so | §8 pairing | 2026-10-04 | confirm (Stephen, 2026-12-05) |
| 6 | A pair never holds two barbell lifts or two whole-body compound lifts; a whole-body compound lift is a loaded row filed under Total body alone (six rows) | §8 exclusions; `engine.js` wholeBodyLift, canPair | 2026-11-12 (decision 2) | confirm (Stephen, 2026-12-05) |
| 7 | Order by load class: barbell pairs first, then weights, then bodyweight; the heavier row of a pair is A1 | §8 order | 2026-11-12 (decision 1) | confirm (Stephen, 2026-12-05) |
| 8 | Strength rounds are 4 minutes with 90 s rests at every session length; power rounds 3 minutes with 60 s rests under a 60-minute main block, 4 minutes with 90 s from 60 | §8; `engine.js` TIMING | 2026-11-12 (decisions 2, 22), to be timed | confirm (Stephen, 2026-12-05) |
| 9 | Each barbell lift takes one ramp-up minute inside the main block before its first set | §8 ramp-up | 2026-11-12 (decision 3), to be timed | confirm (Stephen, 2026-12-05) |
| 10 | At most 5 rounds per pair and 4 rounds per circuit | §8 caps | 2026-11-12 (decision 4) | confirm (Stephen, 2026-12-05) |
| 11 | Leftover minutes print as set-up and change-over, at most 3; from 1.1.10 a selection that would leave more is refused and the nearest shorter session that fills is offered | §8; `engine.js` FILLER_CAP_MIN | 2026-10-04 (0–3), enforced 2026-12-05 | confirm (Stephen, 2026-12-05) |
| 12 | Endurance circuits: 45 s work, 15 s change-over, 60 s rest after each round; 3 to 8 stations; 2 to 4 rounds; the smallest remainder wins, ties to 5 stations then more rounds | §8 endurance | 2026-10-04 / 2026-11-12 | confirm (Stephen, 2026-12-05) |
| 13 | Cardio: endurance steady for the block; strength 2 min hard + 1 min easy; power 20 s all-out + 100 s easy; leftover minutes easy at the end | §8 cardio | 2026-10-04 | confirm (Stephen, 2026-12-05) |
| 14 | Core in the cool-down: exactly the §3 minimum, as 45 s stations with 15 s change-overs, from the core endurance rows allowed for the equipment; rows flagged cooldown: no never appear there | §8 core | 2026-10-04 / 2026-11-12 (PF-13) | confirm (Stephen, 2026-12-05) |
| 15 | The fill: when a type's rows run out, the block continues with the next type (strength → power → endurance, wrapping), each type at most once, Endurance repeating a circuit of fresh rows first; a fill segment of pairs holds at least 2 rounds. From 1.1.11 the mix is offered on a card and applied only when he taps it | §8 the fill; `engine.js` fillMain | 2026-11-12 (decision 4), offered from 2026-12-05 | confirm (Stephen, 2026-12-05) |
| 16 | A template build (start from last time) spreads the rounds over every pair the time allows, at least 2 each, names an odd row out, records no rotation start | §8 version 2 additions; §10 | 2026-11-12 (decision 21) | confirm (Stephen, 2026-12-05) |
| 17 | The check-in: energy 1–5 and soreness per area; energy 2 or moderate soreness in an area the focus trains takes one round off every pair and circuit, never below 2, the freed minutes as easy movement; energy 1 or severe soreness offers rest | §9; `engine.js` checkInDecision, MIN_PAIR_ROUNDS | 2026-11-12 (decision 11), from the team's S4 rule | confirm (Stephen, 2026-12-05) |
| 18 | The areas a focus trains: Upper → upper and core; Lower → lower and core; Total → all three; Core → core; Cardio → lower and core (core added to every focus in 1.1.8, since every workout ends with core) | §9; `engine.js` FOCUS_AREAS | 2026-11-12, core added 2026-12-05 | confirm (Stephen, 2026-12-05) |
| 19 | Pain or injury answered "yes" in the check-in builds nothing and says to stop and see a professional, whatever else was answered | §9; `engine.js` PAIN | 2026-12-05 (1.1.9) | confirm (Stephen, 2026-12-05) |
| 20 | The session record holds the main-block exercises only, one row each, with what he did, the check-in answers and the rotation start; rows link to entries by id, and by date in order after an import | §10; `source-note.md` | 2026-11-12 | confirm (Stephen, 2026-12-05) |
| 21 | Bests compare loads in kg and show his unit; a timed station he lets run counts as a set done; from 1.1.2 a set counts once, by its step | §10; `engine.js` bestPerExercise, setsDone | 2026-11-12 / 2026-12-05 | confirm (Stephen, 2026-12-05) |
| 22 | A skipped entry has no minutes and writes no exercise rows; a shortened entry's minutes are fewer than selected; actual minutes are at most 300; an entry is never dated after today | §2 statuses; `engine.js` checkLogRow | 2026-12-05 (1.1.3, 1.1.4) | confirm (Stephen, 2026-12-05) |
| 23 | An imported file is taken whole or not at all; identical lines are named and kept; exercise rows of entries the file does not hold are removed, with Undo | `source-note.md`; `engine.js` parseLog | 2026-12-05 (1.1.4) | confirm (Stephen, 2026-12-05) |
| 24 | The weekly goal is optional: asked once on first open, skippable, settable later; the strip says "goal met" and "+N" over it | §1 row 0 | 2026-12-05 (1.1.5), replacing "no default: the app asks until he sets it" (confirmed 2026-10-04) | confirm (Stephen, 2026-12-05) |
| 25 | The pictures are stored for offline use only after he says so; a picture that does not show its row's description is withdrawn until regenerated | §6 item 13 | 2026-12-05 (1.1.6, 1.1.12) | confirm (Stephen, 2026-12-05) |
| 26 | The standing safety line, on every workout and every step: "Not medical advice: the exercises are team-written and not professionally reviewed. Stop if you feel sharp pain, and see a professional." | §6 item 14; `engine.js` SAFETY_LINE | 2026-12-05 (1.1.9), restoring the line removed at 0.8.2 | confirm (Stephen, 2026-12-05) |

Not on this list because they are confirmed: §1 the selections, §3 the block minutes and the core finish, §4 the equipment definitions and the machine ticks, §5 the type meanings, §7 loads (never a weight), the week in local time (decision 9), "last trained" and the weekly count.

## The evening's additions: confirmed with the recommendations, 2026-12-05

Stephen's answer to the six decisions put to him the same evening, after the team's second review of 1.1.12 (`governance/hostile-review-stephen-1.1.12-2026-12.md`): **"Confirm all six, go with your recommendations."** Rows 27 and 28 were in use as [PROPOSED] when he answered. Rows 29 to 32 were built after the answer, to the recommended design, so what he confirmed is the design; the behaviour on his phone stays his to judge, and a change or a strike gets its own entry in the progress log, as above. A user's confirmation is not a professional review.

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 27 | A rest day offered can be logged: the rest card carries "Log today as skipped: rest day", writing a skipped entry for today with the reason; it counts nothing | `workout-rules.md` §9 | 2026-12-05 (1.1.20) | confirm, with the recommendation (Stephen, 2026-12-05, evening) |
| 28 | Build another asks first ("Replace this workout? It has not been logged, and a replaced workout can no longer be logged"); decision 19 is otherwise unchanged | §6 item 9 | 2026-12-05 (1.1.21) | confirm, with the recommendation (Stephen, 2026-12-05, evening) |
| 29 | No repeated movement pattern in the main block while the pool offers another; when the ramp-up minutes cut a pair, the pair dropped is the one whose patterns the block already shows | §8, additions of the evening of 2026-12-05; `engine.js` formPairs, trimPairs | 2026-12-05 (1.1.22) | confirm, with the recommendation (Stephen, 2026-12-05, evening) |
| 30 | The inverted row under a sturdy table stays allowed under Dumbbells only and Bodyweight only, as §4 has said since 2026-11-12; a step can be skipped on the phone | §4 | unchanged | keep §4 as it stands (Stephen, 2026-12-05, evening, with the recommendation) |
| 31 | Every adaptation line names the rule it applies; a reduced workout can be built unreduced at his tap, with the check-in still noted on the card and in the record | §6 item 1, §9 | 2026-12-05 (1.1.23, 1.1.24) | confirm, with the recommendation (Stephen, 2026-12-05, evening) |
| 32 | The fit card also lists the focuses and the types that build as asked at the same time, as chips that set the selection for his own Build; a swap may cross load classes except barbell, whose ramp-up minute would break the sum | §6 item 15; §8 swap (decision 5) | 2026-12-05 (1.1.25, 1.1.28) | confirm, with the recommendation (Stephen, 2026-12-05, evening) |

## 6 December 2026: rows 33 and 34 confirmed

Stephen's answer to the two decisions put to him on 2026-12-06, row 33 and the Lower body pairing as §8 words it: **"Confirm both, go with your recommendations."** Row 33 is confirmed as written. The Lower body pairing is built in 1.1.29 as §8 has worded it since 2026-10-04 (a squat or lunge with a hinge; the library has no bridge pattern); the team's home for the `jump` and `isolation` rows is row 34, which he confirmed later the same day: **"Confirm row 34, leave the library gap."** The gap is the one the measurement showed (no hinge row of the power type but the kettlebell swing; no bodyweight hinge row of the strength type), recorded in `knowledge/source-note.md`; each affected card says so, and no row is added without his approval.

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 33 | A Total body pair takes an upper with a lower (§8, pairing). The region is read from `focus`: upper; lower; whole-body for a row filed under Total body with neither, which pairs with either. Two rows of one region pair only when no row of the other region and no whole-body row is left, and the first line says so. Three pairings are tried (the other region first, then the whole-body rows; any compliant row in rotation order; the pattern rule alone) and judged after the ramp-up trim: working minutes, then one-region pairs, then distinct patterns | §8 pairing (Regions) | 2026-12-06 (1.1.27) | confirm (Stephen, 2026-12-06: "Confirm both, go with your recommendations") |
| 34 | A Lower body pair takes a squat or lunge with a hinge (§8, pairing, as worded on 2026-10-04 and confirmed; the library has no bridge pattern). Where §8 is silent: a `jump` row counts with the squat and the lunge, because every jump in the library loads and lands through a squat or a lunge; an `isolation` row (the calf raises, the leg curl, the leg extension, the hip machines, the banded lateral walk) pairs with either side. Two rows of one side pair only when no row of the other side and no isolation row is left, and the first line says so; the three pairings and the judgement of row 33 apply; a swap keeps a compliant pair compliant | §8 pairing (Sides) | 2026-12-06 (1.1.29) | confirm (Stephen, 2026-12-06: "Confirm row 34, leave the library gap") |

## 6 December 2026, evening: the core block re-placed (1.1.31)

Stephen's instruction from use: **"move the core movements to before the cool down and stretching section in the workouts. Stretching and cool down always last."** Built as 1.1.31: the core is a block of its own after the main block, with the minutes it had as the minimum inside the cool-down (row 14 above: the stations and the rows are unchanged); the cool-down is stretching only and always last. No figure changed; §3 of `knowledge/workout-rules.md` says so. Decision 24 of 2026-11-12 (the core on every workout, the 15-minute session included) stands in that respect; its placement is superseded. The rows flagged `cooldown: no` stay out of the core block, the team's reading of the instruction as a move and not a change of pool.

## 6 December 2026, evening: the cardio finisher (1.1.32), row 35 confirmed (1.1.33)

On the list of open items Stephen gave decision 17 its minutes: **"10 mins with the option to extend."** Built as 1.1.32 with the team's details of the option, row 35 of `governance/proposed-rules-2026-12-05.md`, which he confirmed the same evening ("1 - confirm"), choosing the build-stage reading of the option to extend, as built ("2 - Option to extend during build stage"); extending while performing is not built and not asked for. 1.1.33 makes the comments in `engine.js` say so:

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 35 | The cardio finisher: off unless he taps it; 10 minutes, or 5 more at a tap, never below 10; the last segment of the main block, so the fill gets the rest and the sum holds; the Cardio block of the session's type with its modality by rotation from the Cardio focus's rows allowed, not one the fill used, swappable; its easy finish is part of the finisher, not change-over; hidden under the Cardio focus; the main block keeps at least 5 minutes for the fill, which must still fill within the 3-minute cap or the build is refused with the largest finisher that fits, or none, offered; the check-in's reduction leaves the finisher as chosen; a template's cardio row becomes its modality; its row enters the session record. Alternative not built: extending at perform time ("5 more minutes" at the finisher's end) | §8 cardio finisher (decision 17) | 2026-12-06 (1.1.32), on Stephen's minutes of the same day | confirm (Stephen, 2026-12-06: "1 - confirm"; "2 - Option to extend during build stage") |

## 6 December 2026, night: a done entry took at least 15 minutes (1.1.34), Stephen's own rule

On the team's N-08 (the import and the recorded card accepted a done entry of 1 minute) Stephen gave the rule himself: **"a workout needs to be a min of 15 minutes to be able as counted as done."** Built as 1.1.34 in `checkLogRow`, so the recorded card, History, the offline card and the import refuse a done entry with fewer minutes, with the reason; a done entry with no minutes is still accepted (he may not time it). Swapped and shortened are unchanged: whether the floor applies to swapped, and whether a shortened entry needs its minutes, are his to say. It is his rule, so it enters `knowledge/workout-rules.md` §2 as confirmed, not [PROPOSED].

## 6 December 2026, night: the pain report (1.1.37), row 36 [PROPOSED]

On the team's N-03 Stephen asked for the option: **"add an option to report pain if felt during an exercise … but not be a mandatory selection. Perhaps add an option alongside the 'how was it' question and have it logged on the csv."** Built as 1.1.37 with the team's details below; his second sentence, "If pain is reported change workout to avoid similar exercises", he put to the team for comment ("Comment on whether this is a good idea and worth changing at this point of the process"), and the team's comment is in `governance/team-review-status-2026-12-06.md` §4: the report, yes; the automatic avoidance, no, because what counts as similar is a clinical judgement no source in `knowledge/` gives and the app never reads pain as a diagnosis. The workout is not changed by a report.

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 36 | The pain report: a fourth choice, Pain, beside Easy, Right and Too hard on every set and station step of Start the workout, never required, cleared by a second tap like the others; the step then shows a line that repeats the standing advice (stop if it is sharp, and see a professional) and names the choices he already has (skip this exercise; stop and log); the record keeps it in `feel` as `pain`, shown as "pain reported" in History and in "last time" under that exercise on later builds, and the log row's note names the exercise ("pain reported: <exercise>"); the workout on screen is not changed and no later build avoids anything on its own | `engine.js` FEELS, PAIN_REPORT_LINE, validateSessionRow, performedText; `index.html` renderPerform, record | 1.1.37 | [PROPOSED] |

## 6 December 2026, night: the 15-minute floor on a swapped entry (1.1.38), Stephen's "yes"

Asked whether the floor of 1.1.34 also applies to a swapped entry, Stephen answered **"yes"** (his third answer of the night). Built as 1.1.38 in `checkLogRow`: a swapped entry whose minutes are given has at least 15, since it counts toward the goal like a done one; with fewer, the recorded card, History, the offline card and the import refuse it and say to log it as shortened, or as skipped if it did not happen. A swapped entry with no minutes given is unchanged. His rule, so confirmed, not [PROPOSED].

## 6 December 2026, night: a shortened entry carries its minutes (1.1.39), Stephen's "yes"

Asked whether a shortened entry must carry its minutes, Stephen answered **"yes"** (the same answer as for swapped). Built as 1.1.39: the Shortened tap opens a form that asks how many minutes he did, fewer than selected, and records nothing until he saves; the card for a workout done without the app has a minutes field, needed when it is logged as shortened; the correction and the import refuse a shortened entry with no minutes when it is dated from 6 December 2026 on. **Assumption, stated:** the rule applies to entries dated from the day he gave it (`SHORTENED_MINUTES_FROM` in `engine.js`), so his one earlier shortened entry (16 October 2026, logged without minutes) stays as it is and still imports; if he wants the rule on every entry, that entry needs its minutes or becomes skipped. His rule, so confirmed, not [PROPOSED]; the starting date is the team's reading.

## 6 December 2026, later that night: row 36 confirmed (1.1.40)

Row 36 (the pain report's details, above) was explained again in plainer words at Stephen's request, and he answered **"good as it stands now"**: row 36 is confirmed as written, so every rule in this record is confirmed again. 1.1.40 makes the comments in `engine.js` say so; nothing else changed. The same answer, "good as it stands now", on the team's proposed addition A-5 (list each exercise's rounds before and after under the check-in line) means it stays as it is, not built. The 15-minute floor's starting date for the shortened rule (1.1.39) he accepted: "ok".

## 6 December 2026, later that night: a shorter session instead of the easy movement (1.1.41), row 37a [PROPOSED]

On the team's N-09 (a check-in reduction can leave up to 25 minutes of "easy movement" on one timer, outside the 3-minute cap) Stephen asked for a suggestion, read it, and answered **"build both parts"**. Part 1 is 1.1.41; the team's details are row 37a below, [PROPOSED] until his verdict. Part 2, the easy movement in timed steps of at most 5 minutes, follows as 1.1.42 (row 37b).

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 37a | When the check-in's reduction frees more minutes than the 3-minute cap, the reduced card offers, beside "Build it unreduced", a third button: "Build the N-minute workout instead", N being the selected time less the freed minutes, rounded down to 5 and never below 15 (no offer if that leaves nothing). At his tap the selected time changes to N and the session is built at N with the rounds as built, not reduced again; the first line says the reduction was taken as a shorter session at his tap, N minutes instead of the time selected (rule §9); the check-in stays on the card and in the record; the card then offers "Build the T-minute workout again", back to the selected time, reduced; Build another keeps the shorter session; the log row's note reads "shorter session instead of the reduction: N of T min; <reason>". He decides; nothing changes without his tap | `engine.js` buildWorkout (shorterTime, shorterFrom); `index.html` renderResult, buildNow, record | 1.1.41 | [PROPOSED] |

## 6 December 2026, later that night: the easy movement in short steps (1.1.42), row 37b [PROPOSED]

Part 2 of the team's N-09 suggestion, at Stephen's word "build both parts". Row 37a and 37b together are row 37; both wait for his verdict.

| # | Rule, as built | Where it lives | Since | Your verdict |
|---|---|---|---|---|
| 37b | The easy movement a reduction leaves (the minutes freed, printed at the end of the main block) is timed in steps of at most 5 minutes, split as evenly as possible (26 minutes: 5, 5, 4, 4, 4, 4; 25: five of 5), each named "Easy movement k of n" with the standing wording (walk, cycle easy or stretch), never one long timer; the card's line says how many steps; the minutes still sum to what the reduction freed, so the session's sum holds | `engine.js` easySteps, performSteps, the main block's tail | 1.1.42 | [PROPOSED] |

## 6 December 2026, last of the night: row 37 confirmed (1.1.43); the finisher stays inside the selected time

Stephen answered **"1 - confirm"** on row 37 (37a, the shorter session offered when the reduction frees more than the cap; 37b, the easy movement in steps of at most 5 minutes), so rows 37a and 37b are confirmed as written and every rule in this record is confirmed again; 1.1.43 makes the comments in `engine.js` say so and changes nothing else. Asked whether the cardio finisher's minutes are inside the total or above it, and told they are inside, taken from the main block (row 35), he answered **"2 - keep it inside the selected time"**: row 35 stands as built, and no add-on is built.
