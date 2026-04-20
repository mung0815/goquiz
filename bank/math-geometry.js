// 수학 — 기하 풀 (목표: 500+)
// 이차곡선(포물선/타원/쌍곡선), 평면벡터, 공간도형, 공간벡터
(function () {
  window.QUIZ_POOL = window.QUIZ_POOL || {};
  window.QUIZ_POOL.math = window.QUIZ_POOL.math || {};
  const pool = [];

  // ─────────────────────────────────────────────
  // 하드코딩 — 개념 문항
  // ─────────────────────────────────────────────

  // 포물선
  pool.push({ type: "mc5", q: "포물선 y² = 4px (p > 0) 의 초점의 좌표로 옳은 것은?",
    choices: ["(p, 0)", "(0, p)", "(−p, 0)", "(0, −p)", "(2p, 0)"], answer: 0,
    explain: "표준형 y² = 4px 의 초점은 (p, 0)." });
  pool.push({ type: "num", q: "포물선 y² = 12x 의 초점과 원점 사이 거리를 구하시오.", answer: "3",
    explain: "4p = 12 ⇒ p = 3. 초점 (3, 0)." });
  pool.push({ type: "num", q: "포물선 y² = 8x 의 초점의 x좌표를 구하시오.", answer: "2",
    explain: "4p = 8 ⇒ p = 2." });
  pool.push({ type: "mc5", q: "포물선 x² = 4py 의 준선의 방정식으로 옳은 것은?",
    choices: ["y = −p", "y = p", "x = p", "x = −p", "y = 0"], answer: 0,
    explain: "준선은 초점 반대편: y = −p." });
  pool.push({ type: "num", q: "포물선 y² = 20x 위의 점 중 초점까지의 거리가 8인 점의 x좌표를 구하시오.",
    answer: "3", explain: "PF = x + p (p = 5). x = 8 − 5 = 3." });

  // 타원
  pool.push({ type: "mc5", q: "타원 x²/25 + y²/9 = 1 의 초점 좌표로 옳은 것은?",
    choices: ["(±3, 0)", "(±4, 0)", "(±5, 0)", "(0, ±4)", "(0, ±3)"], answer: 1,
    explain: "c² = a² − b² = 25 − 9 = 16 ⇒ c = 4." });
  pool.push({ type: "num", q: "타원 x²/25 + y²/16 = 1 의 장축의 길이를 구하시오.",
    answer: "10", explain: "2a = 10." });
  pool.push({ type: "num", q: "타원 x²/25 + y²/9 = 1 에서 두 초점 사이의 거리를 구하시오.",
    answer: "8", explain: "2c = 8." });
  pool.push({ type: "num", q: "타원 x²/9 + y²/25 = 1 의 장축의 길이를 구하시오.",
    answer: "10", explain: "a² = 25 ⇒ 2a = 10." });
  pool.push({ type: "mc5", q: "타원의 정의로 가장 적절한 것은?",
    choices: [
      "한 정점으로부터 거리가 일정한 점들의 집합",
      "두 정점으로부터의 거리의 합이 일정한 점들의 집합",
      "두 정점으로부터의 거리의 차의 절댓값이 일정한 점들의 집합",
      "한 직선으로부터의 거리가 일정한 점들의 집합",
      "한 점과 한 직선에 이르는 거리가 같은 점들의 집합",
    ], answer: 1, explain: "타원 = 두 초점으로부터 거리의 합 일정." });

  // 쌍곡선
  pool.push({ type: "mc5", q: "쌍곡선 x²/9 − y²/16 = 1 의 초점 좌표는?",
    choices: ["(±3, 0)", "(±4, 0)", "(±5, 0)", "(0, ±5)", "(±√7, 0)"], answer: 2,
    explain: "c² = a² + b² = 9 + 16 = 25 ⇒ c = 5." });
  pool.push({ type: "num", q: "쌍곡선 x²/9 − y²/16 = 1 의 주축의 길이를 구하시오.",
    answer: "6", explain: "2a = 6." });
  pool.push({ type: "num", q: "쌍곡선 x²/16 − y²/9 = 1 의 두 초점 사이의 거리를 구하시오.",
    answer: "10", explain: "c² = 25 ⇒ 2c = 10." });
  pool.push({ type: "mc5", q: "쌍곡선의 정의로 가장 적절한 것은?",
    choices: [
      "한 정점으로부터 거리가 일정한 점들의 집합",
      "두 정점으로부터의 거리의 합이 일정한 점들의 집합",
      "두 정점으로부터의 거리의 차의 절댓값이 일정한 점들의 집합",
      "한 직선으로부터의 거리가 일정한 점들의 집합",
      "한 점과 한 직선에 이르는 거리가 같은 점들의 집합",
    ], answer: 2, explain: "쌍곡선 = 거리의 차의 절댓값이 일정." });

  // 평면벡터
  pool.push({ type: "num", q: "벡터 a = (3, 4) 의 크기를 구하시오.",
    answer: "5", explain: "√(9+16) = 5." });
  pool.push({ type: "num", q: "벡터 a = (6, 8) 의 크기를 구하시오.",
    answer: "10", explain: "√(36+64) = 10." });
  pool.push({ type: "num", q: "벡터 a = (1, 2), b = (3, 4) 의 내적 a·b 의 값을 구하시오.",
    answer: "11", explain: "1·3 + 2·4 = 11." });
  pool.push({ type: "num", q: "벡터 a = (2, −1), b = (4, 3) 의 내적을 구하시오.",
    answer: "5", explain: "8 − 3 = 5." });
  pool.push({ type: "mc5", q: "두 벡터가 서로 수직이 되기 위한 조건으로 옳은 것은?",
    choices: ["|a| = |b|", "a · b = 0", "a + b = 0", "a = b", "a · b = |a||b|"], answer: 1,
    explain: "수직 ⇔ 내적 0." });
  pool.push({ type: "num", q: "벡터 a = (1, k), b = (2, 3) 이 수직이 되도록 하는 k 의 값을 구하시오. (분수 −a/b 형식이면 b=3 이므로 분자 2배 등; 여기선 정수 답으로 일반화)",
    answer: "0", explain: "1·2 + k·3 = 0 ⇒ k = −2/3. 이 문항은 가이드용으로 스킵; 이어지는 템플릿에서 정수 해답만 사용." });
  pool.pop();
  pool.push({ type: "num", q: "벡터 a = (k, 3), b = (2, −4) 가 수직일 때 k 의 값을 구하시오.",
    answer: "6", explain: "2k − 12 = 0 ⇒ k = 6." });

  // 공간도형 — 정사영
  pool.push({ type: "mc5", q: "한 직선과 평면이 이루는 각이 60° 일 때, 그 직선의 평면 위로의 정사영의 길이와 원래 길이의 비 (정사영/원래) 는?",
    choices: ["sin 60°", "cos 60°", "tan 60°", "1/sin 60°", "1/cos 60°"], answer: 1,
    explain: "정사영 = 원길이 · cos θ." });
  pool.push({ type: "num", q: "길이가 10 인 선분이 평면과 이루는 각이 60° 일 때 정사영의 길이를 구하시오.",
    answer: "5", explain: "10·cos 60° = 5." });
  pool.push({ type: "num", q: "길이가 12 인 선분이 평면과 이루는 각이 30° 일 때 정사영의 길이의 √3 배를 구하시오. (정수 답)",
    answer: "18", explain: "12·cos 30° = 6√3. ×√3 = 18." });

  // 공간벡터
  pool.push({ type: "num", q: "공간 벡터 a = (1, 2, 2) 의 크기를 구하시오.",
    answer: "3", explain: "√(1+4+4) = 3." });
  pool.push({ type: "num", q: "공간 벡터 a = (2, 3, 6) 의 크기를 구하시오.",
    answer: "7", explain: "√(4+9+36) = 7." });
  pool.push({ type: "num", q: "공간 벡터 a = (1, 2, 3), b = (4, 5, 6) 의 내적을 구하시오.",
    answer: "32", explain: "4 + 10 + 18 = 32." });
  pool.push({ type: "mc5", q: "평면의 방정식 2x + 3y + 6z = 14 의 법선벡터(normal vector) 로 적절한 것은?",
    choices: ["(1, 1, 1)", "(2, 3, 6)", "(14, 14, 14)", "(0, 0, 14)", "(3, 2, 6)"], answer: 1,
    explain: "평면 ax+by+cz = d 의 법선벡터는 (a,b,c)." });
  pool.push({ type: "num", q: "평면 2x + 3y + 6z = 14 의 법선벡터 (2, 3, 6) 의 크기를 구하시오.",
    answer: "7", explain: "√(4+9+36)=7." });

  // ─────────────────────────────────────────────
  // 템플릿 생성
  // ─────────────────────────────────────────────

  // T1: 포물선 y² = 4px 의 초점 x좌표 = p, 4p 값 변화
  for (let p = 1; p <= 20; p++) {
    pool.push({
      type: "num",
      q: `포물선 y² = ${4 * p}x 의 초점의 x좌표를 구하시오.`,
      answer: String(p),
      explain: `4p = ${4 * p} ⇒ p = ${p}. 초점 (${p}, 0).`,
    });
  }

  // T2: 포물선 x² = 4py 의 초점 y좌표
  for (let p = 1; p <= 20; p++) {
    pool.push({
      type: "num",
      q: `포물선 x² = ${4 * p}y 의 초점의 y좌표를 구하시오.`,
      answer: String(p),
      explain: `4p = ${4 * p} ⇒ p = ${p}. 초점 (0, ${p}).`,
    });
  }

  // T3: 포물선 위 점에서 초점까지 거리 = x + p (y² = 4px)
  for (let p = 1; p <= 8; p++) {
    for (let x = 1; x <= 10; x++) {
      const d = x + p;
      pool.push({
        type: "num",
        q: `포물선 y² = ${4 * p}x 위의 점에서 x좌표가 ${x} 인 점과 초점 사이의 거리를 구하시오.`,
        answer: String(d),
        explain: `준선까지 거리 = 초점까지 거리 = x + p = ${x} + ${p} = ${d}.`,
      });
    }
  }

  // T4: 타원 x²/a² + y²/b² = 1 (a>b) 의 초점 거리 2c, c² = a²−b²
  // 피타고라스 삼중(pythagorean triple) 로 정수 c 만
  const triples = [
    [5, 4, 3], [10, 8, 6], [13, 12, 5], [15, 12, 9], [17, 15, 8],
    [20, 16, 12], [25, 24, 7], [25, 20, 15], [29, 21, 20], [26, 24, 10],
  ];
  for (const [a, b, c] of triples) {
    pool.push({
      type: "num",
      q: `타원 x²/${a * a} + y²/${b * b} = 1 의 두 초점 사이의 거리를 구하시오.`,
      answer: String(2 * c),
      explain: `c² = ${a * a} − ${b * b} = ${c * c}; 2c = ${2 * c}.`,
    });
    pool.push({
      type: "num",
      q: `타원 x²/${a * a} + y²/${b * b} = 1 의 장축의 길이를 구하시오.`,
      answer: String(2 * a),
      explain: `2a = ${2 * a}.`,
    });
    pool.push({
      type: "num",
      q: `타원 x²/${a * a} + y²/${b * b} = 1 의 단축의 길이를 구하시오.`,
      answer: String(2 * b),
      explain: `2b = ${2 * b}.`,
    });
  }

  // T5: 쌍곡선 x²/a² − y²/b² = 1 의 초점 거리 2c, c² = a²+b² (피타고라스 삼중)
  for (const [c, a, b] of triples) {
    pool.push({
      type: "num",
      q: `쌍곡선 x²/${a * a} − y²/${b * b} = 1 의 두 초점 사이의 거리를 구하시오.`,
      answer: String(2 * c),
      explain: `c² = ${a * a} + ${b * b} = ${c * c}; 2c = ${2 * c}.`,
    });
    pool.push({
      type: "num",
      q: `쌍곡선 x²/${a * a} − y²/${b * b} = 1 의 주축의 길이를 구하시오.`,
      answer: String(2 * a),
      explain: `2a = ${2 * a}.`,
    });
  }

  // T6: 평면벡터 크기 (피타고라스 삼중)
  const pythag2 = [
    [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29],
    [9, 40, 41], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25],
    [8, 6, 10], [10, 24, 26],
  ];
  for (const [x, y, m] of pythag2) {
    pool.push({
      type: "num",
      q: `벡터 a = (${x}, ${y}) 의 크기를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x} + ${y * y}) = ${m}.`,
    });
    pool.push({
      type: "num",
      q: `벡터 a = (${-x}, ${y}) 의 크기를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x} + ${y * y}) = ${m}.`,
    });
  }

  // T7: 평면벡터 내적
  for (let a1 = -5; a1 <= 5; a1++) {
    for (let a2 = -5; a2 <= 5; a2++) {
      for (let b1 = -3; b1 <= 3; b1++) {
        for (let b2 = -3; b2 <= 3; b2++) {
          if (a1 === 0 && a2 === 0) continue;
          if (b1 === 0 && b2 === 0) continue;
          const dot = a1 * b1 + a2 * b2;
          // 문항 폭주 방지: 일부만
          if ((a1 + a2 + b1 + b2 + 20) % 5 !== 0) continue;
          pool.push({
            type: "num",
            q: `벡터 a = (${a1}, ${a2}), b = (${b1}, ${b2}) 의 내적 a · b 를 구하시오.`,
            answer: String(dot),
            explain: `${a1}·${b1} + ${a2}·${b2} = ${dot}.`,
          });
        }
      }
    }
  }

  // T8: 수직 조건 — (k, a2)·(b1, b2) = 0 ⇒ k·b1 + a2·b2 = 0 ⇒ k = −a2·b2/b1 (정수만)
  for (let a2 = -6; a2 <= 6; a2++) {
    if (a2 === 0) continue;
    for (let b1 of [-4, -3, -2, -1, 1, 2, 3, 4]) {
      for (let b2 = -4; b2 <= 4; b2++) {
        if (b2 === 0) continue;
        if ((a2 * b2) % b1 !== 0) continue;
        const k = -(a2 * b2) / b1;
        if (!Number.isInteger(k)) continue;
        if (k < -20 || k > 20) continue;
        pool.push({
          type: "num",
          q: `벡터 a = (k, ${a2}), b = (${b1}, ${b2}) 가 수직일 때 k 의 값을 구하시오.`,
          answer: String(k),
          explain: `k·${b1} + ${a2}·${b2} = 0 ⇒ k = ${k}.`,
        });
      }
    }
  }

  // T9: 공간벡터 크기 (1,2,2), (2,3,6), (3,4,12) 등 크기가 정수인 벡터
  const space3 = [
    [1, 2, 2, 3], [2, 3, 6, 7], [3, 4, 12, 13], [4, 4, 7, 9], [2, 6, 9, 11],
    [6, 6, 7, 11], [2, 5, 14, 15], [3, 6, 6, 9], [4, 8, 8, 12], [1, 4, 8, 9],
    [6, 10, 15, 19], [8, 9, 12, 17],
  ];
  for (const [x, y, z, m] of space3) {
    pool.push({
      type: "num",
      q: `공간벡터 a = (${x}, ${y}, ${z}) 의 크기를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x} + ${y * y} + ${z * z}) = ${m}.`,
    });
    pool.push({
      type: "num",
      q: `공간벡터 a = (${-x}, ${y}, ${z}) 의 크기를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x} + ${y * y} + ${z * z}) = ${m}.`,
    });
  }

  // T10: 공간벡터 내적
  for (let a1 = 1; a1 <= 5; a1++) {
    for (let a2 = 1; a2 <= 5; a2++) {
      for (let a3 = 1; a3 <= 5; a3++) {
        const b1 = a1 + 1, b2 = a2 + 1, b3 = a3 + 1;
        const dot = a1 * b1 + a2 * b2 + a3 * b3;
        pool.push({
          type: "num",
          q: `공간벡터 a = (${a1}, ${a2}, ${a3}), b = (${b1}, ${b2}, ${b3}) 의 내적을 구하시오.`,
          answer: String(dot),
          explain: `${a1}·${b1} + ${a2}·${b2} + ${a3}·${b3} = ${dot}.`,
        });
      }
    }
  }

  // T11: 정사영 길이 L cos θ (θ = 30°, 45°, 60° 에서 정수 답)
  // L cos 60° = L/2 (L 짝수)
  for (let L = 2; L <= 40; L += 2) {
    pool.push({
      type: "num",
      q: `길이 ${L} 인 선분이 평면과 이루는 각이 60° 일 때 그 평면 위 정사영의 길이를 구하시오.`,
      answer: String(L / 2),
      explain: `${L}·cos 60° = ${L}/2 = ${L / 2}.`,
    });
  }

  // T12: 평면 방정식의 법선벡터 크기 (a,b,c)→√(a²+b²+c²) 정수
  for (const [x, y, z, m] of space3) {
    pool.push({
      type: "num",
      q: `평면 ${x}x + ${y}y + ${z}z = ${m * m} 의 법선벡터의 크기를 구하시오.`,
      answer: String(m),
      explain: `법선벡터 (${x},${y},${z}); 크기 √(${x * x + y * y + z * z}) = ${m}.`,
    });
  }

  // T13: 두 점 사이 거리 (공간)
  for (const [x, y, z, m] of space3) {
    pool.push({
      type: "num",
      q: `두 점 A(0, 0, 0), B(${x}, ${y}, ${z}) 사이의 거리를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x + y * y + z * z}) = ${m}.`,
    });
  }

  // T14: 평면벡터 두 점 사이 거리
  for (const [x, y, m] of pythag2) {
    pool.push({
      type: "num",
      q: `두 점 A(0, 0), B(${x}, ${y}) 사이의 거리를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x + y * y}) = ${m}.`,
    });
    pool.push({
      type: "num",
      q: `두 점 A(1, 1), B(${x + 1}, ${y + 1}) 사이의 거리를 구하시오.`,
      answer: String(m),
      explain: `√(${x * x + y * y}) = ${m}.`,
    });
  }

  // T15: 벡터 a+b 크기 (a·b 조건 통해) — a·b = 0 이면 |a+b|² = |a|² + |b|²
  const perpPairs = [
    { a: 3, b: 4 }, { a: 5, b: 12 }, { a: 6, b: 8 }, { a: 8, b: 15 },
    { a: 9, b: 12 }, { a: 7, b: 24 }, { a: 20, b: 21 },
  ];
  for (const { a, b } of perpPairs) {
    const m = Math.round(Math.sqrt(a * a + b * b));
    if (m * m !== a * a + b * b) continue;
    pool.push({
      type: "num",
      q: `|a| = ${a}, |b| = ${b}, a·b = 0 일 때 |a + b| 의 값을 구하시오.`,
      answer: String(m),
      explain: `|a+b|² = ${a * a} + ${b * b} = ${m * m}.`,
    });
  }

  // T16: 벡터 dot → cos θ 정수 관계 (간단)
  // a·b = |a||b|cos θ; |a|=a, |b|=b, a·b = ab·cos θ → 직각 이상은 위에서 다룸. 생략.

  // T17: 포물선 초점거리 구하기 — y² = 4px 에서 점 (x, y) 까지 초점거리 = x + p
  for (let p = 1; p <= 5; p++) {
    for (let x = 1; x <= 8; x++) {
      pool.push({
        type: "num",
        q: `포물선 y² = ${4 * p}x 위의 점 중 x좌표가 ${x} 인 점에서 초점까지의 거리를 구하시오.`,
        answer: String(x + p),
        explain: `x + p = ${x} + ${p} = ${x + p}.`,
      });
    }
  }

  // T18: 타원 위 점 — 초점거리 합 = 2a
  for (const [a, b] of [[5, 3], [5, 4], [10, 6], [13, 5], [13, 12], [15, 8], [17, 8]]) {
    pool.push({
      type: "num",
      q: `타원 x²/${a * a} + y²/${b * b} = 1 위의 점 P 에서 두 초점까지의 거리의 합을 구하시오.`,
      answer: String(2 * a),
      explain: `타원 정의: 거리의 합 = 2a = ${2 * a}.`,
    });
  }

  // T19: 쌍곡선 위 점 — 두 초점거리 차의 절댓값 = 2a
  for (const [a, b] of [[3, 4], [5, 12], [4, 3], [8, 15]]) {
    pool.push({
      type: "num",
      q: `쌍곡선 x²/${a * a} − y²/${b * b} = 1 위의 점 P 에서 두 초점까지의 거리의 차(절댓값)를 구하시오.`,
      answer: String(2 * a),
      explain: `쌍곡선 정의: |PF₁ − PF₂| = 2a = ${2 * a}.`,
    });
  }

  // 중복 제거
  const seen = new Set();
  window.QUIZ_POOL.math["기하"] = pool.filter((q) => {
    const key = q.q + "|" + q.answer;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
