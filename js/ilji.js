// 일진 달력 — 내 사주(원국)와 그날 간지를 맞대어 하루하루를 묶는다.
// 점수를 지어내지 않고, 실제로 맺어지는 합·충의 개수만 센다.
import * as S from "./core.js?v=2";

const DAY = 86400000;
const TAG = "그날";
const MTAG = "그달";

/** 원국에서 매번 다시 쓰는 것들을 한 번만 추려 둠 */
export function natalOf(chart) {
  const live = [], labels = [];
  chart.pillars.forEach((p) => {
    if (!p) return;
    live.push([p.index % 10, p.index % 12]);
    labels.push(p.label);
  });
  const day = chart.pillars[2];
  return {
    live, labels,
    dm: S.GAN.indexOf(chart.dayMaster.hanja),
    dayIndex: day.index,
    kong: chart.kongmang.slice(),
    // 원국 안에서 이미 이루어진 삼합·방합은 그날이 거드는 것으로 치지 않음
    groups: new Set(chart.relations.filter((r) => r.type === "삼합" || r.type === "방합").map((r) => r.what)),
    tianyi: S.tianyiOf(S.GAN.indexOf(chart.dayMaster.hanja)),
  };
}

// 관계마다 무게가 다르다. 충·형은 크게, 해·파·원진처럼 가벼운 것은 작게 본다
const WEIGHT = {
  천간합: 1, 육합: 1, 삼합: 1.5, 방합: 1.5, 반합: 0.75,
  천간충: 1, 충: 1, 형: 1, 자형: 0.75, 해: 0.5, 파: 0.5, 원진: 0.5,
};

const strip = (where, tag) => where.split("–").filter((x) => x !== tag).join("–").split("·").filter((x) => x !== tag).join("·");

/** 원국 + 바깥 기둥 하나 → 그 기둥이 끼어든 관계만 */
function metWith(n, gz, tag) {
  return S.relations([...n.live, gz], [...n.labels, tag])
    .filter((r) => r.where.includes(tag) && !((r.type === "삼합" || r.type === "방합") && n.groups.has(r.what)));
}

/** 하루 — 간지, 십신, 합·충, 좋음/보통/주의 */
export function dayOf(n, ms) {
  const t = S.todayPillars(ms);
  const i = t.dayIndex, g = i % 10, z = i % 12;
  const rel = metWith(n, [g, z], TAG);

  let score = 0;
  const tags = [];
  for (const r of rel) {
    const hap = S.HARMONY_TYPES.has(r.type);
    const w = WEIGHT[r.type] ?? 1;
    score += (hap ? w : -w) * (r.where.includes("일주") ? 2 : 1);   // 나 자신의 자리는 두 배로 본다
    tags.push({ k: hap ? "g" : "b", t: `${strip(r.where, TAG)} ${r.what}` });
  }
  const tianyi = n.tianyi.includes(z), kongmang = n.kong.includes(S.ZHI[z]), same = i === n.dayIndex;
  if (tianyi) { score += 1; tags.push({ k: "g", t: "천을귀인이 드는 날" }); }
  if (kongmang) tags.push({ k: "n", t: "공망 — 기대보다 허전하게 지나갈 수 있어요" });
  if (same) tags.push({ k: "n", t: "내 일주와 같은 날 — 나를 돌아보기 좋아요" });

  return {
    date: t.date, ms, ganzhi: t.day, ko: t.dayKo, animal: t.animal,
    gan: S.GAN[g], zhi: S.ZHI[z], element: S.WX[[0, 0, 1, 1, 2, 2, 3, 3, 4, 4][g]],
    ten: S.TEN_KO[S.tenGod(n.dm, g)], zhiTen: S.zhiTenGod(n.dm, z),
    monthGz: t.month, monthKo: t.monthKo, term: t.termToday, lunar: t.lunar,
    weekday: S.weekdayKo(ms), dow: new Date(ms).getUTCDay(),
    score, level: score >= 1.5 ? "좋음" : score <= -2 ? "주의" : "보통", tags,
    rel: rel.map((r) => ({ ...r, where: strip(r.where, TAG) })), tianyi, kongmang, same,
  };
}

/** 한 달 — 날짜 목록과, 절기로 나뉘는 월주 토막들 */
export function monthOf(chart, year, month) {
  const n = natalOf(chart);
  const first = Date.UTC(year, month - 1, 1);
  const last = Date.UTC(year, month, 0);
  const days = [];
  for (let ms = first; ms <= last; ms += DAY) days.push(dayOf(n, ms));

  const segs = [];
  for (const d of days) {
    const cur = segs[segs.length - 1];
    if (cur && cur.ganzhi === d.monthGz) { cur.days.push(d); continue; }
    const i = S.gzIndex(S.GAN.indexOf(d.monthGz[0]), S.ZHI.indexOf(d.monthGz[1]));
    segs.push({
      ganzhi: d.monthGz, ko: d.monthKo, days: [d],
      ten: S.TEN_KO[S.tenGod(n.dm, i % 10)], zhiTen: S.zhiTenGod(n.dm, i % 12),
      relations: metWith(n, [i % 10, i % 12], MTAG).map((r) => ({ ...r, where: strip(r.where, MTAG) })),
    });
  }

  const count = { 좋음: 0, 보통: 0, 주의: 0 };
  days.forEach((d) => { count[d.level] += 1; });
  return { year, month, days, segs, count, natal: n };
}

export const METHOD = "그날 간지를 내 원국 네 기둥과 하나씩 맞대어, 실제로 맺어지는 합·충·형·해·파·원진만 셉니다. "
  + "합이면 올리고 충·형이면 내리되, 삼합·방합은 크게, 반합·자형은 조금 작게, 해·파·원진처럼 가벼운 것은 절반만 봐요. "
  + "나 자신의 자리인 일주에 닿는 것은 모두 두 배로 보고, 천을귀인이 드는 날은 한 칸 더 올립니다. "
  + "올린 쪽이 많으면 ‘좋음’, 내린 쪽이 많으면 ‘주의’, 나머지는 ‘보통’이에요. "
  + "점수나 등급을 지어내지 않고 셈한 그대로만 보여 줘요.";
