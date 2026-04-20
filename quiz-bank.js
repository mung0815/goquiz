// 과목/영역 메타데이터.
// 실제 문제는 bank/*.js 가 window.QUIZ_POOL[subjectKey][subKey] 배열에 등록한다.
// 한 영역당 500문제 이상의 풀에서 매 퀴즈마다 10문제를 무작위로 추출한다.

window.QUIZ_BANK = {
  korean: {
    name: "국어",
    color: "#F6D860", // post-it yellow
    icon: "📖",
    subs: ["공통", "화법과 작문", "언어와 매체"],
  },
  math: {
    name: "수학",
    color: "#8FC5E8", // post-it blue
    icon: "📐",
    subs: ["공통", "확률과 통계", "미적분", "기하"],
  },
  english: {
    name: "영어",
    color: "#B8D9A3", // post-it green
    icon: "🔤",
    subs: ["공통"],
  },
  history: {
    name: "한국사",
    color: "#E8B88F", // post-it kraft
    icon: "🏛️",
    subs: ["공통"],
  },
  social: {
    name: "사회탐구",
    color: "#C7A3D9", // post-it purple
    icon: "🌏",
    subs: [
      "생활과 윤리",
      "윤리와 사상",
      "한국지리",
      "세계지리",
      "동아시아사",
      "세계사",
      "경제",
      "정치와 법",
      "사회·문화",
    ],
  },
  science: {
    name: "과학탐구",
    color: "#F4A6A6", // post-it pink
    icon: "🔬",
    subs: [
      "물리학Ⅰ",
      "화학Ⅰ",
      "생명과학Ⅰ",
      "지구과학Ⅰ",
      "물리학Ⅱ",
      "화학Ⅱ",
      "생명과학Ⅱ",
      "지구과학Ⅱ",
    ],
  },
};

// bank/*.js 가 채우는 풀 컨테이너
//
// 풀 항목 형식 — 둘 중 하나:
//   1) 지문 그룹 (수능 스타일): { passage, source?, items: [{type,q,...}, ...] }
//      → 셔플·출제 시 items 는 "통째로" 묶여서 뽑힌다 (분리 금지)
//   2) 단독 문제: { type, q, choices?, answer, explain }
window.QUIZ_POOL = window.QUIZ_POOL || {};

// 내부: Fisher–Yates 셔플
function _shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 풀에서 n문제를 무작위로 뽑아 flat list 로 반환한다.
// 지문 그룹은 통째로 뽑히며, 각 문제에 그룹 메타가 덧붙는다:
//   _groupId, _groupIdx (1-base), _groupTotal
window.pickRandomQuestions = function (subjectKey, subKey, n) {
  const pool = (window.QUIZ_POOL[subjectKey] && window.QUIZ_POOL[subjectKey][subKey]) || [];
  if (pool.length === 0) return [];

  const shuffled = _shuffle(pool);
  const result = [];
  let gid = 0;

  // 1차 greedy: 그룹/단독을 통째로 담되 n을 초과하면 건너뛴다
  for (const item of shuffled) {
    if (result.length >= n) break;
    const isGroup = Array.isArray(item.items);
    const size = isGroup ? item.items.length : 1;
    if (result.length + size > n) continue;

    if (isGroup) {
      const thisGid = `g${gid++}`;
      item.items.forEach((q, i) => {
        result.push({
          ...q,
          passage: item.passage,
          source: item.source,
          _groupId: thisGid,
          _groupIdx: i + 1,
          _groupTotal: item.items.length,
        });
      });
    } else {
      result.push({ ...item });
    }
  }
  return result.slice(0, n);
};

// 풀의 총 문항 수 (그룹 내부 문항까지 합산)
window.getPoolSize = function (subjectKey, subKey) {
  const pool = (window.QUIZ_POOL[subjectKey] && window.QUIZ_POOL[subjectKey][subKey]) || [];
  return pool.reduce(
    (acc, item) => acc + (Array.isArray(item.items) ? item.items.length : 1),
    0
  );
};
