/**
 * 국내 정규장 개장 시각. 평소 09:00, 거래소가 공지한 날만 늦게 연다.
 * scheduler/lib/kr-session.mjs, kis-trader/market_schedule.py 와 같은 날짜를 유지한다.
 */
const DELAYED_OPEN_MINUTES: Record<string, number> = {
  '2027-01-04': 10 * 60, // 증시 개장식 (KRX 2026-12 공지)
};

const kstOf = (now: Date) => new Date(now.getTime() + 9 * 3600000);

export function openMinutes(now: Date = new Date()): number {
  return DELAYED_OPEN_MINUTES[kstOf(now).toISOString().slice(0, 10)] ?? 9 * 60;
}

export function isBeforeOpen(now: Date = new Date()): boolean {
  const kst = kstOf(now);
  return kst.getUTCHours() * 60 + kst.getUTCMinutes() < openMinutes(now);
}
