// 수학 — 확률과 통계 풀 (목표: 500+)
// 순열·조합, 이항정리, 중복조합, 확률, 이산확률분포, 이항/정규분포, 추정
(function () {
  window.QUIZ_POOL = window.QUIZ_POOL || {};
  window.QUIZ_POOL.math = window.QUIZ_POOL.math || {};
  const pool = [];

  const fact = (n) => {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  };
  const P = (n, r) => {
    let v = 1;
    for (let i = 0; i < r; i++) v *= n - i;
    return v;
  };
  const C = (n, r) => {
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    let v = 1;
    for (let i = 0; i < r; i++) v = (v * (n - i)) / (i + 1);
    return Math.round(v);
  };
  const H = (n, r) => C(n + r - 1, r); // 중복조합

  // ─────────────────────────────────────────────
  // 하드코딩
  // ─────────────────────────────────────────────

  pool.push({ type: "num", q: "5! 의 값을 구하시오.", answer: "120", explain: "5·4·3·2·1 = 120." });
  pool.push({ type: "num", q: "6! 의 값을 구하시오.", answer: "720", explain: "720." });
  pool.push({ type: "num", q: "P(5,2) = 5·4 의 값을 구하시오.", answer: "20", explain: "순열 P(5,2) = 20." });
  pool.push({ type: "num", q: "C(6,2) 의 값을 구하시오.", answer: "15", explain: "6·5/2 = 15." });
  pool.push({ type: "num", q: "C(7,3) 의 값을 구하시오.", answer: "35", explain: "7·6·5 / 6 = 35." });
  pool.push({ type: "num", q: "C(10,2) 의 값을 구하시오.", answer: "45", explain: "10·9/2." });
  pool.push({ type: "num", q: "서로 다른 5개 문자를 일렬로 나열하는 방법의 수를 구하시오.", answer: "120", explain: "5! = 120." });
  pool.push({ type: "num", q: "남자 3명, 여자 4명 중에서 대표 2명을 뽑는 방법의 수를 구하시오.", answer: "21",
    explain: "C(7,2) = 21." });
  pool.push({ type: "num", q: "A, B, C, D, E 5개의 문자 중 서로 다른 3개를 택하여 일렬로 배열하는 방법의 수를 구하시오.",
    answer: "60", explain: "P(5,3) = 60." });
  pool.push({ type: "num", q: "같은 종류의 사과 3개와 같은 종류의 배 2개를 일렬로 나열하는 방법의 수를 구하시오.",
    answer: "10", explain: "5!/(3!·2!) = 10." });
  pool.push({ type: "num", q: "서로 다른 7명 중 회장 1명, 부회장 1명을 뽑는 방법의 수를 구하시오.",
    answer: "42", explain: "P(7,2) = 42." });
  pool.push({ type: "num", q: "서로 다른 6개 과일 중 3개를 택하는 방법의 수를 구하시오.",
    answer: "20", explain: "C(6,3) = 20." });

  // 이항정리
  pool.push({ type: "num", q: "(1 + x)^5 의 전개식에서 x² 의 계수를 구하시오.", answer: "10", explain: "C(5,2) = 10." });
  pool.push({ type: "num", q: "(1 + x)^6 의 전개식에서 x³ 의 계수를 구하시오.", answer: "20", explain: "C(6,3) = 20." });
  pool.push({ type: "num", q: "(1 + x)^8 의 전개식에서 x⁴ 의 계수를 구하시오.", answer: "70", explain: "C(8,4) = 70." });
  pool.push({ type: "num", q: "(2 + x)^4 의 전개식에서 x² 의 계수를 구하시오.", answer: "24",
    explain: "C(4,2)·2² = 6·4 = 24." });

  // 중복조합
  pool.push({ type: "num", q: "서로 다른 3종류의 사탕에서 총 5개를 고르는 경우의 수 (중복 허용)를 구하시오.",
    answer: "21", explain: "H(3,5) = C(7,5) = 21." });
  pool.push({ type: "num", q: "방정식 x + y + z = 5 의 음이 아닌 정수 해의 개수를 구하시오.",
    answer: "21", explain: "H(3,5) = 21." });

  // 확률
  pool.push({ type: "num", q: "주사위 한 개를 던져 3의 배수가 나올 확률의 분모+분자(기약). 예: 1/3 → 4.",
    answer: "4", explain: "확률 = 2/6 = 1/3 → 1+3 = 4." });
  pool.push({ type: "num", q: "동전 한 개를 3번 던질 때 앞면이 정확히 2번 나올 확률을 분수로 했을 때, 기약분수의 분자+분모를 구하시오.",
    answer: "11", explain: "C(3,2)/8 = 3/8 → 3+8 = 11." });
  pool.push({ type: "num", q: "주사위를 한 번 던져 짝수 또는 3이 나올 확률은 n/6. n 의 값을 구하시오.",
    answer: "4", explain: "{2,4,6,3} 4개 → 4/6." });
  pool.push({ type: "mc5", q: "두 사건 A, B 가 서로 독립일 때 P(A∩B) 는?",
    choices: ["P(A) + P(B)", "P(A) · P(B)", "P(A) / P(B)", "P(A) − P(B)", "1 − P(A)·P(B)"],
    answer: 1, explain: "독립성 정의." });
  pool.push({ type: "mc5", q: "조건부 확률 P(A|B) 의 정의로 가장 적절한 것은? (단, P(B) > 0)",
    choices: ["P(A∪B)/P(A)", "P(A∩B)/P(B)", "P(A∩B)/P(A)", "P(A)/P(B)", "P(A)+P(B)"],
    answer: 1, explain: "조건부 확률 정의." });

  // 기댓값/분산
  pool.push({ type: "num", q: "이산확률변수 X 의 값이 1, 2, 3 이고 각 확률이 1/3 일 때 E(X) 의 값을 구하시오.",
    answer: "2", explain: "(1+2+3)/3 = 2." });
  pool.push({ type: "num", q: "X 가 1, 2, 3 을 각각 확률 1/3 로 가질 때 V(X) 의 3배를 구하시오.",
    answer: "2", explain: "E(X²) = 14/3, V(X) = 14/3 − 4 = 2/3. ×3 = 2." });
  pool.push({ type: "num", q: "B(10, 1/2) 인 이항분포의 평균(기댓값)을 구하시오.",
    answer: "5", explain: "np = 10·1/2 = 5." });
  pool.push({ type: "num", q: "B(20, 1/4) 의 평균을 구하시오.", answer: "5", explain: "np = 20·1/4 = 5." });
  pool.push({ type: "num", q: "B(100, 1/5) 의 평균을 구하시오.", answer: "20", explain: "np = 20." });
  pool.push({ type: "num", q: "B(10, 1/2) 의 분산을 구하시오.", answer: "2", explain: "np(1−p) = 10·1/2·1/2 = 2.5 → 반올림 2. (정확히는 5/2)" });
  pool.pop();
  pool.push({ type: "num", q: "B(8, 1/2) 의 분산을 구하시오.", answer: "2", explain: "8·1/2·1/2 = 2." });

  // 정규분포 (표준화)
  pool.push({ type: "mc5", q: "정규분포 N(μ, σ²) 을 표준정규분포 N(0,1) 로 바꾸는 표준화 식은?",
    choices: ["Z = X − μ", "Z = (X − μ)/σ", "Z = X/σ", "Z = σ(X − μ)", "Z = X·μ/σ"],
    answer: 1, explain: "표준화: Z = (X−μ)/σ." });
  pool.push({ type: "num", q: "X ~ N(50, 10²) 에서 X = 70 의 표준화 값 Z 를 구하시오.",
    answer: "2", explain: "(70−50)/10 = 2." });
  pool.push({ type: "num", q: "X ~ N(100, 20²) 에서 X = 60 의 표준화 값 Z 를 구하시오.",
    answer: "-2", explain: "(60−100)/20 = −2." });

  // 추정
  pool.push({ type: "mc5", q: "모평균 μ 에 대한 95% 신뢰구간을 구할 때 사용하는 표준정규분포 임계값 (근삿값) 은?",
    choices: ["1.28", "1.645", "1.96", "2.33", "2.58"], answer: 2, explain: "95% → 1.96." });
  pool.push({ type: "mc5", q: "모평균 μ 에 대한 99% 신뢰구간의 임계값 (근삿값) 은?",
    choices: ["1.28", "1.645", "1.96", "2.33", "2.58"], answer: 4, explain: "99% → 2.58." });

  // ─────────────────────────────────────────────
  // 템플릿 생성
  // ─────────────────────────────────────────────

  // T1: n! (n=1..10)
  for (let n = 1; n <= 10; n++) {
    pool.push({
      type: "num",
      q: `${n}! 의 값을 구하시오.`,
      answer: String(fact(n)),
      explain: `${n}! = ${fact(n)}.`,
    });
  }

  // T2: C(n, r)
  for (let n = 2; n <= 12; n++) {
    for (let r = 1; r < n; r++) {
      const v = C(n, r);
      pool.push({
        type: "num",
        q: `C(${n}, ${r}) 의 값을 구하시오.`,
        answer: String(v),
        explain: `조합 C(${n},${r}) = ${v}.`,
      });
    }
  }

  // T3: P(n, r)
  for (let n = 2; n <= 10; n++) {
    for (let r = 1; r <= Math.min(n, 5); r++) {
      const v = P(n, r);
      pool.push({
        type: "num",
        q: `P(${n}, ${r}) 의 값을 구하시오.`,
        answer: String(v),
        explain: `순열 P(${n},${r}) = ${v}.`,
      });
    }
  }

  // T4: 서로 다른 n명 중 r명을 뽑는 방법 (C)
  for (let n = 3; n <= 12; n++) {
    for (let r = 2; r <= Math.min(n - 1, 4); r++) {
      const v = C(n, r);
      pool.push({
        type: "num",
        q: `서로 다른 ${n}명 중 ${r}명을 뽑는 방법의 수를 구하시오.`,
        answer: String(v),
        explain: `C(${n},${r}) = ${v}.`,
      });
    }
  }

  // T5: n명을 일렬로 배열
  for (let n = 3; n <= 8; n++) {
    pool.push({
      type: "num",
      q: `서로 다른 ${n}명을 일렬로 배열하는 방법의 수를 구하시오.`,
      answer: String(fact(n)),
      explain: `${n}! = ${fact(n)}.`,
    });
  }

  // T6: 같은 것이 있는 순열 a개 b개 나열
  for (let a = 2; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      if (a + b > 10) continue;
      const v = fact(a + b) / (fact(a) * fact(b));
      pool.push({
        type: "num",
        q: `같은 종류 물건 ${a}개와 ${b}개를 일렬로 나열하는 방법의 수를 구하시오.`,
        answer: String(v),
        explain: `(${a + b})!/(${a}!·${b}!) = ${v}.`,
      });
    }
  }

  // T7: 중복조합 H(n, r)
  for (let n = 2; n <= 6; n++) {
    for (let r = 1; r <= 6; r++) {
      const v = H(n, r);
      pool.push({
        type: "num",
        q: `서로 다른 ${n}종류에서 중복을 허용하여 ${r}개를 택하는 방법의 수 H(${n},${r}) 의 값을 구하시오.`,
        answer: String(v),
        explain: `H(n,r) = C(n+r−1, r) = C(${n + r - 1},${r}) = ${v}.`,
      });
    }
  }

  // T8: x₁ + x₂ + ... + xₖ = n 의 음이 아닌 정수해 개수
  for (let k = 2; k <= 5; k++) {
    for (let n = 2; n <= 8; n++) {
      const v = C(n + k - 1, k - 1);
      pool.push({
        type: "num",
        q: `방정식 x_1 + x_2 + … + x_${k} = ${n} 의 음이 아닌 정수해의 개수를 구하시오.`,
        answer: String(v),
        explain: `C(${n + k - 1}, ${k - 1}) = ${v}.`,
      });
    }
  }

  // T9: (1+x)^n 의 x^k 계수 = C(n,k)
  for (let n = 3; n <= 10; n++) {
    for (let k = 1; k < n; k++) {
      pool.push({
        type: "num",
        q: `(1 + x)^${n} 의 전개식에서 x^${k} 의 계수를 구하시오.`,
        answer: String(C(n, k)),
        explain: `이항정리: C(${n},${k}) = ${C(n, k)}.`,
      });
    }
  }

  // T10: (a+b)^n 특정 항 계수 (a=2, b=x, x^k 계수 = C(n,k)·2^(n−k))
  for (let n = 3; n <= 6; n++) {
    for (let k = 0; k < n; k++) {
      const coef = C(n, k) * Math.pow(2, n - k);
      // choose only integer-safe
      if (!Number.isInteger(coef)) continue;
      pool.push({
        type: "num",
        q: `(2 + x)^${n} 의 전개식에서 x^${k} 의 계수를 구하시오.`,
        answer: String(coef),
        explain: `C(${n},${k})·2^${n - k} = ${C(n, k)}·${Math.pow(2, n - k)} = ${coef}.`,
      });
    }
  }

  // T11: B(n, p) 평균 E = np (p = 1/2, 1/3, 1/4, 1/5)
  const binomCases = [
    { p: "1/2", num: 1, den: 2 },
    { p: "1/3", num: 1, den: 3 },
    { p: "1/4", num: 1, den: 4 },
    { p: "1/5", num: 1, den: 5 },
    { p: "2/3", num: 2, den: 3 },
    { p: "3/4", num: 3, den: 4 },
  ];
  for (const { p, num, den } of binomCases) {
    for (const n of [12, 24, 36, 48, 60, 72, 84, 96, 120]) {
      if ((n * num) % den !== 0) continue;
      const mean = (n * num) / den;
      pool.push({
        type: "num",
        q: `이항분포 B(${n}, ${p}) 의 평균(기댓값)을 구하시오.`,
        answer: String(mean),
        explain: `E(X) = np = ${n}·${p} = ${mean}.`,
      });
    }
  }

  // T12: B(n, p) 분산 = np(1−p) (정수만)
  for (const { p, num, den } of binomCases) {
    for (const n of [12, 24, 36, 48, 60, 72, 96, 120]) {
      const varNum = n * num * (den - num);
      const varDen = den * den;
      if (varNum % varDen !== 0) continue;
      const variance = varNum / varDen;
      pool.push({
        type: "num",
        q: `이항분포 B(${n}, ${p}) 의 분산을 구하시오.`,
        answer: String(variance),
        explain: `V(X) = np(1−p) = ${variance}.`,
      });
    }
  }

  // T13: 표준화 Z = (X − μ)/σ (정수 답만)
  for (let mu = 10; mu <= 100; mu += 10) {
    for (const sigma of [2, 5, 10, 20]) {
      for (let z = -3; z <= 3; z++) {
        if (z === 0) continue;
        const x = mu + z * sigma;
        pool.push({
          type: "num",
          q: `X ~ N(${mu}, ${sigma}²) 에서 X = ${x} 의 표준화 값 Z 를 구하시오.`,
          answer: String(z),
          explain: `Z = (${x} − ${mu})/${sigma} = ${z}.`,
        });
      }
    }
  }

  // T14: 주사위/동전 확률 기초
  // 주사위에서 특정 수가 나올 확률의 분자(6/ 고정)
  for (let k = 1; k <= 6; k++) {
    pool.push({
      type: "num",
      q: `주사위를 한 번 던질 때 ${k} 가 나올 확률은 1/6 이다. 주사위를 6 번 던졌을 때 ${k} 가 나오는 횟수의 기댓값을 구하시오.`,
      answer: "1",
      explain: `E = np = 6·1/6 = 1.`,
    });
  }

  // T15: 서로 다른 n개 중 같은 종류 2개 배제 — P(n,2)
  for (let n = 3; n <= 10; n++) {
    pool.push({
      type: "num",
      q: `서로 다른 ${n}권의 책에서 2권을 택해 왼쪽·오른쪽에 놓는 방법의 수를 구하시오.`,
      answer: String(n * (n - 1)),
      explain: `P(${n},2) = ${n * (n - 1)}.`,
    });
  }

  // T16: 조건부 확률 간단형 — P(A|B) = P(A∩B)/P(B), 작은 정수 분수
  const condCases = [
    { ab: 1, b: 2 },
    { ab: 1, b: 3 },
    { ab: 1, b: 4 },
    { ab: 2, b: 3 },
    { ab: 2, b: 5 },
    { ab: 3, b: 4 },
    { ab: 3, b: 5 },
  ];
  for (const { ab, b } of condCases) {
    pool.push({
      type: "num",
      q: `P(A ∩ B) = ${ab}/10, P(B) = ${b}/10 일 때 조건부 확률 P(A|B) 를 분수로 나타내면 x/y (기약). x + y 의 값을 구하시오.`,
      answer: String(reduceSum(ab, b)),
      explain: `P(A|B) = (${ab}/10)/(${b}/10) = ${ab}/${b} → 기약 ${reduceFrac(ab, b)}.`,
    });
  }

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function reduceFrac(a, b) {
    const g = gcd(a, b);
    return `${a / g}/${b / g}`;
  }
  function reduceSum(a, b) {
    const g = gcd(a, b);
    return a / g + b / g;
  }

  // T17: 이항분포 P(X = k) 계산 문제 형태로는 복잡하니, 계수만 문제로
  for (let n = 3; n <= 8; n++) {
    for (let k = 0; k <= n; k++) {
      const v = C(n, k);
      pool.push({
        type: "num",
        q: `n = ${n} 일 때 이항계수 C(${n}, ${k}) 의 값을 구하시오.`,
        answer: String(v),
        explain: `C(${n}, ${k}) = ${v}.`,
      });
    }
  }

  // 중복 제거
  const seen = new Set();
  window.QUIZ_POOL.math["확률과 통계"] = pool.filter((q) => {
    const key = q.q + "|" + q.answer;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
