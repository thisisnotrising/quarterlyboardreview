/* ==========================================================================
   data.js  —  THE ONLY FILE YOU EDIT EACH QUARTER (plus the images, if they change)
   --------------------------------------------------------------------------
   Everything on the Board Snapshot page comes from this file. Nothing here is
   calculated: these are the raw numbers you read off Substack (and your trackers).
   calc.js turns them into percentages, rates and verdicts; render.js draws them.

   HOW TO READ THIS FILE (for a first-time coder)
   - "//" starts a comment: a note to humans. The computer ignores it.
   - Text goes in "quotes". Numbers go bare:  931   4.31   0
   - A list is [ ... , ... ] and an item with named parts is { name: value, ... }
   - Every line ends with a comma except the last one in its group.
   - If you break something, the page goes blank and the browser console (F12)
     says which line. Undo your last change and it comes back.
   ========================================================================== */

window.BOARD_DATA = {

  /* ---------------------------------------------------------------------
     1. STAMP — bump these two every time you refresh the page
     --------------------------------------------------------------------- */
  meta: {
    reportTitle: "Board Report",   // shown in the browser tab
    quarterLabel: "Q4 2026",                     // also used by the archive page
    asOf: "2026-12-20",   // must equal the LAST date in "series" below (the page checks this). Pulled Dec 20 at about 10am, so today is a partial day.
    version: "v2.10",     // v2.0 = first Q4 build (new System Health rule, see section 9) · v2.1 = Q4 community quotes · v2.2 = quote swap · v2.3 = Oct 18 data refresh · v2.4 = Oct 22 data refresh · v2.5 = Oct 25 refresh (prepared, never uploaded) · v2.6 = Nov 7 data refresh + recommendation blurbs + milestone target set by stage pace (option C) · v2.7 = Nov 18 data refresh + off-season (Stackhunting paused Nov 1 – Jan 4) · v2.8 = Dec 14 data refresh (Substack re-sorted its source history; see section 5) · v2.9 = Dec 17 data refresh · v2.10 = Dec 20 data refresh
    publication: "Hi, Human",
    site: "thisisnotrising.org",
    motto: "Human in control. Not human in the loop."
  },

  /* ---------------------------------------------------------------------
     2. SUBSCRIBER HISTORY — the line chart, and the "Total subscribers" KPI
     WHERE: Substack > Home > "Total subscribers" chart (Overview).
     Clerk's Rule: the Overview chart is used ONLY for total counts on given dates.
     Add one [ "YYYY-MM-DD", count ] line at the bottom each refresh.
     --------------------------------------------------------------------- */
  series: [
    ["2025-08-08", 20],  ["2025-09-15", 42],  ["2025-10-16", 55],  ["2025-11-15", 78],
    ["2025-12-12", 99],  ["2026-01-10", 112], ["2026-01-24", 122], ["2026-02-07", 140],
    ["2026-02-14", 155], ["2026-02-28", 215], ["2026-03-12", 301], ["2026-03-25", 400],
    ["2026-04-01", 466], ["2026-04-20", 520], ["2026-05-10", 564], ["2026-05-25", 590],
    ["2026-06-20", 610], ["2026-06-30", 627], ["2026-07-14", 683], ["2026-08-03", 746],
    ["2026-08-19", 803], ["2026-08-30", 841], ["2026-09-10", 890], ["2026-09-22", 926],
    ["2026-09-23", 931], ["2026-09-25", 939], ["2026-09-28", 948], ["2026-09-30", 949], ["2026-10-01", 953],
    ["2026-10-03", 973], ["2026-10-04", 978], ["2026-10-05", 989], ["2026-10-07", 1013], ["2026-10-08", 1024], ["2026-10-09", 1033],
    ["2026-10-10", 1034], ["2026-10-11", 1039], ["2026-10-12", 1044], ["2026-10-13", 1048], ["2026-10-14", 1050],
    ["2026-10-15", 1053], ["2026-10-16", 1061], ["2026-10-17", 1065], ["2026-10-18", 1067], ["2026-10-19", 1067],
    ["2026-10-20", 1069], ["2026-10-21", 1071],
    ["2026-10-22", 1073],   // v2.4 read 1,072 mid-day; the day closed at 1,073 (corrected Nov 7, Clerk's Rule: a partial-day read is replaced by the closed day)
    /* Nov 7 pull: daily closing counts from the Overview chart, Oct 23 -> Nov 7 (Nov 7 is a partial day). */
    ["2026-10-23", 1079], ["2026-10-24", 1080], ["2026-10-25", 1083], ["2026-10-26", 1083], ["2026-10-27", 1087],
    ["2026-10-28", 1088], ["2026-10-29", 1090], ["2026-10-30", 1092], ["2026-10-31", 1092], ["2026-11-01", 1092],
    ["2026-11-02", 1096], ["2026-11-03", 1096], ["2026-11-04", 1098], ["2026-11-05", 1097], ["2026-11-06", 1101],
    ["2026-11-07", 1103],   // v2.6 read 1,102 mid-day; the day closed at 1,103 (corrected Nov 18)
    /* Nov 18 pull: daily closing counts, Nov 8 -> Nov 18 (Nov 18 is a partial day). */
    ["2026-11-08", 1102], ["2026-11-09", 1106], ["2026-11-10", 1109], ["2026-11-11", 1108], ["2026-11-12", 1109],
    ["2026-11-13", 1111], ["2026-11-14", 1113], ["2026-11-15", 1115], ["2026-11-16", 1122], ["2026-11-17", 1124],
    ["2026-11-18", 1128],   // v2.7 read 1,127 mid-day; the day closed at 1,128 (corrected Dec 14)
    /* Dec 14 pull: daily closing counts, Nov 19 -> Dec 14 (Dec 14 is a partial day). Read from the same data feed that draws the
       Overview chart (/api/v1/publication/stats/emails/timeseries); its Nov 10 -> Nov 17 values match the counts above exactly. */
    ["2026-11-19", 1127], ["2026-11-20", 1128], ["2026-11-21", 1128], ["2026-11-22", 1131], ["2026-11-23", 1133],
    ["2026-11-24", 1135], ["2026-11-25", 1139], ["2026-11-26", 1139], ["2026-11-27", 1140], ["2026-11-28", 1143],
    ["2026-11-29", 1146], ["2026-11-30", 1150], ["2026-12-01", 1152], ["2026-12-02", 1152], ["2026-12-03", 1153],
    ["2026-12-04", 1154], ["2026-12-05", 1154], ["2026-12-06", 1155], ["2026-12-07", 1154], ["2026-12-08", 1155],
    ["2026-12-09", 1157], ["2026-12-10", 1161], ["2026-12-11", 1166], ["2026-12-12", 1168], ["2026-12-13", 1169],
    ["2026-12-14", 1167],   // v2.8 read 1,168 mid-day; the day closed at 1,167 (corrected Dec 17)
    /* Dec 17 pull: daily closing counts, Dec 15 -> Dec 17 (Dec 17 is a partial day). Same feed; its Dec 8 -> Dec 13 values match the counts above exactly. */
    ["2026-12-15", 1168], ["2026-12-16", 1172],
    ["2026-12-17", 1173],   // v2.9 read 1,172 mid-day; the day closed at 1,173 (corrected Dec 20)
    /* Dec 20 pull: daily closing counts, Dec 18 -> Dec 20 (Dec 20 is a partial day). Same feed; its Dec 8 -> Dec 16 values match the counts above exactly. */
    ["2026-12-18", 1173], ["2026-12-19", 1179], ["2026-12-20", 1180]
  ],

  /* ---------------------------------------------------------------------
     3. LAUNCH BASELINES — locked on the day recorded, never edited (Clerk's Rules)
     --------------------------------------------------------------------- */
  launch: {
    date: "2026-01-25",            // "engine launch" (Nebula) — the dashed line on the chart
    baselineDate: "2026-01-24",    // last day BEFORE launch; its count in "series" is the baseline (122)
    /* (the old pre-launch pace was removed: the page now compares growth with an external benchmark instead, see externalBenchmark below) */
  },

  /* Year-to-date growth starts at the first EXACT 2026 count in "series" (Jan 10 = 112). We never invent a Jan 1 count. */
  ytd: { startDate: "2026-01-10" },

  /* PERCENT-VARIANCE COLOURS: a rate is green if it is within 30% below its table's overall rate,
     yellow if 30-60% below, red if worse. Change the two numbers here to change every table at once. */
  conversionBands: { green: 30, yellow: 60 },

  /* EXTERNAL BENCHMARK for newsletters around 1,000 subscribers. Read this honestly: it is a practitioner rule of thumb
     (1-5% net growth per month), NOT a peer-reviewed study or a Substack-published statistic. We compare against the TOP (5%). */
  externalBenchmark: {
    monthlyGrowthLowPct: 1, monthlyGrowthHighPct: 5,
    source: "ClickMinded, Newsletter Statistics (2026)", url: "https://www.clickminded.com/newsletter-statistics/",
    note: "Practitioner heuristic for small newsletters, not a primary study. Treat as a rough yardstick."
  },

  /* NOV 18 2026 DECISION (Kathi): headline "Average new subscribers" and the quarter cards stay on CALENDAR days, off-season
     included, "because that's how everyone else measures their growth". Only System Health and the milestone use Stackhunting days. */
  /* ---------------------------------------------------------------------
     4. (removed) "Average new subscribers / day" is now worked out in calc.js from
        current.newSubs (section 6 below) divided by the calendar days from the quarter's
        start to the as-of date. There is nothing to type in for it.
     --------------------------------------------------------------------- */

  /* ---------------------------------------------------------------------
     5. SINCE-LAUNCH CHANNEL TABLE
     WHERE: Substack > Analytics > Sources, custom range = launch date -> today.
       "subs"  = New subscribers tab (the official attribution record)
       "views" and "users" = Stats > Traffic tab, same date range (n/a where Substack doesn't report)
     Put the biggest row first: it gets the highlight.
     "restack: true" marks the rows that count as "Notes + profile page" in the callout.
     --------------------------------------------------------------------- */
  /* Pulled Dec 20, range Jan 25 -> Dec 20. Rows add up to Substack's own total (1,261 = 1,068 / 84.69%; check: Direct to App 164 / 13.01% = 1,261).
     (Previous pulls: Dec 17 1,251 · Dec 14 1,245 · Nov 18 1,183 · Nov 7 1,142 · Oct 22 1,095.) Views/users and the Substack app's 57 free subs = Stats > Traffic, same range.
     SUBSTACK RE-SORTED ITS SOURCE HISTORY between Nov 18 and Dec 14. The same Jan 25 -> Nov 18 window that read 1,183 on Nov 18
     now reads 1,181, split differently: Notes 589 (was 597), Other 152 (was 185), Recommendations 92 (was 87), Profile discovery 107 (was 105),
     Trackbacks 4 (was 8), Email 6 (was 1), plus NEW rows carved out mostly from "Other": Notifications 26, Direct messages 6, Explore 2, Search 2,
     and "Share" (links made with Substack's share button). This table always shows Substack's current figures for the whole window,
     so the shifts land here; locked baselines elsewhere are untouched.
     NEW ROWS follow the Nov 7 precedent: each new source gets its own row, NOT marked restack. Kathi confirmed Dec 14 (67%; counting
     Notifications, Direct messages, Explore and Search as restack rows would have read 70%). The Q4 table below does the same (moreSources).
     Restack rows (unchanged definition): Notes, Profile discovery, substack.com other = Other (164) minus Substack app (57) = 107 (unchanged Dec 20). */
  sinceLaunch: {
    rows: [
      { name: "Notes",                    views: null,   users: null,  subs: 622, restack: true },
      { name: "Direct to app",            views: 10491,  users: 4695,  subs: 164 },
      { name: "Profile discovery",        views: null,   users: null,  subs: 114, restack: true },
      { name: "substack.com (other)",     views: null,   users: null,  subs: 107, restack: true },   // = Sources "Other" (163) minus "Substack app" (56)
      { name: "Recommendations",          views: null,   users: null,  subs: 105 },
      { name: "Substack app",             views: 17313,  users: 5670,  subs: 57 },
      { name: "Substack notifications",   views: null,   users: null,  subs: 28 },    // NEW Dec 14 (split out of "Other" by Substack)
      { name: "Direct",                   views: 10072,  users: 3716,  subs: 15 },
      { name: "Email",                    views: 456,    users: 329,   subs: 6 },     // Sources calls it "Email clicks"
      { name: "Substack direct messages", views: null,   users: null,  subs: 6 },     // NEW Dec 14
      { name: "Substack onboarding",      views: null,   users: null,  subs: 5 },
      { name: "Substack live video",      views: null,   users: null,  subs: 5 },
      { name: "Substack explore",         views: null,   users: null,  subs: 5 },     // NEW Dec 14
      { name: "Substack trackbacks",      views: null,   users: null,  subs: 4 },
      { name: "Substack chat",            views: null,   users: null,  subs: 4 },
      { name: "Share links",              views: 120,    users: 80,    subs: 3 },     // NEW Dec 14: Sources "Share" (links made with Substack's share button)
      { name: "Substack search",          views: null,   users: null,  subs: 3 },     // NEW Dec 14
      { name: "Substack leaderboards",    views: null,   users: null,  subs: 3 },
      { name: "google.com",               views: 48,     users: 40,    subs: 2 },
      { name: "facebook.com",             views: 215,    users: 143,   subs: 1 },     // NEW row Dec 14 (first Facebook subscriber)
      { name: "linkedin.com",             views: 62,     users: 50,    subs: 1 },
      { name: "instagram.com",            views: 92,     users: 69,    subs: 1 }
    ]
  },

  /* ---------------------------------------------------------------------
     6. QUARTERS
     "closedQuarters" = quarters that are finished. Their numbers are locked history.
     activeDays = days you were actually publishing.
     "current" = the quarter this report is about (it gets the ● marker and the detailed tables).
     NEXT QUARTER: move the finished quarter into closedQuarters (with its final newSubs and activeDays)
     and describe the new quarter in "current".
     --------------------------------------------------------------------- */
  closedQuarters: [
    { key: "Q1", season: "SEED · JAN – MAR",    newSubs: 248, activeDays: 66 },
    { key: "Q2", season: "ROOTS · APR – JUN",   newSubs: 339, activeDays: 75 },
    /* Q3 LOCKED as published in the Q3 report (Oct 1, v1.6): 398 new subs over 88 active days (Jul 1 -> Oct 1, minus Sep 7-11).
       Clerk's Rule: baselines are never edited, even though Substack has since re-attributed Jul 1 -> Oct 1 to 393. */
    { key: "Q3", season: "SPROUT · JUL – SEP",  newSubs: 398, activeDays: 88 }
  ],

  current: {
    key: "Q4",                            // shown wherever the page says "Q4"
    season: "BRANCH · OCT – DEC",         // stage order is locked: Seed > Roots > Sprout > Branch > Canopy
    start: "2026-10-01",
    end: "2026-12-31",                    // quarter length (92 days) feeds the monthly-growth formula
    startSubsDate: "2026-09-30",          // count on this date (from "series") = opening balance for the quarter (949)
    inactive: [],                          // no days off so far this quarter. Add ["YYYY-MM-DD", "YYYY-MM-DD"] pairs when you take any.
    /* NOTE: Oct 1 is counted in BOTH the locked Q3 figure (which ran to Oct 1) and here (Q4 = the calendar quarter).
       That is 3 subscribers. Kept on purpose: Q3 is locked, and Q4 should start on the quarter's first day. */
    newSubs: 306,                          // WHERE: Sources > custom Oct 1 -> Dec 20 > New subscribers: TOTAL = 271 / 88.56% = 306 (check: 28 / 9.15% = 306). Channel rows add to 308; Substack credits 2 people twice. Dec 17: 296 · Dec 14: 289

    /* Substack-network subscribers, split (Sources > New subscribers, Oct 1 -> Dec 20).
       Profile page = Profile discovery (30) + "Other" (35) minus Substack app (18) = 47, the same definition Q3 used.
       (Substack re-sorted its history since Nov 18: the Oct 1 -> Nov 18 window now reads 193 network subs, not 200. See section 5.) */
    network: {
      visitors: 1435,                      // Sources > Unique visitors tab > "Substack" total
      subsFromSources: 271,                // Sources > New subscribers tab > "Substack" row. The page checks that the split below adds up to this.
      notes: 136,
      profilePage: 47,                     // = Profile discovery (30) + Sources "Other" (35) - Traffic "substack app" free signups (18)
      recommendations: 53,
      substackApp: 18,
      liveStream: 0,
      trackbacksOnboarding: 6,             // trackbacks (1) + onboarding (2) + chat (2) + leaderboards (1). Chat and Leaderboards stay folded in here (Nov 18 precedent)
      /* NEW SUBSTACK SOURCES, each on its own row (Kathi, Dec 14). Substack split these out of "Other" between Nov 18 and Dec 14.
         To add another one later: copy a line, change the name and the number. The page adds these into the network total
         and checks the whole split still equals subsFromSources above. */
      moreSources: [
        { name: "Substack explore",         subs: 5 },
        { name: "Substack notifications",   subs: 4 },
        { name: "Substack direct messages", subs: 1 },
        { name: "Substack search",          subs: 1 }
      ]
    },
    directToApp: { visitors: 1181, subs: 28 },
    direct:      { visitors: 473,  subs: 6 },
    external:    { visitors: 267,  subs: 3 }   // email clicks (102) + facebook (70, 1 sub) + instagram (30) + share links (23, 1 sub) + linkedin (16, 1 sub) + google (9)
                                               // + nebularising.media (6) + thisisnotrising.org (5) + brave (2) + linktree (2) + chatgpt (1) + stackmas.aiblewmymind.com (1, new Dec 20)
  },

  offSeason: {
    start: "2026-11-01",
    resume: "2027-01-04",
    milestoneMode: "offClock",               // CHOSEN Nov 18 (Kathi): "offClock" = paused days off the clock, organic arrivals kept as a bonus.
                                             // (Alternatives built and rejected: "pause" = no verdict until resume · "project" = keep Feb 15 target)
    organicNewSubs: 145,                     // Sources total Nov 1 -> Dec 20 = 132 / 91.03% = 145 (check: 13 / 8.97% = 145). Dec 17: 135 · Dec 14: 128 · Nov 18: 61
                                             // (This window's channel rows add to 151. We use Substack's own total, same method every refresh; its totals don't add up exactly across windows.)
    engineMonth: { label: "October", newSubs: 158, days: 31 },   // Sources total Oct 1 -> Oct 31 = 143 / 90.51% = 158 (last full month of Stackhunting)
    stageNewSubsBefore: 116                  // Canopy's Stackhunting days: Sources total Oct 6 -> Oct 31 = 111 / 95.69% = 116
  },

  /* WHERE: Substack > Audience > Recommendations: "Substacks recommending you" */
  recommenders: 71,                // read Dec 20 (71 on Dec 17, 71 on Dec 14, 70 on Nov 18, 65 on Nov 7, 58 on Oct 22)
  recsPerPublicationHigh: 1.48,   // MANUAL: upper end of the "subscribers each" range = since-launch subscribers from recommendations (105, Growth sources) / recommenders (71) = 1.479
                                  // (the Recommendations page itself says 111 "came from recommendations" (110 on Dec 17); the report uses Growth sources, per Clerk's Rules)
                                  // Part of the jump from 87 is Substack's Dec re-sort: Jan 25 -> Nov 18 alone now reads 92 from recommendations.

  /* ---------------------------------------------------------------------
     7. NOTES — per-Note stats (open each Note's stats page; new subs from Sources > Notes expanded)
     Sorted automatically by restacks. Engagement and conversion are calculated.
     --------------------------------------------------------------------- */
  /* Q4 Notes (Oct 1 -> Oct 9). Restacks, likes, replies, impressions = each Note's own stats page, read Oct 10
     (impressions keep growing for a few days, so these are a snapshot). New subs = Sources > Notes (expanded), Oct 1 -> Oct 9.
     Included: every Note YOU published in Q4 that Sources credits with a subscriber (except one reply with 7 impressions),
     plus a Note by ANOTHER account about you that Sources credits with 5 subscribers. Its stats page is private to its author,
     so impressions are unknown: write impressions: null and the page shows n/a (and leaves it out of the table's overall rate).
     Left out: restacks of two posts ("There Are A Thousand Of Us." 4, NOT RISING Issue 3), which are posts, not Notes.
     NOT REFRESHED on the Oct 18, Oct 22 or Nov 7 pulls: this table is still the Oct 1->9 snapshot (the Notes channel is at 90 subs this quarter as of Nov 7). By Oct 17 the Notes channel had grown to
     63 subs total (see current.network.notes above) via many more Notes, including some with 2-3 subs each (a Community
     Tuesday note naming Dan Korus, two more Fast Four Fridays, a Culture Thursday astrology note, and a congratulations
     Note from another account on crossing 1,000 subscribers). Rebuilding this table to the same per-Note depth would mean
     opening ~10-15 individual Notes' own stats pages one at a time -- ask Kathi before doing that on a future refresh. */
  notes: [
    { name: "\"There's another way\" · Oct 2",        restacks: 21, likes: 63, replies: 5,  impressions: 663, subs: 7 },
    { name: "Fast Four Friday · Oct 2",              restacks: 19, likes: 40, replies: 11, impressions: 478, subs: 1 },
    { name: "\"There were a hundred of us\" · Oct 7",  restacks: 4,  likes: 43, replies: 7,  impressions: 414, subs: 3 },
    { name: "Group-chat note · Oct 2",               restacks: 1,  likes: 10, replies: 1,  impressions: 101, subs: 1 },
    { name: "Culture Thursdays · Oct 8",             restacks: 0,  likes: 5,  replies: 1,  impressions: 67,  subs: 1 },
    { name: "Neela 🌶️ (WorkmanShit®) on the Chief of Staff story · Oct 7", restacks: 2, likes: 35, replies: 3, impressions: null, subs: 5 }
  ],

  /* ---------------------------------------------------------------------
     8. IMPACT ON MISSION
     Feature lift comes from your Feature Lift Tracker (not from Substack Analytics).
     lift % = (gain / baseline). "counted: false" = left out of the median (with the reason).
     --------------------------------------------------------------------- */
  featureLift: {
    writers: [
      { name: "Jennifer Hong",      baseline: 640, gain: 16, counted: true },
      { name: "Paolo Nardi",        baseline: 58,  gain: 8,  counted: true },
      { name: "Casey Keen",         baseline: 215, gain: 12, counted: true },
      { name: "Mustard",            baseline: 426, gain: 23, counted: true },
      { name: "Joel L",             baseline: 420, gain: 19, counted: true },   // teaser baseline (Aug 26) -> 439 at the 1-week mark
      { name: "Constantinos",       baseline: 99,  gain: 8,  counted: true },   // pre-feature baseline (99, flat through Sep 6) -> 107 on Sep 16
      { name: "Andrew Barban",      baseline: 177, gain: 9,  counted: true },   // teaser baseline (Aug 9) -> 186 on Aug 26
      { name: "Jennifer Houle",     baseline: 630, gain: 15, counted: true },   // gross lift in the feature window (net is now -5)
      { name: "Dan Korus",          baseline: 349, gain: 37, counted: true },   // Issue 19: launch day Nov 8 (349) -> Nov 18 (386), raw 10-day gain. Kathi chose RAW (Nov 18);
                                                                                // includes his own Top 10 Voices feature (~Nov 16). Control-adjusted would be +32 (+9.2%).
      { name: "Rebe",               baseline: null, gain: null, counted: false, why: "baseline unrecoverable" }
    ],
    controlMultiple: "~10×",         // MANUAL: featured vs same-size control (Joel L vs Des Kennedy, first 24-72h)
    reach: "~29,000",                // MANUAL: combined subscribers of the 8 Stackhunters
    stackhunters: "8"
  },

  /* WHERE: reported to us directly by one Stackhunter (self-reported, not from Substack Analytics).
     Their own subscriber count on their first day of Stackhunting, and at the end of week 1.
     The page works out the gain and the % boost from these two numbers. */
  stackhunterBoost: {
    baseline: 292,          // their subscribers when Stackhunting began
    afterWeek1: 307,        // their subscribers after week 1
    paidSubsWeek1: 1,       // their first paid subscriber came in week 1
    subsNow: 352,           // their subscribers now (about 3 months in); gain = 352 - 292 = 60
    /* Comparison: +2.0% in a week, the known benchmark for a comparable writer (a publication this size) who is NOT Stackhunting (Feature Lift Tracker: 345 -> 352) */
    control: { start: 345, end: 352 }
  },

   // ---------------------------------------------------------------------
   // 8b. AMPLIFICATION VOLUME - the reach of the restack engine itself.
   // MANUAL, and an ESTIMATE, not a count. Fast Four Friday compiles every writer
   // restacked that week into one Note. Jan 25 -> Oct 9 = 37 Fridays; allowing for
   // skipped weeks, ~35 notes at 30-40 names each = ~1,200 slots. Unique writers =
   // that figure minus repeat appearances. The repeat rate has NOT been measured
   // against the full roster, so we publish the floor (700+), not the midpoint (~800).
   // Replace both with counted figures once the Friday notes are tallied.
   // ---------------------------------------------------------------------
   /* CLOSED OUT Nov 18 2026 for the season (Stackhunting paused Oct 31): Jan 25 -> Oct 31 = 40 Fridays; allowing the same skipped
      weeks as before, ~38 notes x ~35 names = ~1,330 slots -> published floor 1,300+. Writers scaled by the same repeat rate as
      the Oct 9 figure (700 of 1,200) -> ~775 -> published floor 750+. Still an ESTIMATE until the Friday notes are tallied. */
   amplification: {
      essays:  "1,300+",   // restacked posts across all Fast Four Friday Notes, Jan 25 -> Oct 31
      writers: "750+"      // unique writers behind them, repeat appearances removed
   },

  /* ---------------------------------------------------------------------
     9. SYSTEM HEALTH & CAPACITY — the S-curve model
     --------------------------------------------------------------------- */
  /* OCT 2026 DECISION (option C): K is now used ONLY for the expansion timeline (Progress to Expansion, the S-curve chart,
     Time before Phase 2). System Health is judged on PACE: new subscribers per active day in the current Fibonacci stage,
     compared with the previous (completed) stage, coloured by the same percent-variance rule as the tables (conversionBands). */
  capacity: {
    K: 10000,                                   // carrying capacity: chosen, not measured. Could not be fitted at the Oct 2026 checkpoint (no slowdown in the data yet)
    expansionPoint: 2500,                       // where a Stackhunter Desk gets added
    benchmarkLeg: { fromSubs: 377, toSubs: 610, days: 74 },   // Root -> Sprout leg: r = ln(610/377)/74 = 0.65%/day (locked). Used only for the Phase 2 timeline now.
    milestones: [233, 377, 610, 987, 1597],     // Fibonacci checkpoints
    /* Fibonacci milestone TARGET = "Nature's Date", the growth dashboard's own instrument: the date the S-curve says we'd reach
       the milestone from today's count at the healthy pace (r = 0.65%/day, K above). On-track range = target ± 7 days.
       Status compares it with the date we'd arrive at this quarter's pace (new subs per active day). Same bands as the dashboard:
       >14 days early = Far ahead · >7 early = Slightly ahead · within 7 = On track · up to 21 late = Slightly behind · later = Behind. */
    /* NOV 7 2026 DECISION (option C, Kathi): the target is no longer Nature's Date. It is now "stagePace": the day we'd reach the
       milestone at the previous stage's locked pace per active day, counted from the end of that stage. Same rule as System Health.
       Nature's Date assumed compounding (a rate that rises every day), which System Health retired in October.
       ("nature" still works if you ever want the old instrument back.) Same bands as above. */
    nextMilestone: { subs: 1597, targetDate: "stagePace", trackDays: 7 },

    /* OFF-SEASON — Stackhunting paused on purpose (Kathi, Nov 18 2026): stopped at the end of October, no restacking of other writers
       in November or December, Stackhunting Season resumes Jan 4. While asOf is inside [start, resume):
         - System Health is judged on Stackhunting days only (stage start -> day before "start").
         - The milestone card follows milestoneMode:
             "offClock" (CHOSEN) = the 64 paused days come off the clock like days off (target Feb 15 -> Apr 20); subscribers who
                                   arrive meanwhile are kept as a bonus, because Stackhunting gathers no leads during the pause.
                                   Arrival = organic pace until resume, then the stage's Stackhunting pace.
             "pause"   = no verdict; the card reads "Off-season" in brand grey.
             "project" = keeps the Feb 15 target as if Stackhunting had continued.
       AFTER JAN 4: revisit this block at the first January refresh (the pause stays off the clock; pace returns to Stackhunting days).
       Update organicNewSubs every refresh (Sources > custom start -> today > total = Substack row / its %). */

    /* STAGE PACE — the System Health instrument.
       previousStage is LOCKED (completed). Crossing dates come from the Overview chart; new subs from Sources (custom range = stage window).
       Branch: crossed 610 on Jun 21 (Jun 20 = 607, Jun 21 = 611) and 987 on Oct 5 (Oct 4 = 978, Oct 5 = 989).
       Window Jun 22 -> Oct 5 = 106 days, minus Sep 7-11 off = 101 active days. Sources total = 462. */
    previousStage: { name: "Branch", from: 610, to: 987, start: "2026-06-22", end: "2026-10-05", startSubs: 611, endSubs: 989, newSubs: 462, activeDays: 101 },
    /* currentStage: newSubs = Sources total from start -> as-of date. Update every refresh. */
    currentStage:  { name: "Canopy", from: 987, to: 1597, start: "2026-10-06", newSubs: 261, inactive: [] },   // Sources total Oct 6 -> Dec 20 = 238 / 91.19% = 261 (check: 24 / 9.2% = 261). Dec 17: 251 · Dec 14: 244 · Nov 18: 180
    fragmentDays: 14                            // a stage with fewer active days than this is a "fragment": shown, never alarmed (Clerk's Rule)
  },

  /* ---------------------------------------------------------------------
     10. MONTHLY GROWTH — which "month" the growth is divided across
     "quarter"  = divide by the length of the WHOLE quarter (92 days). The 13.8% you published on
                  Sep 22 was this same formula at 926 subscribers; it rises as the count grows.
     "elapsed"  = divide by days elapsed so far (87 days). Higher number, arguably truer mid-quarter.
     --------------------------------------------------------------------- */
  /* Q4 NOTE: 8 days into the quarter, "quarter" gives 2.5%/mo (the 8 days spread over 3 months, looks like a collapse)
     and "elapsed" gives 33.6%/mo (8 sprint days stretched to a month). Neither is a fair read this early.
     Kathi, Oct 10: show monthly ("elapsed"). */
  monthlyGrowthBasis: "elapsed",

  /* ---------------------------------------------------------------------
     10b. TRAJECTORY CHART — the month labels along the bottom.
     [ date, label, alignment ]. The last label (today) is added automatically.
     The height of the chart grows by itself once you pass 1,000 subscribers.
     --------------------------------------------------------------------- */
  chartXLabels: [
    ["2025-08-08", "Aug 2025", "start"],
    ["2025-12-12", "Dec", "middle"],
    ["2026-04-01", "Apr", "middle"]
  ],

  /* ---------------------------------------------------------------------
     11. WORDS — headlines, ledes, callouts. Numbers inside {{double braces}} are filled in
     by calc.js so the sentence can never disagree with the table above it.
     (Ask before changing wording: these are your published claims.)
     --------------------------------------------------------------------- */
  copy: {
    heroHeadline: "There's another way for voices to be heard without depending on the algorithm—and it's unapologetically human.",
    methodology: "Based on Hi, Human's 1-year growth data, analyzing growth levers to compile a repeatable and open-source community-building playbook for future <a href=\"https://claude.ai/artifact/8WVxXTnM9Q69n8gaMogvfb\" target=\"_blank\" rel=\"noopener\">Desk Chiefs</a>.",

    ytdHeadliner: "I used Notes to amplify others, and Notes became the main thing that amplified me.",
    trajectoryLede: "Hi, Human's subscriber count, with the restack engine launch marked.",
    sinceLaunchLede: "Where our {{sinceLaunch.total}} gross new subscribers have come from, cumulative since January.",
    sinceLaunchCallout: "<strong>Notes and the profile page together account for {{sinceLaunch.restackSharePct}}% of Hi, Human's subscribers since launch</strong> — {{sinceLaunch.restackSubs}} of {{sinceLaunch.total}}. Everything else combined, including the app, recommendations and outside links, makes up the remainder.",

    quarterlyHeadliner: "Community growth can happen without paid reach or capital. It just takes time and genuine connection.",
    conversionLede: "This quarter's {{current.newSubs}} new subscribers, by channel. Conversion = subscribers ÷ visitors. Share = portion of the quarter's new subscribers.",
    /* Oct 10 (Kathi): no trend commentary in Q4 while trends are still forming. An EMPTY callout ("") hides its panel. */
    conversionCallout: "", conversionCalloutWas: "<strong>Reading and restacking — Notes plus the profile page — drove {{current.readingRestack.subs}} of the quarter's subscribers, {{current.readingRestack.sharePct}}% of the total.</strong> It's also the most efficient channel: the Substack network converts visitors at {{current.network.conv}}%, off-platform traffic at {{current.offPlatform.convRound}}%.",
    conversionMethodology: "\"Substack network\" is the only bucket Substack lets us see traffic for in aggregate — it can't be split further into Notes vs. recommendations at the visitor level, only at the point someone subscribes. Shares total slightly over 100% — Substack credits a few subscribers to two sources.",
    spendBlockNetworkBody: "Of every 100 people who reached Hi, Human through Substack — restacks, the profile page, the app — about {{current.network.convRound}} subscribed. This is where all the effort goes, and it costs nothing but time and attention to run.",
    spendBlockOffBody: "Direct links, email, social media (LinkedIn, Facebook, Instagram) and search together sent {{current.offPlatform.visitors}} visitors and produced {{current.offPlatform.subsPhrase}}, organically. We haven't needed to spend on these channels to grow.",

    notesLede: "Performance analytics of six Notes published in {{current.key}}, including one written about us by another writer.",
    notesPending: "{{current.key}} Note stats are added at the next refresh.",     // shown in the table while data.js "notes" is empty
    notesCalloutTitle: "", notesCallout: [], notesCalloutWas: [
      "Every Friday I compile all the people we've restacked in the past week in a Note, and I DM every single one on the list to make sure they see it. It converts the most because it builds the most relationships.",
      "9+ restacks can make voices travel. 20+ can make them soar."
    ],
    notesMethodology: "Engagement rate = likes + replies + restacks, divided by impressions. Table sorted by restack count, most first.<p class='color-key'>HOW COLOURS WORK · each rate is compared with this table’s overall rate ({{notesBench}}): <b class='k-good'>green</b> = no more than {{bands.green}}% below it, <b class='k-warn'>yellow</b> = {{bands.green}}–{{bands.yellow}}% below, <b class='k-bad'>red</b> = worse.</p>",

    missionLede: "What happens when a writer is featured on the cover of NOT RISING Magazine.",
    missionControlBody: "A featured writer grew roughly ten times faster than a same-size writer we didn't feature, over the identical window.",
    stackhunterBoostBody: "The Stackhunter self-reported gaining {{impact.shGain}} new subscribers and their first paid one within week 1.",
    stackhunterControlBody: "Growth for a comparable writer who isn't stackhunting, over one week.",
    shipsLede: "When a Stackhunter lifts others up, they get lifted back.",
    stackhunterBoostBody2: "Three months in, they've gained {{impact.sh3Pct}}.",
    missionReachBody: "Combined subscribers our curators can amplify a writer into — the discovery range we offer the people we feature. Five curators and three editorial directors.",
     amplificationLede: "The reach of the restack engine itself, Jan 25 – Oct 31.",
     amplificationEssaysBody: "Essays restacked across nine months of daily Notes, compiled every Friday into one Fast Four list and sent by DM to each writer.",
     amplificationWritersBody: "The writers behind those essays, counted once each with repeat appearances removed.",

    healthHeadliner: "NOT RISING is made up of humans, not machines. The long-term plan protects the system's health and capacity as we grow it.",
    /* ---- SYSTEM HEALTH WORDING (option C, Oct 2026) — approved by Kathi Oct 10 ---- */
    healthLede: "The Logistic S-Curve Model is an evidence-based framework for predicting growth inside a bounded population. We use it to decide when to expand. Whether the system needs tending is read from pace, below.",
    healthBodyHealthy: "The {{health.stage}} stage is bringing in {{health.pace}} new subscribers per active day, {{health.variance}} against the {{health.prevStage}} stage ({{health.prevPace}}/day). Within normal range: keep tending.",
    healthBodyBelow: "The {{health.stage}} stage is bringing in {{health.pace}} new subscribers per active day, {{health.variance}} against the {{health.prevStage}} stage ({{health.prevPace}}/day). Below normal range: tend the soil before expanding.",
    healthBodyFar: "The {{health.stage}} stage is bringing in {{health.pace}} new subscribers per active day, {{health.variance}} against the {{health.prevStage}} stage ({{health.prevPace}}/day). Well below normal range: the system needs attention.",
    healthBodyFragment: "The {{health.stage}} stage is {{health.days}} days old and bringing in {{health.pace}} new subscribers per active day, {{health.variance}} against the {{health.prevStage}} stage ({{health.prevPace}}/day). Too early to call: a stage needs {{health.minDays}} active days before its pace counts.",
    healthMethodology: "<p><b>Pace, not compounding (changed in Q4 2026).</b> Until Q3, System Health compared our daily compound growth rate with an S-curve benchmark. Measured stage by stage, our growth rate fell from 1.15% to 0.45% a day while the S-curve's crowding term barely moved, so the curve could not explain the slowdown.</p><p>So from Q4, System Health compares new subscribers per active day in the current Fibonacci stage with the stage before it. Same colours as the tables: green = no more than {{bands.green}}% below, yellow = {{bands.green}}–{{bands.yellow}}% below, red = worse. A stage under {{health.minDays}} active days old is shown but never alarmed. The S-curve is kept for one job: timing the expansion.</p><p><b>Milestone target, the same rule (from Nov 2026).</b> The next Fibonacci milestone's target date is when we would reach it at the {{health.prevStage}} stage's pace ({{health.prevPace}} new subscribers per active day), counted from the day that stage ended. On track = arriving within 7 days of it. Checkpoints follow the Fibonacci sequence ({{milestone.list}}): each is about 1.6× the last, so every milestone marks a real step up in reach.</p><p><b>Off-season (Nov 2026 – Jan 2027).</b> Stackhunting is paused on purpose from Nov 1 to Jan 4. Paused days come off the clock like any days off; subscribers who arrive meanwhile are kept as a bonus, since no leads are being gathered.</p>",
    milestoneBody: "On pace to arrive {{milestone.projectedLabel}}{{milestone.targetPhrase}}. We set checkpoints on the Fibonacci sequence — {{milestone.list}} — because each is about 1.6× the last, so every milestone marks a real step up in reach.",
    phase2Body: "Projected on the S-curve's benchmark rate (fast end) and the growth rate measured across the last completed stage (slow end), not a flat daily count. Phase 2 is when Desk Chiefs join — see <a href=\"https://claude.ai/artifact/8WVxXTnM9Q69n8gaMogvfb\" target=\"_blank\" rel=\"noopener\">Hi, Desk Chief</a>. Counted at Stackhunting pace; the holiday off-season (Nov 1 – Jan 4) comes on top.",

    /* ---- OFF-SEASON WORDING (Nov 18 2026). Written for a cold reader: each says what Stackhunting is, that it is paused on purpose, and until when. ---- */
    healthBodyOffSeason: "{{health.pace}} new subscribers a day on Stackhunting days, {{health.variance}} vs the last stage. The team is on a 2-month holiday vacation from Stackhunting (restacking other writers) until {{offSeason.resumeLabel}}. 🎄",
    milestoneBodyOffSeasonPause: "<b>Off-season, {{offSeason.startLabel}} – {{offSeason.resumeLabel}}.</b> Stackhunting, our daily practice of finding and restacking other writers, is paused on purpose for the holidays and resumes {{offSeason.resumeLabel}}. Growth in between is organic: {{offSeason.organicPace}} new subscribers a day, against {{offSeason.enginePace}} a day in {{offSeason.engineMonth}} with Stackhunting. The milestone clock is paused too; its target date is reset from the count on {{offSeason.resumeLabel}}. We set checkpoints on the Fibonacci sequence — {{milestone.list}} — because each is about 1.6× the last, so every milestone marks a real step up in reach.",
    milestoneBodyOffSeasonOffClock: "On pace for {{milestone.projectedLabel}}, target {{milestone.targetLabel}}. Vacation days don't count; organic growth meanwhile: {{offSeason.organicPace}} a day.",
    milestoneBodyOffSeasonProject: "<b>Off-season, {{offSeason.startLabel}} – {{offSeason.resumeLabel}}.</b> Stackhunting, our daily practice of finding and restacking other writers, is paused on purpose for the holidays and resumes {{offSeason.resumeLabel}}. Projected to arrive {{milestone.projectedLabel}}{{milestone.targetPhrase}}, counting organic growth until {{offSeason.resumeLabel}} ({{offSeason.organicPace}} a day, against {{offSeason.enginePace}} in {{offSeason.engineMonth}} with Stackhunting), then the {{health.stage}} stage's Stackhunting pace ({{health.pace}} a day). We set checkpoints on the Fibonacci sequence — {{milestone.list}} — because each is about 1.6× the last, so every milestone marks a real step up in reach.",

    recommendersHeadline: "{{recommenders}} publications recommend Hi, Human on Substack.",
    quotesSummary: "What the Community Is Saying",
    quotesRestackLabel: "From restacks of our Notes · Oct 1 – 10"      // label over the original Q4 quotes, shown under the themed blurbs
  },

  /* Community quotes, grouped by what recommenders keep coming back to (added v2.6, chosen by Kathi Nov 7).
     WHERE: Substack > Audience > Recommendations > "Substacks that recommend you" — the blurb under each publication.
     Only recommendations dated Sep 1 -> Nov 7, 2026. Word for word; "…" marks where a longer blurb was trimmed.
     Speak the Unspoken's blurb opens with a misspelled name ("Cathy"), so the quote starts after it. */
  quoteGroups: [
    { title: "Humans over the algorithm", quotes: [
      { text: "The Chief Absurdist Officer found me or I found her and Substack will never be the same. Amplifying humans, not the algorithm.", who: "There’s Nothing Wrong With You (And There Never Was)™", size: "lg" },
      { text: "Literal human beacons for other human vessels to beat algorithms, nay, jam them up with absurdity and promised shenanigans, too.", who: "Wolf Bites", size: "md", center: true }
    ]},
    { title: "Generosity toward other writers", quotes: [
      { text: "She’s making an effort to find talented writers, give them a voice, and help their work reach people who might never have discovered them otherwise… We need more people willing to lift others up!", who: "April’s Substack", size: "md" },
      { text: "…notices the voices the algorithm overlooks and hands them the microphone. The Chief Absurdist is sharp, generous and committed to making Substack feel like a community.", who: "Speak the Unspoken", size: "md", center: true }
    ]},
    { title: "Her own writing", quotes: [
      { text: "I've never felt more seen by a publication… Hi, Human makes me FEEL, whether it's through her own stories or through the stories of others that she highlights.", who: "Mike Underell, Closing the Gap", size: "lg" },
      { text: "For those days when you want some hope, humanity, and great writing. Hi, Human is exactly what the world needs right now.", who: "The SPARK with Kim Doyal", size: "md", center: true }
    ]},
    { title: "Absurdity paired with humanity", quotes: [
      { text: "…quite possibly the most human of all the humans I've encountered on Substack… Come for the absurdity, stay for the humanity. ❤️", who: "Love and Other Disasters", size: "lg" },
      { text: "A joyful, absurd discovery engine for creative humans. Come find your people.", who: "Uncompliant", size: "md", center: true },
      { text: "So good, I'm going to name all of my helicopters after her.", who: "Leon Jenner, Thrillers in Progress", size: "sm" }
    ]}
  ],

  /* Community quotes. size: "sm" | "md" | "lg".  center: true = centered row.
     Q4 (pulled Oct 10): word-for-word excerpts from restacks-with-comment of NOT RISING Notes and posts, Oct 1 -> Oct 10.
     WHERE: each Note's or post's "Restacks" list (substack.com/note/c-ID/restacks). "…" marks where a longer restack was trimmed.
     (Q3's six quotes live on in the Q3 report.) */
  quotes: [
    { text: "…some days it's hard not to lose hope. Your essay and the movement you've started inspired me today.", who: "Lauren Maguire", size: "lg" },
    { text: "Friday dosage of hope", who: "Nirav Bhatt", size: "sm", center: true },
    { text: "Writers reading writers. People noticing people. Communities choosing which voices deserve to travel farther because something in the work mattered to them.", who: "Monica A Leyva", size: "md" },
    { text: "Stepping out of a vicious cycle to create a virtuous cycle instead, guided by human noticing rather than artificial algorithm.", who: "Hans Jorgensen", size: "md", center: true },
    { text: "I think we’ve handed so much over to algorithms without realizing it, and there’s something really powerful about people amplifying each other instead.", who: "Natalie Nicholson", size: "sm" },
    { text: "Some people are in it for the money, the material, the win. Some people like Kathi want to hear your story, have others hear your story—that’s rare.", who: "Gabe, Organizational Gravity", size: "lg", center: true },
    { text: "It’s time to bring soul to systems.", who: "Ms. Jana, Journey the Weave", size: "md" }
  ]
};
