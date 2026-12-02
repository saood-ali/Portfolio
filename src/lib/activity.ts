import { activityFallback } from './activityFallback';

export type Metric = readonly [label: string, value: string | number];
export type Tone = 'unrated' | 'gray' | 'green' | 'cyan' | 'blue' | 'purple' | 'orange' | 'red' | 'level1' | 'level2' | 'level3' | 'level4';
export type Day = { label: string; tone: Tone };
export type Legend = ReadonlyArray<readonly [label: string, tone?: Tone]>;
type ActivitySource = 'live' | 'mixed' | 'snapshot';

export type Difficulty = { label: string; solved: number; total: number; tone: Tone };

export type CodeforcesActivityData = {
  items: Metric[];
  dates: Map<string, Day>;
  years: number[];
  counts: Array<[number | undefined, number]>;
  anchorMs: number;
  source: ActivitySource;
};

export type GithubActivityData = {
  items: Metric[];
  highlight: Metric;
  dates: Map<string, Day>;
  anchorMs: number;
  source: ActivitySource;
};

export type LeetCodeActivityData = {
  items: Metric[];
  highlight?: Metric;
  difficulties: Difficulty[];
  totalSolved: number;
  dates: Map<string, Day>;
  anchorMs: number;
  source: ActivitySource;
};

type CodeforcesUser = { rating?: number; maxRating?: number; maxRank?: string; registrationTimeSeconds: number };
type Submission = { verdict: string; creationTimeSeconds: number; problem: { contestId?: number; problemsetName?: string; index: string; name: string; rating?: number } };
type LeetCodeProfile = {
  totalSolved: number;
  ranking: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  submissionCalendar: string | Record<string, number>;
};
type LeetCodeRating = { current: number | null; max: number | null };
type LeetCodeContest = { contestRating: number | null; contestParticipation: { attended: boolean; rating: number }[] };
type GithubUser = { public_repos: number; public_gists: number; followers: number; created_at: string };
type GithubContribution = { date: string; count: number; level: number };
type GithubCalendar = { contributions: GithubContribution[] };

export const DAY = 86_400_000;
export const numbers = new Intl.NumberFormat('en-US');
export const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
export const fullDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

const ratingScale = [
  [1200, 'gray', '800–1100'],
  [1400, 'green', '1200–1300'],
  [1600, 'cyan', '1400–1500'],
  [1900, 'blue', '1600–1800'],
  [2100, 'purple', '1900–2000'],
  [2400, 'orange', '2100–2300'],
  [Infinity, 'red', '2400+'],
] as const;

export const ratingLegend: Legend = [['No solves'], ['Unrated', 'unrated'], ...ratingScale.map(([, tone, label]) => [label, tone] as const)];
export const levels = ['level1', 'level2', 'level3', 'level4'] as const;

export function key(date: number) {
  return new Date(date).toISOString().slice(0, 10);
}

export function metricValue(value: Metric[1]) {
  return typeof value === 'number' ? numbers.format(value) : value;
}

async function request<T>(url: string): Promise<T> {
  const result = await fetch(url, { signal: AbortSignal.timeout(8500) });
  if (!result.ok) throw new Error(`Request failed (${result.status})`);
  return result.json();
}

async function codeforces<T>(method: string): Promise<T> {
  const data = await request<{ status: string; result: T }>(`https://codeforces.com/api/${method}`);
  if (data.status !== 'OK') throw new Error('Codeforces API error');
  return data.result;
}

export function activityStatus(source: ActivitySource, syncing: boolean) {
  if (syncing) return 'Syncing live data…';
  if (source === 'live') return 'Live API ready';
  const snapshot = `Snapshot · ${activityFallback.updatedAt}`;
  return source === 'mixed' ? `Some data live · snapshot from ${activityFallback.updatedAt}` : `${snapshot} (live unavailable)`;
}

function activitySource(firstLive: boolean, secondLive: boolean): ActivitySource {
  if (firstLive && secondLive) return 'live';
  return firstLive || secondLive ? 'mixed' : 'snapshot';
}

function ratingTone(rating: number | undefined): Tone {
  if (rating === undefined) return 'unrated';
  return ratingScale.find(([limit]) => rating < limit)?.[1] ?? 'red';
}

function formatDayLabel(count: number, rating: number | undefined) {
  return `${count} new ${count === 1 ? 'solve' : 'solves'} · ${rating === undefined ? 'unrated' : `highest problem rating ${rating}`}`;
}

function yearRange(firstYear: number, latestYear: number) {
  return Array.from({ length: Math.max(1, latestYear - firstYear + 1) }, (_, index) => latestYear - index);
}

function codeforcesActivity(submissions: Submission[], registration: number | undefined) {
  const seen = new Set<string>();
  const counts = new Map<number | undefined, number>();
  const activity = new Map<string, { count: number; rating: number | undefined }>();
  let firstYear = registration ? new Date(registration * 1000).getUTCFullYear() : new Date().getUTCFullYear();

  for (const submission of [...submissions].sort((a, b) => a.creationTimeSeconds - b.creationTimeSeconds)) {
    if (submission.verdict !== 'OK') continue;
    const { contestId, problemsetName, index, name, rating } = submission.problem;
    const identity = contestId ? `${contestId}:${index}` : `${problemsetName ?? ''}:${index}:${name}`;
    if (seen.has(identity)) continue;
    seen.add(identity);
    counts.set(rating, (counts.get(rating) ?? 0) + 1);
    const time = submission.creationTimeSeconds * 1000;
    firstYear = Math.min(firstYear, new Date(time).getUTCFullYear());
    const date = key(time);
    const day = activity.get(date) ?? { count: 0, rating: undefined };
    day.count++;
    if (rating !== undefined && (day.rating === undefined || rating > day.rating)) day.rating = rating;
    activity.set(date, day);
  }

  const dates = new Map<string, Day>();
  for (const [date, { count, rating }] of activity) {
    dates.set(date, { label: formatDayLabel(count, rating), tone: ratingTone(rating) });
  }
  return { solved: seen.size, dates, years: yearRange(firstYear, new Date().getUTCFullYear()), counts };
}

function codeforcesFallbackActivity() {
  const cf = activityFallback.codeforces;
  const dates = new Map<string, Day>();
  let latestYear: number = cf.firstYear;
  for (const entry of cf.dates) {
    const date = entry[0];
    const count = entry[1];
    const rating = entry.length > 2 ? entry[2] : undefined;
    latestYear = Math.max(latestYear, Number(date.slice(0, 4)));
    dates.set(date, { label: formatDayLabel(count, rating), tone: ratingTone(rating) });
  }
  const counts = new Map<number | undefined, number>();
  for (const [rating, count] of cf.counts) counts.set(rating ?? undefined, count);
  return { solved: cf.solved, dates, years: yearRange(cf.firstYear, latestYear), counts, latestDate: cf.dates.at(-1)?.[0] };
}

function buildCodeforcesData(
  record: CodeforcesUser,
  activity: { solved: number; dates: Map<string, Day>; years: number[]; counts: Map<number | undefined, number>; latestDate?: string },
  source: ActivitySource,
): CodeforcesActivityData {
  return {
    items: [
      ['Handle', 'saoodali'],
      ['Peak rank', record.maxRank ? record.maxRank.replace(/\b\w/g, (character) => character.toUpperCase()) : 'Unrated'],
      ['Max rating', record.maxRating ?? 'Unrated'],
      ['CF solved', activity.solved],
      ['Current rating', record.rating ?? 'Unrated'],
    ],
    dates: activity.dates,
    years: activity.years,
    counts: [...activity.counts].sort(([a], [b]) => (a ?? Infinity) - (b ?? Infinity)),
    anchorMs: activity.latestDate ? Date.parse(`${activity.latestDate}T00:00:00Z`) : Date.now(),
    source,
  };
}

export function getCodeforcesSnapshot(): CodeforcesActivityData {
  return buildCodeforcesData(activityFallback.codeforces.user, codeforcesFallbackActivity(), 'snapshot');
}

export async function loadCodeforces(): Promise<CodeforcesActivityData> {
  // The public API permits one call per two seconds.
  const profile = codeforces<CodeforcesUser[]>('user.info?handles=saoodali');
  const submissions = new Promise<void>((resolve) => window.setTimeout(resolve, 2100))
    .then(() => codeforces<Submission[]>('user.status?handle=saoodali'));
  const [user, history] = await Promise.allSettled([profile, submissions]);
  const liveRecord = user.status === 'fulfilled' ? user.value[0] : undefined;
  const record = liveRecord ?? activityFallback.codeforces.user;
  const activity = history.status === 'fulfilled'
    ? codeforcesActivity(history.value, record.registrationTimeSeconds)
    : codeforcesFallbackActivity();
  return buildCodeforcesData(record, activity, activitySource(Boolean(liveRecord), history.status === 'fulfilled'));
}

function buildGithubData(
  profile: GithubUser,
  contributions: readonly GithubContribution[],
  source: ActivitySource,
  calendarLive: boolean,
): GithubActivityData {
  const joined = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(profile.created_at));
  const dates = new Map<string, Day>();
  const latestDate = contributions.reduce((latest, item) => (item.date > latest ? item.date : latest), '');
  const anchorMs = !calendarLive && latestDate ? Date.parse(`${latestDate}T00:00:00Z`) : Date.now();
  const cutoff = key(anchorMs - 363 * DAY);
  const today = key(anchorMs);
  let total = 0;
  for (const { date, count, level } of contributions) {
    if (date >= cutoff && date <= today) total += count;
    if (count > 0) dates.set(date, { label: `${count} ${count === 1 ? 'contribution' : 'contributions'}`, tone: levels[Math.max(0, Math.min(3, level - 1))] });
  }
  return {
    items: [
      ['Public repos', profile.public_repos],
      ['Followers', profile.followers],
      ['Public gists', profile.public_gists],
      ['Active since', joined],
    ],
    highlight: ['Contributions (1Y)', total],
    dates,
    anchorMs,
    source,
  };
}

export function getGithubSnapshot(): GithubActivityData {
  return buildGithubData(
    activityFallback.github.user,
    activityFallback.github.contributions.map(([date, count, level]) => ({ date, count, level })),
    'snapshot',
    false,
  );
}

export async function loadGithub(): Promise<GithubActivityData> {
  const [profile, calendar] = await Promise.allSettled([
    request<GithubUser>('https://api.github.com/users/saood-ali'),
    request<GithubCalendar>('https://github-contributions-api.jogruber.de/v4/saood-ali?y=last'),
  ]);
  const liveProfile = profile.status === 'fulfilled' ? profile.value : undefined;
  const liveCalendar = calendar.status === 'fulfilled' && Array.isArray(calendar.value.contributions)
    ? calendar.value.contributions
    : undefined;
  const contributions: readonly GithubContribution[] = liveCalendar
    ?? activityFallback.github.contributions.map(([date, count, level]) => ({ date, count, level }));
  return buildGithubData(
    liveProfile ?? activityFallback.github.user,
    contributions,
    activitySource(Boolean(liveProfile), Boolean(liveCalendar)),
    Boolean(liveCalendar),
  );
}

function buildLeetCodeData(
  data: LeetCodeProfile,
  rating: LeetCodeRating,
  source: ActivitySource,
  calendarLive: boolean,
): LeetCodeActivityData {
  const items: Metric[] = [
    ['Problem rank', `#${numbers.format(data.ranking)}`],
    ['Contest rating', rating.current === null ? 'Unrated' : Math.round(rating.current)],
  ];
  const highlight: Metric | undefined = rating.max !== null && Number.isFinite(rating.max)
    ? ['Peak rating', Math.round(rating.max)]
    : undefined;

  const calendar = typeof data.submissionCalendar === 'string'
    ? JSON.parse(data.submissionCalendar) as Record<string, number>
    : data.submissionCalendar;
  const dates = new Map<string, Day>();
  let latestMs: number | undefined;
  for (const [seconds, count] of Object.entries(calendar ?? {})) {
    const time = Number(seconds) * 1000;
    if (!Number.isFinite(time) || count <= 0) continue;
    latestMs = latestMs === undefined ? time : Math.max(latestMs, time);
    const level = count >= 10 ? 3 : count >= 5 ? 2 : count >= 3 ? 1 : 0;
    dates.set(key(time), { label: `${count} ${count === 1 ? 'submission' : 'submissions'}`, tone: levels[level] });
  }

  return {
    items,
    highlight,
    difficulties: [
      { label: 'Easy', solved: data.easySolved, total: data.totalEasy, tone: 'green' },
      { label: 'Medium', solved: data.mediumSolved, total: data.totalMedium, tone: 'orange' },
      { label: 'Hard', solved: data.hardSolved, total: data.totalHard, tone: 'red' },
    ],
    totalSolved: data.totalSolved,
    dates,
    anchorMs: !calendarLive && latestMs !== undefined ? latestMs : Date.now(),
    source,
  };
}

export function getLeetCodeSnapshot(): LeetCodeActivityData {
  return buildLeetCodeData(activityFallback.leetcode.profile, activityFallback.leetcode.rating, 'snapshot', false);
}

async function loadLeetCodeRating(): Promise<LeetCodeRating> {
  try {
    const { contestRating, contestParticipation } = await request<LeetCodeContest>('https://alfa-leetcode-api.onrender.com/saoodali/contest');
    if (contestRating === null) return { current: null, max: null };
    if (!Number.isFinite(contestRating)) throw new Error('LeetCode contest rating is unavailable');
    const ratings = (contestParticipation ?? []).filter(({ attended, rating }) => attended && Number.isFinite(rating));
    return { current: contestRating, max: Math.max(contestRating, ...ratings.map(({ rating }) => rating)) };
  } catch {
    const response = await request<{ status: string; data: LeetCodeRating }>('https://leetcode-stats.tashif.codes/saoodAli/rating');
    if (response.status !== 'success' || !response.data) throw new Error('LeetCode contest rating is unavailable');
    return response.data;
  }
}

export async function loadLeetCode(): Promise<LeetCodeActivityData> {
  const [profile, contest] = await Promise.allSettled([
    request<LeetCodeProfile>('https://leetcode-api-faisalshohag.vercel.app/saoodAli')
      .catch(() => request<LeetCodeProfile>('https://alfa-leetcode-api.onrender.com/userProfile/saoodAli')),
    loadLeetCodeRating(),
  ]);
  const liveProfile = profile.status === 'fulfilled' && Number.isFinite(profile.value.totalSolved)
    ? profile.value
    : undefined;
  const liveRating = contest.status === 'fulfilled' && (contest.value.current === null || Number.isFinite(contest.value.current))
    ? contest.value
    : undefined;
  return buildLeetCodeData(
    liveProfile ?? activityFallback.leetcode.profile,
    liveRating ?? activityFallback.leetcode.rating,
    activitySource(Boolean(liveProfile), Boolean(liveRating)),
    Boolean(liveProfile),
  );
}
