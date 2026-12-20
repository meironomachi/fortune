// 규칙으로 쓰는 한국어 풀이. 전통 명리의 일반적인 뜻을 바탕으로, 단정하지 않고 '경향'으로 쓴다.
// 학파마다 조금씩 달라요. 재미와 자기 이해를 위한 것으로 씁니다.
import { WX, WX_KO, TEN_KO, GAN, ZHI_ANIMAL_KO, HARMONY_TYPES, CONFLICT_TYPES } from "./core.js?v=2";

// ------------------------------------------------------------------ 뜻풀이 사전
export const DAYMASTER = {
  甲: { 비유: "큰 나무", 모습: "곧고 앞장서며, 책임감과 성장 욕구가 커요", 조심: "다만 한번 정하면 잘 굽히지 않는 편이라, 물러설 자리를 미리 정해 두면 편해요." },
  乙: { 비유: "풀과 덩굴", 모습: "유연하고 적응이 빠르며, 사람 사이를 잘 엮어요", 조심: "다만 눈치를 많이 보거나 기대어 가기 쉬우니, 내 뜻을 먼저 말해 보면 좋아요." },
  丙: { 비유: "태양", 모습: "밝고 솔직하며 표현력이 좋아 눈에 잘 띄어요", 조심: "다만 시작은 빠른데 끝까지 끌고 가는 힘이 모자라기 쉬워요." },
  丁: { 비유: "촛불과 등불", 모습: "섬세하고 따뜻하게 배려하며 집중력이 좋아요", 조심: "다만 속으로 앓는 편이라, 마음을 말로 꺼내 두면 훨씬 가벼워져요." },
  戊: { 비유: "큰 산", 모습: "듬직하고 믿음이 가며 사이를 잘 중재해요", 조심: "다만 결정이 느리고 변화에 둔한 편이라, 마감을 밖에 걸어 두면 좋아요." },
  己: { 비유: "밭과 정원", 모습: "실속 있고 잘 돌보며 현실 감각이 있어요", 조심: "다만 걱정이 많고 속을 잘 안 보여서, 가까운 사람도 답답해할 수 있어요." },
  庚: { 비유: "쇠와 바위", 모습: "결단이 빠르고 의리가 있으며 밀고 나가요", 조심: "다만 말이 직설적이어서 뜻과 달리 거칠게 들릴 수 있어요." },
  辛: { 비유: "보석", 모습: "깔끔하고 미적 감각이 있으며 자존심이 단단해요", 조심: "다만 예민한 편이라 받은 상처를 오래 품기 쉬워요." },
  壬: { 비유: "바다와 강", 모습: "생각이 넓고 지혜로우며 자유로워요", 조심: "다만 관심이 여러 곳으로 흩어져 한곳에 머물기 어려워요." },
  癸: { 비유: "비와 이슬", 모습: "직관이 좋고 잘 공감하며 차분해요", 조심: "다만 걱정이 앞서서 한 발 늦게 움직이기 쉬워요." },
};

export const ELEMENT = {
  木: { 뜻: "성장·시작·기획", 채움: "초록, 숲과 공원, 아침 운동, 새로 배우기" },
  火: { 뜻: "표현·열정·드러남", 채움: "빨강, 햇볕, 사람 만나기, 말하고 쓰기" },
  土: { 뜻: "안정·중재·신뢰", 채움: "노랑, 규칙적인 생활, 오래 가는 약속" },
  金: { 뜻: "결단·정리·원칙", 채움: "흰색, 정리정돈, 매듭짓기" },
  水: { 뜻: "지혜·유연함·휴식", 채움: "검정과 파랑, 물, 충분한 잠" },
};

export const TEN_GOD = {
  비견: { 묶음: "비겁", 뜻: "형제·친구·경쟁자", 성향: "독립심과 자존심이 강하고, 내 힘으로 해내려 해요" },
  겁재: { 묶음: "비겁", 뜻: "경쟁·나눔", 성향: "승부욕이 있고 추진력이 세지만, 쓰는 돈도 함께 커요" },
  식신: { 묶음: "식상", 뜻: "표현·재능·즐거움", 성향: "꾸준한 손재주와 여유, 먹고 즐기고 만드는 힘이 있어요" },
  상관: { 묶음: "식상", 뜻: "개성·날카로운 말", 성향: "틀을 깨는 재주와 말솜씨가 있고, 답답한 걸 못 견뎌요" },
  편재: { 묶음: "재성", 뜻: "큰 돈·사업 감각", 성향: "흐름을 읽고 크게 벌이는 감각이 있어요" },
  정재: { 묶음: "재성", 뜻: "성실한 관리·저축", 성향: "꼼꼼히 모으고 지키며 계획대로 쓰는 편이에요" },
  편관: { 묶음: "관성", 뜻: "압박·카리스마", 성향: "힘든 자리를 이겨 내는 뚝심이 있어요" },
  정관: { 묶음: "관성", 뜻: "원칙·명예·직장", 성향: "규칙과 책임을 지키고 바르게 가려 해요" },
  편인: { 묶음: "인성", 뜻: "독특한 직관·전문성", 성향: "남다른 관점으로 깊이 파고들어요" },
  정인: { 묶음: "인성", 뜻: "배움·보살핌", 성향: "공부와 돌봄에 힘이 있고, 기대고 기대어 주는 자리예요" },
};

// 일진 달력 — 그날 천간의 십신이 잡는 하루의 주제
export const DAY_TEN = {
  비견: "내 힘으로 밀고 나가기 좋은 날이에요. 혼자 다 지려 말고 비슷한 처지의 사람과 나눠 보세요.",
  겁재: "승부욕과 추진력이 올라오는 날이에요. 나가는 돈과 내 몫을 두고 다투는 일은 한 박자 늦추세요.",
  식신: "말하고 만들고 내놓는 일이 잘 풀리는 날이에요. 잘 먹고 잘 쉬는 것도 오늘 할 일이에요.",
  상관: "생각과 말이 날카로워지는 날이에요. 좋은 아이디어가 나오지만, 윗사람 앞에서는 한 번 걸러서 말하세요.",
  편재: "여러 일을 한꺼번에 굴리고 판을 넓히기 좋은 날이에요. 약속과 지출만 적어 두세요.",
  정재: "정리·마무리·모으기에 맞는 날이에요. 크게 벌이기보다 손에 쥔 것을 챙기세요.",
  편관: "마감과 책임이 몰리기 쉬운 날이에요. 다 하려 하지 말고 순서부터 정하세요.",
  정관: "규칙과 평가가 따르는 자리에서 믿음을 얻기 좋은 날이에요. 공식적인 일을 처리해 두세요.",
  편인: "혼자 깊이 파고드는 공부와 직관이 잘 통하는 날이에요. 생각이 너무 길어지지 않게만 하세요.",
  정인: "배우고 도움받기 좋은 날이에요. 시험·공부, 기대고 싶은 일에 어울려요.",
};

// 일진 달력 — 그달 천간의 십신이 잡는 한 달의 결
export const MONTH_TEN = {
  비견: "내 힘으로 버티고, 같은 처지의 사람들과 함께 가는 달",
  겁재: "경쟁과 추진이 함께 오는 달",
  식신: "표현하고 만든 것이 쌓이는 달",
  상관: "아이디어는 많고 말은 날카로워지는 달",
  편재: "일이 늘고 판이 넓어지는 달",
  정재: "차근차근 정리하고 모으는 달",
  편관: "책임과 압박이 커지는 달",
  정관: "평가와 인정이 따르는 달",
  편인: "혼자 깊이 파고드는 달",
  정인: "배움과 도움이 들어오는 달",
};

// 일진 달력 — 그날 지지가 깔아 주는 바탕
export const DAY_ZHI = {
  비견: "밑바탕에는 '내 몫은 내가' 하는 고집이 깔려요. 남의 속도에 맞추기보다 내 리듬대로 가는 게 편해요.",
  겁재: "밑바탕이 조금 들떠 있어요. 욕심이 앞설 수 있으니 큰돈 쓰는 결정은 하루 묵혀 두세요.",
  식신: "밑바탕이 느긋해요. 서두르지 않아도 할 일이 손에 붙는 날이에요.",
  상관: "밑바탕이 들썩여요. 참고 있던 말이 튀어나오기 쉬우니 한 번 삼키고 꺼내세요.",
  편재: "밑바탕에 욕심과 재미가 함께 있어요. 벌여 놓은 것이 많아지지 않게만 보세요.",
  정재: "밑바탕이 차분해요. 숫자를 맞추고 자리를 정리하는 일이 잘 맞아요.",
  편관: "밑바탕에 긴장이 깔려요. 몸이 먼저 피곤해질 수 있으니 쉬는 시간을 먼저 잡으세요.",
  정관: "밑바탕이 단정해요. 규칙대로 처리하는 일에 힘이 실려요.",
  편인: "밑바탕이 안쪽으로 향해요. 사람보다 혼자 있는 시간이 더 쓸모 있는 날이에요.",
  정인: "밑바탕이 포근해요. 기대거나 배우는 자리에 있기 좋아요.",
};

// 일진·월운 — 그 기둥과 맺거나 부딪힐 때 하루(한 달)에 실제로 드러나는 모습
export const PALACE_DAY = {
  년주: { 합: "집안·고향·오래 알고 지낸 쪽에서 반가운 연락이나 도움이 닿기 쉬워요.", 충: "집안이나 오래된 인연 쪽에서 신경 쓸 일이 생기기 쉬워요. 먼저 안부를 묻는 편이 낫습니다." },
  월주: { 합: "일과 사람 사이가 매끄러워요. 부탁하고 맞추고 모이는 일을 오늘에 몰아 두면 좋아요.", 충: "일정과 직장 쪽이 어긋나기 쉬워요. 약속은 여유 있게 잡고, 확인 연락을 한 번 더 하세요." },
  일주: { 합: "나와 가장 가까운 자리가 편안해요. 몸도 마음도 덜 들쭉날쭉하고, 가까운 사람과 보내기 좋아요.", 충: "나 자신에게 바로 닿는 날이라 몸과 기분이 먼저 흔들려요. 일정을 한 칸 줄이고 잠을 챙기세요." },
  시주: { 합: "앞일을 짜 두기 좋아요. 미뤄 둔 계획을 적고 날짜를 박아 두기에 맞는 날이에요.", 충: "계획이 틀어지거나 마음만 앞서기 쉬워요. 오늘 꼭 정하지 않아도 되는 건 내일로 미루세요." },
};
export const PALACE_MONTH = {
  년주: { 합: "집안과 오래된 인연 쪽이 순한 달이에요.", 충: "집안·고향 쪽에 신경 쓸 일이 생기는 달이에요." },
  월주: { 합: "일과 사회 쪽이 풀리는 달이에요.", 충: "일과 자리 쪽이 흔들리는 달이에요. 바뀌는 게 있다면 이 달이기 쉬워요." },
  일주: { 합: "나와 가까운 사람 쪽이 편안한 달이에요.", 충: "내 몸과 가까운 사이가 먼저 흔들리는 달이에요. 무리하지 않는 게 최선이에요." },
  시주: { 합: "앞일을 준비하기 좋은 달이에요.", 충: "세워 둔 계획을 고쳐야 하는 달이에요." },
};

export const DAY_LEVEL = {
  좋음: "맺어지는 자리가 부딪히는 자리보다 많은 날이에요. 미뤄 둔 연락, 부탁, 결정을 오늘로 당겨 보세요.",
  보통: "맺는 것과 부딪히는 것이 엇비슷한 날이에요. 특별히 좋지도 나쁘지도 않으니 하던 대로 하면 돼요.",
  주의: "부딪히는 자리가 더 많은 날이에요. 나쁜 일이 생긴다는 뜻이 아니라, 평소보다 어긋나기 쉬우니 여유를 두라는 신호예요.",
};

export const MONTH_TEN2 = {
  비견: "경쟁이 생겨도 밀리지 않는 대신, 혼자 다 지려다 지치기 쉬워요.",
  겁재: "들어오는 돈보다 나가는 돈이 눈에 띄기 쉬우니 큰 지출은 달이 바뀐 뒤로 미뤄 보세요.",
  식신: "결과물을 내놓고 보여 주기 좋아요. 잘 먹고 잘 쉬는 것도 이 달의 할 일이에요.",
  상관: "하고 싶은 말이 많아지는 만큼, 꺼낼 자리와 삼킬 자리를 구분해 두면 좋아요.",
  편재: "기회가 여럿 들어오지만 전부 쥐려 하면 아무것도 안 남아요. 둘만 고르세요.",
  정재: "크게 벌이기보다 손에 쥔 것을 정리하고 지키는 쪽이 잘 맞는 달이에요.",
  편관: "해야 할 일이 밀려 들어와요. 다 하려 하지 말고 순서부터 적어 두세요.",
  정관: "맡은 자리를 반듯하게 해내면 그대로 쌓이는 달이에요. 서류와 절차를 챙기세요.",
  편인: "남들과 다른 길이 보이는 달이에요. 다만 생각만 길어지지 않게 끝을 정해 두세요.",
  정인: "배우고 기대기 좋은 달이에요. 도와 달라고 먼저 말해 보세요.",
};

export const ILJI_FOOT = "일진은 사주에서도 가장 가볍게 보는 단위예요. 지난 날은 ‘그날 정말 그랬나’ 맞춰 보는 재미로, "
  + "앞날은 계획을 세울 때 곁눈질하는 정도로만 쓰세요. 중요한 결정은 날짜보다 본인 판단이 먼저예요.";

export const GROUP_WHEN_MANY = {
  비겁: "내 힘으로 해내려는 마음이 크고, 사람들과 어울리되 지지는 않으려 해요. 혼자 다 지려 하지 말고 나눠 맡기면 편해져요.",
  식상: "표현하고 만드는 쪽으로 기운이 많이 가요. 말·글·손으로 하는 일, 가르치고 보여 주는 일이 잘 맞아요.",
  재성: "현실 감각과 돈·일의 흐름을 읽는 눈이 밝아요. 벌이는 일이 많아지면 하나씩 끝맺는 연습이 도움이 돼요.",
  관성: "책임과 규칙 쪽으로 기운이 많이 가요. 맡은 자리는 잘 해내지만, 스스로를 너무 다그치지 않는 게 좋아요.",
  인성: "배우고 생각하는 힘이 커요. 받아들이는 건 빠른데, 밖으로 꺼내 쓰는 연습을 같이 하면 좋아요.",
};

export const GROUP_WHEN_NONE = {
  비겁: "혼자 버티는 힘보다 사람과 함께 가는 쪽이 편해요. 든든한 편이 있으면 훨씬 수월해져요.",
  식상: "속으로 담아 두는 편이라, 말이든 글이든 내보내는 자리를 일부러 만들면 좋아요.",
  재성: "돈과 현실을 계산하는 걸 덜 즐기는 편이에요. 숫자를 눈에 보이게 적어 두면 도움이 돼요.",
  관성: "틀에 매이지 않는 대신 스스로 정한 규칙이 느슨해지기 쉬워요. 마감과 약속을 밖에 걸어 두면 좋아요.",
  인성: "기대는 걸 어려워해서 혼자 애쓰기 쉬워요. 배우고 쉬는 시간을 일정에 넣어 두면 좋아요.",
};

export const STAGE = {
  장생: "새로 시작하는 기운", 목욕: "설레고 흔들리는 기운", 관대: "자신감이 붙는 기운",
  건록: "제 힘을 쓰는 기운", 제왕: "가장 센 기운", 쇠: "노련해지는 기운", 병: "쉬어 가는 기운",
  사: "멈추고 정리하는 기운", 묘: "안으로 저장하는 기운", 절: "끊고 새로 시작하는 기운",
  태: "잉태하고 계획하는 기운", 양: "준비하며 기르는 기운",
};

export const SHINSAL = {
  천을귀인: "어려울 때 돕는 사람이 나타나는 복이에요.",
  도화: "사람을 끄는 매력과 인기예요.",
  역마: "이동·여행·변화가 잦은 기운이에요.",
  화개: "예술과 사색, 혼자 깊이 파고드는 기운이에요.",
  양인: "강한 추진력과 승부욕이에요. 다루면 큰 힘이 돼요.",
  괴강: "기질이 뚜렷하고 앞에 서는 힘이에요.",
  공망: "그 자리의 일이 마음처럼 채워지지 않는 느낌이에요. 비워 두면 오히려 편한 자리예요.",
};

export const REL_MEAN = {
  천간합: "끌림과 협력", 육합: "가까운 인연과 도움", 삼합: "한편이 되어 모이는 힘",
  반합: "반쯤 모이는 힘", 방합: "같은 계절끼리 뭉침", 천간충: "생각이 부딪힘",
  충: "부딪힘·변화·이동", 형: "긴장과 조정", 해: "작은 어긋남", 파: "계획이 틀어짐",
  원진: "미묘하게 서운한 감정", 자형: "스스로를 다그침",
};

export const PALACE = {
  년주: "집안과 바깥", 월주: "일과 사회", 일주: "나와 배우자", 시주: "자식·미래·계획",
};

// ------------------------------------------------------------------ 글 만들기
// 한글 받침에 따라 조사를 고름
const jong = (w) => { const t = String(w); const c = t.charCodeAt(t.length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 !== 0; };
export const eun = (w) => w + (jong(w) ? "은" : "는");
export const ida = (w) => w + (jong(w) ? "이에요" : "예요");
const pct = (n, total) => (total ? Math.round((n / total) * 100) : 0);
const join = (xs) => xs.filter(Boolean).join(" ");

/** 나(일간) */
export function readDayMaster(c) {
  const dm = c.dayMaster;
  const d = DAYMASTER[dm.hanja];
  const yz = c.pillars[0].zhi;
  return join([
    `일간은 ${dm.hanja}${dm.ko}, ${dm.elementKo}(${dm.element})의 ${dm.yinyang}이에요. ${d.비유}에 비유해요.`,
    `${d.모습}. ${d.조심}`,
    `띠는 ${yz.animal}띠(년지 ${yz.hanja}, 입춘 기준)예요.`,
  ]);
}

/** 오행 균형 */
export function readElements(c) {
  const e = c.elements;
  const total = Object.values(e).reduce((a, b) => a + b, 0);
  const sorted = [...WX].sort((a, b) => e[b] - e[a]);
  const top = sorted[0];
  const many = [...WX].filter((k) => e[k] >= 3);
  const none = [...WX].filter((k) => e[k] === 0);
  const L = [`여덟 글자 가운데 ${WX_KO[WX.indexOf(top)]}(${top})이 ${e[top]}개로 가장 많아요(${pct(e[top], total)}%).`];
  if (many.length) {
    L.push(`${many.map((k) => `${WX_KO[WX.indexOf(k)]}(${ELEMENT[k].뜻})`).join("·")} 기운이 뚜렷하게 드러나요.`);
  }
  if (none.length) {
    L.push(`${none.map((k) => WX_KO[WX.indexOf(k)]).join("·")}은 여덟 글자에 없어요.`);
    L.push(`없다고 큰일은 아니고, 그 자리를 의식해서 채우면 돼요 — ${none.map((k) => `${WX_KO[WX.indexOf(k)]}은 ${ELEMENT[k].채움}`).join("; ")}.`);
  } else {
    L.push("다섯 기운이 모두 들어 있어서 한쪽으로 크게 치우치지는 않아요.");
  }
  return { text: join(L), top, many, none };
}

/** 십신 분포 */
export function readTenGods(c) {
  const t = c.tenGodsCount;
  const groups = {};
  for (const [k, v] of Object.entries(t)) {
    const g = TEN_GOD[k].묶음;
    groups[g] = (groups[g] || 0) + v;
  }
  const order = Object.entries(t).sort((a, b) => b[1] - a[1]);
  const strongG = Object.entries(groups).filter(([, v]) => v >= 3).sort((a, b) => b[1] - a[1]);
  const emptyG = ["비겁", "식상", "재성", "관성", "인성"].filter((g) => !groups[g]);
  const L = [];
  if (order.length && order[0][1] >= 2) {
    const tie = order.filter(([, v]) => v === order[0][1]).map(([k]) => k);
    L.push(`십신은 ${tie.join("·")}이 ${order[0][1]}개로 가장 많아요 — ${TEN_GOD[tie[0]].성향}`);
  } else if (order.length) {
    L.push("십신이 한 가지씩 고르게 퍼져 있어요. 어느 한쪽으로 쏠리지 않아서 자리에 따라 다른 모습이 나오는 편이에요.");
  }
  for (const [g] of strongG.slice(0, 2)) L.push(`${g}이 ${groups[g]}개로 두터워요. ${GROUP_WHEN_MANY[g]}`);
  for (const g of emptyG.slice(0, 2)) L.push(`${g}은 없어요. ${GROUP_WHEN_NONE[g]}`);
  return { text: join(L), groups, order };
}

/** 합·충·형 가운데 뜻 있는 것 두세 개 */
export function readRelations(c) {
  const rank = { 삼합: 6, 방합: 5, 충: 5, 천간합: 4, 육합: 4, 형: 3, 반합: 2, 원진: 2, 천간충: 2, 해: 1, 파: 1, 자형: 1 };
  const picked = [...c.relations].sort((a, b) => (rank[b.type] || 0) - (rank[a.type] || 0)).slice(0, 3);
  const L = picked.map((r) => {
    const where = r.where.split(/[–·]/).map((x) => PALACE[x]).filter(Boolean);
    const place = where.length ? `${[...new Set(where)].join("·")} 자리에서 ` : "";
    return `${r.where} ${r.what} — ${place}${REL_MEAN[r.type] || r.type}이 있어요.`;
  });
  if (!picked.length) L.push("원국 안에 두드러지는 합·충은 없어요. 그만큼 기복이 덜한 구성이에요.");
  const stars = c.shinsal.filter((s) => s.name !== "공망").slice(0, 3)
    .map((s) => `${s.name}(${s.where}주): ${SHINSAL[s.name] || ""}`);
  const kong = c.shinsal.filter((s) => s.name === "공망");
  return { text: join(L), stars, kongWhere: kong.map((k) => k.where) };
}

/** 지금 대운과 다음 대운 */
export function readDaewoon(c, nowYear = new Date().getFullYear()) {
  const dw = c.daewoon;
  if (!dw) return { text: "대운은 성별을 넣어야 계산할 수 있어요.", now: null, next: null };
  const rows = dw.pillars;
  let i = -1;
  for (let k = 0; k < rows.length; k++) if (rows[k].year <= nowYear) i = k;
  const now = i >= 0 ? rows[i] : null;
  const next = i + 1 < rows.length ? rows[i + 1] : null;
  const dm = GAN.indexOf(c.dayMaster.hanja);
  const L = [`대운은 ${dw.forward ? "순행" : "역행"}하고, 만 ${dw.startAge}세 무렵(${dw.startDate})부터 시작해요.`];
  if (!now) {
    L.push(`아직 첫 대운(${rows[0].ganzhi} ${rows[0].ko}, ${rows[0].year}년~) 전이에요.`);
  } else {
    L.push(`지금은 ${now.ganzhi} ${now.ko} 대운(${now.year}년, 만 ${now.age}세~)이에요.`);
    const g = tenOf(dm, now.index % 10);
    L.push(`천간 십신이 ${g}이라, 이 10년은 ${TEN_GOD[g].뜻} 쪽으로 무게가 실려요.`);
  }
  if (next) {
    const g2 = tenOf(dm, next.index % 10);
    L.push(`다음은 ${next.year}년부터 ${next.ganzhi} ${next.ko} 대운(${g2})이에요. 대운이 바뀌는 앞뒤 1~2년은 변화가 크게 느껴질 수 있어요.`);
  }
  return { text: join(L), now, next };
}

function tenOf(dmIdx, ganIdx) {
  const a = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  const rel = ((a[ganIdx] - a[dmIdx]) % 5 + 5) % 5;
  const same = (dmIdx % 2) === (ganIdx % 2);
  return TEN_KO[{ 0: 0, 1: 2, 2: 4, 3: 6, 4: 8 }[rel] + (same ? 0 : 1)];
}

/** 그해(세운) */
export function readSeun(c, year) {
  const s = c.seun.find((x) => x.year === year) || c.seun[0];
  if (!s) return { text: "", s: null };
  const L = [`${s.year}년은 ${s.ganzhi} ${s.ko}, ${s.animal}의 해예요.`,
    `내 일간에서 보면 천간은 ${s.ganTen}(${TEN_GOD[s.ganTen].뜻}), 지지는 ${s.zhiTen}(${TEN_GOD[s.zhiTen].뜻})이에요.`,
    `올해의 주제는 ${TEN_GOD[s.ganTen].성향}`];
  const good = s.relations.filter((r) => HARMONY_TYPES.has(r.type));
  const bad = s.relations.filter((r) => CONFLICT_TYPES.has(r.type));
  const where = (r) => {
    const p = r.where.split(/[–·]/).map((x) => PALACE[x]).filter(Boolean);
    return p.length ? [...new Set(p)].join("·") : "";
  };
  if (good.length) L.push(`원국과 ${good.map((r) => `${r.what}(${where(r)})`).join(", ")} — 그 자리에서 도움과 인연이 움직여요.`);
  if (bad.length) L.push(`${bad.map((r) => `${r.what}(${where(r)})`).join(", ")} — 그 자리에서 변화나 조정이 생기기 쉬워요. 나쁜 일이라기보다 움직이는 자리로 보면 돼요.`);
  if (!good.length && !bad.length) L.push("원국과 크게 부딪히거나 묶이는 것은 없어서, 무난하게 흘러가는 해예요.");
  return { text: join(L), s };
}

/** 한 줄 정리와 실천 팁 */
export function readSummary(c, nowYear = new Date().getFullYear()) {
  const dm = c.dayMaster;
  const el = readElements(c);
  const tg = readTenGods(c);
  const top = tg.order[0];
  const strong = top && top[1] >= 2 ? top[0] : null;
  const line = `${DAYMASTER[dm.hanja].비유} 같은 ${dm.hanja}${dm.ko} 일간에 ${WX_KO[WX.indexOf(el.top)]} 기운이 두텁고, ${strong ? `${strong}이 도드라지는` : "십신이 고르게 퍼진"} 사주예요.`;
  let tip;
  if (el.none.length) {
    const k = el.none[0];
    tip = `이번 달에 하나만 해 본다면 — ${WX_KO[WX.indexOf(k)]} 채우기: ${ELEMENT[k].채움} 가운데 하나를 생활에 넣어 보세요.`;
  } else if (top && TEN_GOD[top[0]].묶음 === "식상") {
    tip = "이번 달에 하나만 해 본다면 — 머릿속에 있는 걸 밖으로 꺼내 보세요. 짧은 글이든 만들기든 상관없어요.";
  } else if (top && TEN_GOD[top[0]].묶음 === "관성") {
    tip = "이번 달에 하나만 해 본다면 — 스스로에게 거는 기준을 한 칸만 낮춰 보세요. 쉬는 시간도 일정에 적어 두면 좋아요.";
  } else {
    tip = "이번 달에 하나만 해 본다면 — 가장 미뤄 둔 일 하나를 골라 마감 날짜를 적어 보세요.";
  }
  return { line, tip, year: nowYear };
}

/** 쪽 전체 풀이를 한 번에 */
export function readAll(c, nowYear = new Date().getFullYear()) {
  return {
    dayMaster: readDayMaster(c),
    elements: readElements(c),
    tenGods: readTenGods(c),
    relations: readRelations(c),
    daewoon: readDaewoon(c, nowYear),
    seun: readSeun(c, nowYear),
    summary: readSummary(c, nowYear),
  };
}

// ------------------------------------------------------------------ 궁합 풀이
// 두 일간이 서로를 어떤 십신으로 보는지 — 관계의 결은 여기서 가장 크게 갈린다.
// 실제로 나올 수 있는 짝은 여섯 가지뿐이다(같은 오행 둘, 낳고 받는 짝 둘, 다루고 눌리는 짝 둘).
export const PAIR_TEN = {
  비견: "같은 오행에 음양까지 같아서, 서로를 거의 '또 하나의 나'로 봐요. 설명이 길지 않아도 통하고 함께 있으면 편해요. "
    + "대신 닮은 만큼 약한 자리도 같아서, 둘 다 못 하는 일은 끝까지 안 하게 돼요. 누가 맡을지 정하기 어려운 일은 밖에서 도움을 구하는 편이 빨라요.",
  겁재: "같은 오행인데 음양이 달라요. 친구이면서 동시에 경쟁자로 느끼는 짝이에요. 함께 있으면 서로를 자극해서 더 잘하게 되지만, "
    + "비교가 시작되면 사소한 일에서 자존심 싸움이 되기 쉬워요. 돈과 몫에 관한 이야기는 미루지 말고 숫자로 먼저 정해 두세요.",
  식신: "북돋우고 돌보는 쪽은 {A}, 기대고 받는 쪽은 {B}예요. {A}에게 {B}는 돌보고 싶은 사람이고, {B}에게 {A}는 든든히 받쳐 주는 사람이에요. "
    + "음양이 같아 결이 순해서 다툼이 적고 오래 가요. 다만 주는 쪽이 조용히 지치기 쉬우니, 고맙다는 말을 {B} 쪽에서 먼저 꺼내 주는 게 이 짝의 비결이에요.",
  상관: "끌어 주는 쪽은 {A}, 배우는 쪽은 {B}예요. 음양이 달라 서로 신선하게 느껴지고 할 말도 많아요. "
    + "{A}는 {B} 앞에서 하고 싶은 말이 다 나오고, {B}는 {A}를 보살피려 해요. 다만 {A}의 말이 날카로울 때가 있으니, {B} 쪽에서 조언으로 돌려주면 둘 다 편해져요.",
  편재: "다루고 벌이는 쪽은 {A}, 버거워하는 쪽은 {B}예요. {A}에게 {B}는 뭔가 해 보고 싶은 상대이고, {B}에게 {A}는 긴장하게 만드는 상대예요. "
    + "음양이 같아 밀고 당기는 힘이 세요. 함께 일을 벌이기에는 좋지만 한쪽이 늘 주도하게 되기 쉬우니, 결정하는 차례를 번갈아 가져 보세요.",
  정재: "챙기는 쪽은 {A}, 맞춰 주는 쪽은 {B}예요. {A}에게 {B}는 아끼고 관리하고 싶은 사람이고, {B}에게 {A}는 믿고 따르게 되는 사람이에요. "
    + "음양이 달라 역할이 자연스럽게 갈려서 살림이 잘 굴러가요. 다만 역할에 갇히면 재미가 줄어드니, 둘 다 역할 바깥에서 보내는 시간을 남겨 두세요.",
};

/** 두 일간의 십신 짝을 '가·나'로 풀어 쓴 문장 */
export function pairText(aToB, bToA) {
  const key = ["비견", "겁재"].includes(aToB) ? aToB
    : ["식신", "상관", "편재", "정재"].includes(aToB) ? aToB
      : { 편인: "식신", 정인: "상관", 편관: "편재", 정관: "정재" }[aToB];
  // {A} = 주는(또는 다루는) 쪽, {B} = 받는(또는 눌리는) 쪽
  const aIsSubject = ["비견", "겁재", "식신", "상관", "편재", "정재"].includes(aToB);
  const A = aIsSubject ? "가" : "나", B = aIsSubject ? "나" : "가";
  return (PAIR_TEN[key] || "").replaceAll("{A}", A).replaceAll("{B}", B);
}

// 일주(배우자 자리)끼리 맺힐 때 관계에서 실제로 드러나는 모습
export const REL_COUPLE = {
  천간합: "겉으로 드러나는 끌림이 있어요. 처음부터 말이 통하고 눈에 들어오는 사이예요.",
  육합: "둘만의 호흡이 맞는 자리예요. 오래 붙어 있어도 덜 피곤해요.",
  삼합: "한편이 되어 같은 쪽을 보는 자리예요. 같이 뭔가를 할 때 특히 힘이 나요.",
  반합: "반쯤 한편이 되는 자리예요. 결이 비슷해서 설명이 길지 않아도 통해요.",
  방합: "같은 계절처럼 분위기가 닮았어요. 취향과 속도가 비슷한 편이에요.",
  천간충: "생각이 정면으로 갈려요. 말로 하면 금방 부딪히니 급할수록 글로 적어 보세요.",
  충: "가장 가까운 자리끼리 부딪혀요. 그만큼 서로를 움직이게 하지만, 붙어 있는 시간이 길수록 지치기 쉬워요. 각자의 시간을 지켜 주세요.",
  형: "가까워질수록 서로를 고쳐 주려 해요. 고치려는 마음을 줄이면 남는 게 많은 사이예요.",
  해: "작게 어긋나는 일이 반복되기 쉬워요. 큰 문제는 아니지만 쌓이면 서운해져요. 그때그때 말하세요.",
  파: "함께 세운 계획이 틀어지기 쉬워요. 약속은 넉넉하게 잡는 편이 좋아요.",
  원진: "이유를 꼬집기 어려운 서운함이 남기 쉬워요. 참지 말고 '그때 그 말이'라고 짚어 두면 오래 가지 않아요.",
  자형: "둘 다 스스로를 다그치는 자리예요. 서로를 몰아세우지 않게 쉬자는 말을 먼저 해 주세요.",
};

const PAL_OF = (where) => [...new Set(where.split(/[–·]/).map((x) => x.replace(/^[AB]/, "")).filter((x) => PALACE[x]))];

/** 궁합 — 여러 토막으로 나눠 길게 */
export function readCompat(r) {
  const out = [];
  const { aToB, bToA } = r.dayMaster;
  const ga = TEN_GOD[aToB].묶음, gb = TEN_GOD[bToA].묶음;

  out.push({ h: "일간끼리 — 서로를 어떻게 보나", body: [
    `두 사람의 일간만 떼어 보면, 가에게 나는 ${aToB}(${TEN_GOD[aToB].뜻}), 나에게 가는 ${bToA}(${TEN_GOD[bToA].뜻})예요. 같은 사이라도 한쪽이 보는 상대와 다른 쪽이 보는 상대는 이렇게 다를 수 있어요.`,
    aToB === bToA
      ? `둘 다 상대를 같은 자리로 봐요 — ${TEN_GOD[aToB].성향}.`
      : `가 쪽에서 보는 나는 이래요 — ${TEN_GOD[aToB].성향}. 나 쪽에서 보는 가는 이래요 — ${TEN_GOD[bToA].성향}.`,
    `${ga}과 ${gb}이 만나는 짝이에요. ${pairText(aToB, bToA)}`,
  ] });

  const dp = r.dayPillarRelations;
  const bodyDay = [];
  if (dp.length) {
    bodyDay.push(`일주는 사주에서 '나와 배우자'의 자리예요. 두 사람의 일주끼리 ${dp.map((x) => `${x.what}(${REL_MEAN[x.type]})`).join(", ")}이 맺혀 있어요.`);
    for (const x of dp) if (REL_COUPLE[x.type]) bodyDay.push(REL_COUPLE[x.type]);
  } else {
    bodyDay.push("일주는 사주에서 '나와 배우자'의 자리인데, 두 사람의 일주끼리는 합도 충도 없어요.");
    bodyDay.push("서로를 끌어당기지도 밀어내지도 않는 자리라, 첫눈에 확 끌리는 사이는 아니지만 간섭이 적어 오래 보기엔 편한 편이에요. 관계의 모양을 둘이 직접 만들어 가는 쪽에 가까워요.");
  }
  out.push({ h: "일주 — 가장 가까운 자리", body: bodyDay });

  // 자리별로 어디서 만나는지
  const hit = {};
  for (const x of r.relations) {
    const hap = HARMONY_TYPES.has(x.type);
    for (const p of PAL_OF(x.where)) {
      hit[p] = hit[p] || { 합: 0, 충: 0 };
      hit[p][hap ? "합" : "충"] += 1;
    }
  }
  const palBody = [];
  if (Object.keys(hit).length) {
    palBody.push("두 사주가 어느 자리에서 만나는지도 봐요. 기둥마다 맡은 영역이 달라서, 같은 수의 합·충이라도 어디에 붙었는지에 따라 느낌이 달라져요.");
    for (const p of ["년주", "월주", "일주", "시주"]) {
      const h = hit[p];
      if (!h) continue;
      const kind = h.합 > h.충 ? "맺는 쪽이 많아요" : h.충 > h.합 ? "부딪히는 쪽이 많아요" : "반반이에요";
      palBody.push(`${p}(${PALACE[p]}) — 합 ${h.합}, 충·형 ${h.충}. ${kind}. ${COUPLE_PALACE[p][h.합 >= h.충 ? "합" : "충"]}`);
    }
  } else {
    palBody.push("두 사주 사이에는 눈에 띄는 합도 충도 없어요. 서로의 삶을 크게 흔들지 않는 사이라, 함께 있는 시간을 일부러 만들어야 가까워지는 편이에요.");
  }
  out.push({ h: "자리별로 — 어디서 만나고 어디서 엇갈리나", body: palBody });

  const f = r.elementFill;
  const ea = r.a.elements, eb = r.b.elements;
  const both = [...WX].filter((k) => ea[k] >= 2 && eb[k] >= 2);
  const neither = [...WX].filter((k) => !ea[k] && !eb[k]);
  const elBody = [];
  if (f.aFillsB.length || f.bFillsA.length) {
    const xs = [...f.aFillsB.map((k) => `가는 나에게 없는 ${WX_KO[WX.indexOf(k)]}(${ELEMENT[k].뜻})을`), ...f.bFillsA.map((k) => `나는 가에게 없는 ${WX_KO[WX.indexOf(k)]}(${ELEMENT[k].뜻})을`)];
    elBody.push(`${xs.join(", ")} 넉넉히 가지고 있어요. 상대에게 모자란 자리를 그대로 메워 주는 셈이라, 혼자서는 잘 안 되던 일이 둘이면 되는 경우가 생겨요.`);
  } else {
    elBody.push("서로의 빈 오행을 채워 주는 관계는 아니에요. 부족한 쪽을 메우기보다, 이미 가진 것을 같이 쓰는 사이에 가까워요.");
  }
  if (both.length) elBody.push(`${both.map((k) => WX_KO[WX.indexOf(k)]).join("·")} 기운은 둘 다 두터워요. 닮아서 편한 만큼 같은 데서 같이 지치기도 하니, 그 자리에서는 서로 말려 주는 사람이 필요해요.`);
  if (neither.length) elBody.push(`${neither.map((k) => WX_KO[WX.indexOf(k)]).join("·")}은 둘 다 없어요. 그 자리는 서로 채워 줄 수 없으니 바깥에서 가져와야 해요 — ${neither.map((k) => ELEMENT[k].채움).join("; ")} 같은 것을 둘이 같이 해 보면 좋아요.`);
  out.push({ h: "오행 — 채워 주는 것과 겹치는 것", body: elBody });

  const g = r.harmonyCount, c = r.conflictCount;
  const numBody = [`두 사주 사이에서 실제로 맺어지는 합은 ${g}개, 부딪힘(충·형·해·파·원진)은 ${c}개예요. 여기에 점수를 매기지는 않아요 — 어느 쪽이 많다고 좋은 사이, 나쁜 사이가 갈리지 않기 때문이에요.`];
  if (!g && !c) numBody.push("둘 다 없다는 건 서로의 사주가 거의 간섭하지 않는다는 뜻이에요. 끌림도 마찰도 약한 대신, 두 사람이 들이는 노력이 그대로 관계가 돼요.");
  else if (c > g) numBody.push("부딪히는 자리가 더 많아요. 실제로는 '자주 움직이는 사이'로 나타나기 쉬워요 — 이사·이직·다툼·화해가 잦은 대신 서로를 가만두지 않아서 같이 변해 가요. 속도를 자주 맞춰 보는 게 이 짝의 숙제예요.");
  else if (g > c) numBody.push("묶이는 자리가 더 많아요. 붙어 있으면 편하고 마찰이 적은 대신, 둘이 함께 움직이느라 각자의 일이 뒤로 밀리기 쉬워요. 혼자 하는 시간을 서로 지켜 주면 오래 가요.");
  else numBody.push("맺는 자리와 부딪히는 자리가 같아요. 좋을 때와 어긋날 때의 낙차가 있는 편이라, 어긋났을 때 쓰는 방법을 미리 정해 두면 훨씬 수월해요.");
  out.push({ h: "숫자로 보면", body: numBody });

  const line = `${dp.length ? "가장 가까운 일주 자리" : "일과 사회를 맡는 월주 자리"}를 중심으로 보면, ${g > c ? "맺는 쪽이 더 많은" : c > g ? "부딪히며 함께 움직이는" : "맺힘과 부딪힘이 반반인"} 짝이에요. `
    + (dp.length ? "가장 가까운 자리가 서로 맞물려 있어서 관계의 온도가 빨리 올라가요." : "가장 가까운 자리는 비어 있어서, 관계의 모양을 둘이 직접 만들어 가게 돼요.");
  return { sections: out, line };
}

const COUPLE_PALACE = {
  년주: { 합: "집안·오래된 친구 쪽에서 서로를 반기기 쉬운 자리예요.", 충: "집안이나 자라 온 배경 쪽에서 생각이 갈리기 쉬운 자리예요." },
  월주: { 합: "일과 사회생활 쪽에서 손발이 맞는 자리예요. 같이 일하거나 같이 사람을 만나기에 좋아요.", 충: "일과 사회생활 쪽에서 속도와 기준이 갈리기 쉬운 자리예요. 서로의 일에는 한 발 떨어져 있는 편이 편해요." },
  일주: { 합: "나와 배우자의 자리가 직접 맞물려요. 함께 지내는 시간이 길수록 편안해져요.", 충: "가장 가까운 자리가 부딪혀요. 붙어 있는 시간이 길수록 피로가 쌓이니 각자의 자리를 꼭 남겨 두세요." },
  시주: { 합: "앞으로의 계획과 아이·미래 쪽에서 뜻이 모이는 자리예요.", 충: "앞으로의 계획 쪽에서 그리는 그림이 달라요. 먼 이야기일수록 자주 맞춰 봐야 해요." },
};

// ------------------------------------------------------------------ 일진 달력 풀이
const DAY_RANK = { 삼합: 6, 방합: 5, 충: 5, 천간합: 4, 육합: 4, 형: 3, 반합: 2, 원진: 2, 천간충: 2, 해: 1, 파: 1, 자형: 1 };

/** 하루 — 네댓 문단 */
export function readIljiDay(d) {
  const L = [];
  L.push(`${d.ganzhi} ${d.ko}일. 천간 ${d.gan}(${d.ko[0]})${jong(d.ko[0]) ? "은" : "는"} 내 일간에서 보면 ${ida(d.ten)} — ${DAY_TEN[d.ten]}`);
  L.push(`지지 ${d.zhi}(${d.ko[1]})${jong(d.ko[1]) ? "은" : "는"} ${ida(d.zhiTen)}. ${DAY_ZHI[d.zhiTen]}`);

  const rel = [...d.rel].sort((a, b) => (DAY_RANK[b.type] || 0) - (DAY_RANK[a.type] || 0));
  const said = new Set();
  for (const x of rel) {
    const hap = HARMONY_TYPES.has(x.type);
    for (const p of PAL_OF(x.where)) {
      const k = `${p}|${hap}`;
      if (said.has(k) || said.size >= 2) continue;
      said.add(k);
      L.push(`${x.what} — ${p}(${PALACE[p]})와 ${hap ? "맺어져요" : "부딪혀요"}. ${PALACE_DAY[p][hap ? "합" : "충"]}`);
    }
  }
  if (!rel.length) L.push("이날 간지는 내 원국과 맺히는 것도 부딪히는 것도 없어요. 바깥에서 밀고 당기는 힘이 적은, 내 뜻대로 쓰기 좋은 날이에요.");

  if (d.tianyi) L.push("천을귀인이 드는 날이에요. 어려운 부탁을 꺼내거나 도움을 청하기에 그중 나은 날로 봐요.");
  if (d.kongmang) L.push("공망이 드는 날이에요. 애쓴 만큼 손에 잡히는 게 없다고 느끼기 쉬워요. 큰 기대를 거는 일보다 비워 두는 일에 맞는 날이에요.");
  if (d.same) L.push("내 일주와 똑같은 간지의 날이에요. 60일에 한 번 돌아오는 날이라, 지난 두 달을 돌아보고 다음 두 달을 적어 두기 좋아요.");

  L.push(DAY_LEVEL[d.level]);
  return L;
}

/** 한 달(월주 토막) — 두세 문단 */
export function readIljiMonth(seg) {
  const L = [`${seg.ganzhi} ${seg.ko}월. 천간은 ${seg.ten}, 지지는 ${ida(seg.zhiTen)}. ${ida(MONTH_TEN[seg.ten])} — ${MONTH_TEN2[seg.ten]}`];
  const said = new Set();
  for (const x of [...seg.relations].sort((a, b) => (DAY_RANK[b.type] || 0) - (DAY_RANK[a.type] || 0))) {
    const hap = HARMONY_TYPES.has(x.type);
    for (const p of PAL_OF(x.where)) {
      const k = `${p}|${hap}`;
      if (said.has(k) || said.size >= 2) continue;
      said.add(k);
      L.push(`${x.what} — ${p}(${PALACE[p]})와 ${hap ? "맺어져요" : "부딪혀요"}. ${PALACE_MONTH[p][hap ? "합" : "충"]}`);
    }
  }
  if (!said.size) L.push("이 달 월주는 내 원국과 뚜렷하게 맺거나 부딪히는 게 없어요. 달 전체의 색이 옅은 만큼, 하루하루의 일진이 더 크게 느껴지는 달이에요.");
  return L;
}

// ------------------------------------------------------------------ 띠별 운세 풀이
const DDI_LINE = {
  본명년: "내 띠의 해예요. 한 바퀴 돌아 새로 시작하는 느낌이라 마음이 들뜨기 쉬워요.",
  충: "올해와 부딪혀요. 이사·이직·여행처럼 움직임이 생기기 쉬운 해예요.",
  육합: "올해와 잘 맞아요. 도와주는 사람과 인연이 붙는 해예요.",
  삼합: "올해와 한편이 돼요. 같이 하는 일이 잘 풀려요.",
  방합: "올해와 같은 계절이라 기운이 뭉쳐요.",
  형: "긴장과 조정이 있는 해예요. 서류와 약속을 꼼꼼히 보면 좋아요.",
  자형: "스스로를 다그치기 쉬운 해예요. 쉬는 날을 먼저 잡아 두세요.",
  해: "작게 어긋나는 일이 생길 수 있어요. 일정을 여유 있게 잡으세요.",
  파: "계획이 틀어지기 쉬워요. 대안을 하나 더 두면 편해요.",
  원진: "미묘하게 서운한 감정이 생기기 쉬워요. 말로 풀어 두세요.",
};

export function readDdiRow(row, year) {
  if (!row.relations.length && !row.samjae) return `${year}년과 특별한 충도 합도 없어요. 큰 기복 없이 무난하게 흘러가는 해예요.`;
  const L = row.relations.map((r) => DDI_LINE[r.type]).filter(Boolean);
  if (row.samjae) L.push(`삼재 가운데 ${row.samjae}예요. 나쁜 일이 생긴다는 뜻이 아니라, 무리하지 말라는 신호로 보면 돼요.`);
  return join([...new Set(L)]);
}

export const DDI_FOOT = [
  "띠별 운세는 태어난 해의 지지 하나만 보는 아주 큰 그림이에요. 같은 띠라도 사주 전체에 따라 많이 달라요.",
  "띠는 1월 1일이나 설날이 아니라 입춘에 바뀌어요. 1~2월에 태어났다면 생일로 확인해 보세요.",
];

export const DISCLAIMER = "사주는 재미와 자기 이해를 위한 것이에요. 건강·돈·법·진로의 큰 결정은 사주로 정하지 말고 전문가와 본인 판단을 먼저 보세요.";
