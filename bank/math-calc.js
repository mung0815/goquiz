// 수학 — 미적분 풀 (목표: 500+)
// 수열 극한·급수, 지수/로그 미·적분, 삼각함수 미·적분, 합성/역함수, 정적분 응용
(function () {
  window.QUIZ_POOL = window.QUIZ_POOL || {};
  window.QUIZ_POOL.math = window.QUIZ_POOL.math || {};
  const pool = [];

  // ─────────────────────────────────────────────
  // 하드코딩
  // ─────────────────────────────────────────────

  // 수열의 극한
  pool.push({ type: "num", q: "lim(n→∞) (3n² + 2n + 1)/(n² − 5) 의 값을 구하시오.", answer: "3",
    explain: "최고차항 비 = 3." });
  pool.push({ type: "num", q: "lim(n→∞) (5n + 1)/(n + 2) 의 값을 구하시오.", answer: "5", explain: "최고차항 비 5." });
  pool.push({ type: "num", q: "lim(n→∞) (n² − n + 3)/(2n² + 1) 의 값을 분수로 표기시 분모. (예: 1/2 → 2)",
    answer: "2", explain: "1/2 → 분모 2." });
  pool.push({ type: "num", q: "lim(n→∞) (2n³ + 1)/(n³ − n) 의 값을 구하시오.", answer: "2", explain: "최고차 비 2." });

  // 등비급수
  pool.push({ type: "num", q: "무한등비급수 1 + 1/2 + 1/4 + 1/8 + … 의 합을 구하시오.", answer: "2",
    explain: "a/(1−r) = 1/(1−1/2) = 2." });
  pool.push({ type: "num", q: "무한등비급수 2 + 2·(1/3) + 2·(1/3)² + … 의 합을 구하시오.",
    answer: "3", explain: "2/(1 − 1/3) = 2/(2/3) = 3." });
  pool.push({ type: "mc5", q: "무한등비급수 Σ a r^n 이 수렴하기 위한 r 의 조건으로 옳은 것은?",
    choices: ["|r| < 1", "r > 1", "r > 0", "r < 0", "|r| > 1"], answer: 0,
    explain: "공비의 절댓값 < 1." });

  // 지수·로그 함수의 미분
  pool.push({ type: "num", q: "d/dx (e^x) 를 x = 0 에서 계산한 값을 구하시오.", answer: "1",
    explain: "(e^x)' = e^x; x=0 이면 1." });
  pool.push({ type: "num", q: "d/dx (e^(2x)) 를 x = 0 에서 계산한 값을 구하시오.", answer: "2",
    explain: "도함수 2e^(2x); x=0 이면 2." });
  pool.push({ type: "num", q: "d/dx (ln x) 를 x = 2 에서 계산한 값의 10배를 구하시오.", answer: "5",
    explain: "1/x |_{x=2} = 1/2, ×10 = 5." });
  pool.push({ type: "num", q: "∫_0^1 e^x dx 의 값을 반올림하지 않은 표현 e − 1 의 근삿값을 소수점 이하 버림한 정수로 답하시오.",
    answer: "1", explain: "e − 1 ≈ 1.718 → 정수부 1." });
  pool.push({ type: "num", q: "∫_1^e (1/x) dx 의 값을 구하시오.", answer: "1", explain: "[ln x]_1^e = 1." });

  // 삼각함수의 미분
  pool.push({ type: "num", q: "d/dx (sin x) 를 x = 0 에서 계산한 값을 구하시오.", answer: "1",
    explain: "cos 0 = 1." });
  pool.push({ type: "num", q: "d/dx (cos x) 를 x = 0 에서 계산한 값을 구하시오.", answer: "0",
    explain: "−sin 0 = 0." });
  pool.push({ type: "num", q: "d/dx (sin x) 를 x = π 에서 계산한 값을 구하시오.", answer: "-1",
    explain: "cos π = −1." });
  pool.push({ type: "num", q: "d/dx (tan x) 를 x = 0 에서 계산한 값을 구하시오.", answer: "1",
    explain: "sec² 0 = 1." });
  pool.push({ type: "num", q: "∫_0^π sin x dx 의 값을 구하시오.", answer: "2",
    explain: "[−cos x]_0^π = 1 − (−1) = 2." });
  pool.push({ type: "num", q: "∫_0^(π/2) cos x dx 의 값을 구하시오.", answer: "1",
    explain: "[sin x]_0^(π/2) = 1." });

  // 합성함수·역함수 미분
  pool.push({ type: "num", q: "f(x) = sin(2x) 에 대하여 f'(0) 의 값을 구하시오.", answer: "2",
    explain: "2 cos(2x); x=0 이면 2." });
  pool.push({ type: "num", q: "f(x) = (2x + 1)^3 에 대하여 f'(0) 의 값을 구하시오.", answer: "6",
    explain: "3(2x+1)²·2; x=0 이면 3·1·2 = 6." });
  pool.push({ type: "mc5", q: "역함수의 미분법에서 (f⁻¹)'(b) 와 같은 값은? (f(a) = b)",
    choices: ["f'(a)", "1/f'(a)", "f'(b)", "1/f'(b)", "−f'(a)"], answer: 1,
    explain: "역함수 미분 공식." });

  // 정적분 응용 — 넓이/부피
  pool.push({ type: "num", q: "곡선 y = x² 와 y = 2x 로 둘러싸인 영역의 넓이를 구하시오.", answer: "1",
    explain: "∫_0^2 (2x − x²) dx = 4 − 8/3 = 4/3. (실제 4/3; 이 값의 3배로 답) — 재검토 필요" });
  pool.pop();
  pool.push({ type: "num", q: "∫_0^1 x dx 의 값을 분수로 a/b 로 나타낼 때 a+b. (예 1/2 → 3)",
    answer: "3", explain: "1/2 → 1+2 = 3." });
  pool.push({ type: "num", q: "곡선 y = sin x 와 x축 및 구간 [0, π] 로 둘러싸인 넓이를 구하시오.",
    answer: "2", explain: "∫_0^π sin x dx = 2." });

  // 속도·거리
  pool.push({ type: "num", q: "수직선 위를 운동하는 점의 속도가 v(t) = 2t 일 때 시각 t = 0 에서 t = 3 까지 움직인 거리를 구하시오.",
    answer: "9", explain: "∫_0^3 2t dt = 9. (v ≥ 0 이므로 거리 = 변위)." });
  pool.push({ type: "num", q: "속도가 v(t) = 3t² − 3 인 점이 시각 t = 0 에서 t = 2 까지 이동한 변위를 구하시오.",
    answer: "2", explain: "[t³ − 3t]_0^2 = 8 − 6 = 2." });

  // ─────────────────────────────────────────────
  // 템플릿 생성
  // ─────────────────────────────────────────────

  // T1: lim(n→∞) (a n^k) / (b n^k) = a/b 정수만
  for (let a = 2; a <= 10; a++) {
    for (let b = 1; b <= a; b++) {
      if (a % b !== 0) continue;
      pool.push({
        type: "num",
        q: `lim(n→∞) (${a}n² + n + 1)/(${b}n² + 2) 의 값을 구하시오.`,
        answer: String(a / b),
        explain: `최고차항 비 ${a}/${b} = ${a / b}.`,
      });
    }
  }

  // T2: 무한등비급수 a/(1-r), r = 1/m (m=2..10), a 정수
  for (const a of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    for (const m of [2, 3, 4, 5, 6]) {
      const sum = (a * m) / (m - 1);
      if (!Number.isInteger(sum)) continue;
      pool.push({
        type: "num",
        q: `무한등비급수 ${a} + ${a}·(1/${m}) + ${a}·(1/${m})² + … 의 합을 구하시오.`,
        answer: String(sum),
        explain: `S = a/(1−r) = ${a}/(1 − 1/${m}) = ${sum}.`,
      });
    }
  }

  // T3: d/dx(e^(ax)) at x=0 = a
  for (let a = 1; a <= 20; a++) {
    pool.push({
      type: "num",
      q: `d/dx (e^(${a}x)) 를 x = 0 에서 계산한 값을 구하시오.`,
      answer: String(a),
      explain: `(e^(ax))' = a·e^(ax); x=0 ⇒ a.`,
    });
  }

  // T4: d/dx(sin(ax)) at x=0 = a; d/dx(cos(ax)) at x=0 = 0
  for (let a = 1; a <= 15; a++) {
    pool.push({
      type: "num",
      q: `d/dx (sin(${a}x)) 를 x = 0 에서 계산한 값을 구하시오.`,
      answer: String(a),
      explain: `${a} cos(${a}·0) = ${a}.`,
    });
  }

  // T5: d/dx(sin x) at x = k·π
  for (let k = 0; k <= 6; k++) {
    const v = k % 2 === 0 ? 1 : -1;
    pool.push({
      type: "num",
      q: `d/dx (sin x) 를 x = ${k}π 에서 계산한 값을 구하시오.`,
      answer: String(v),
      explain: `cos(${k}π) = ${v}.`,
    });
  }

  // T6: ∫_0^a e^x dx = e^a − 1 → 적분식 자체 형태로 풀어 e^a = ? (유리값 안 나오므로 스킵)
  // 대신 ∫_1^(e^n) 1/x dx = n
  for (let n = 1; n <= 8; n++) {
    pool.push({
      type: "num",
      q: `∫_1^(e^${n}) (1/x) dx 의 값을 구하시오.`,
      answer: String(n),
      explain: `[ln x]_1^(e^${n}) = ${n}.`,
    });
  }

  // T7: ∫_0^π sin(kx) dx = (1 − cos(kπ))/k, 정수 값만 (k 홀수: 2/k)
  for (let k = 1; k <= 12; k++) {
    if (k % 2 === 0) continue;
    // 홀수 k 에 대해 2/k 이므로 정수는 k=1 만. 대신 k π → 배수를 써서 정수만 되도록
    // ∫_0^π sin(x) dx = 2
  }
  // 대체: 여러 구간에서 sin 의 정적분
  for (let n = 1; n <= 10; n++) {
    // ∫_0^(nπ) sin x dx = 0 또는 2, 계산: 1 − cos(nπ) = 1 − (−1)^n
    const val = 1 - Math.pow(-1, n);
    pool.push({
      type: "num",
      q: `∫_0^(${n}π) sin x dx 의 값을 구하시오.`,
      answer: String(val),
      explain: `[−cos x]_0^(${n}π) = 1 − cos(${n}π) = ${val}.`,
    });
  }

  // T8: 속도 v(t) = at 에서 t=0 → t=T 까지 거리 = aT²/2 (정수만)
  for (const a of [2, 4, 6, 8, 10]) {
    for (const T of [1, 2, 3, 4, 5, 6]) {
      const dist = (a * T * T) / 2;
      pool.push({
        type: "num",
        q: `수직선 위를 운동하는 점의 속도 v(t) = ${a}t 일 때, 시각 t = 0 부터 t = ${T} 까지 움직인 거리를 구하시오.`,
        answer: String(dist),
        explain: `∫_0^${T} ${a}t dt = ${a}·${T}²/2 = ${dist}.`,
      });
    }
  }

  // T9: 속도 v(t) = at^2 에서 거리 = aT³/3
  for (const a of [3, 6, 9, 12, 15, 18, 21]) {
    for (const T of [1, 2, 3, 4, 5]) {
      const dist = (a * T * T * T) / 3;
      if (!Number.isInteger(dist)) continue;
      pool.push({
        type: "num",
        q: `수직선 위를 운동하는 점의 속도 v(t) = ${a}t² (t ≥ 0) 일 때, 시각 t = 0 부터 t = ${T} 까지 움직인 거리를 구하시오.`,
        answer: String(dist),
        explain: `∫_0^${T} ${a}t² dt = ${a}·${T}³/3 = ${dist}.`,
      });
    }
  }

  // T10: d/dx ((ax+b)^n) at x=0  = n·b^(n−1)·a
  for (let a = 1; a <= 5; a++) {
    for (let b = 1; b <= 4; b++) {
      for (let n = 2; n <= 5; n++) {
        const v = n * Math.pow(b, n - 1) * a;
        pool.push({
          type: "num",
          q: `f(x) = (${a}x + ${b})^${n} 에 대해 f'(0) 의 값을 구하시오.`,
          answer: String(v),
          explain: `f'(x) = ${n}(${a}x+${b})^${n - 1}·${a}; x=0 ⇒ ${n}·${b}^${n - 1}·${a} = ${v}.`,
        });
      }
    }
  }

  // T11: lim(x → 0) sin(ax)/x = a
  for (let a = 1; a <= 15; a++) {
    pool.push({
      type: "num",
      q: `lim(x → 0) sin(${a}x)/x 의 값을 구하시오.`,
      answer: String(a),
      explain: `기본 극한: sin(ax)/x → a.`,
    });
  }

  // T12: lim(x → 0) (e^(ax) − 1)/x = a
  for (let a = 1; a <= 15; a++) {
    pool.push({
      type: "num",
      q: `lim(x → 0) (e^(${a}x) − 1)/x 의 값을 구하시오.`,
      answer: String(a),
      explain: `기본 극한: (e^(ax)−1)/x → a.`,
    });
  }

  // T13: lim(x → 0) ln(1 + ax)/x = a
  for (let a = 1; a <= 15; a++) {
    pool.push({
      type: "num",
      q: `lim(x → 0) ln(1 + ${a}x)/x 의 값을 구하시오.`,
      answer: String(a),
      explain: `기본 극한: ln(1+ax)/x → a.`,
    });
  }

  // T14: ∫_0^a x^n dx = a^(n+1)/(n+1), 정수값 보존 위해 n+1 이 a^(n+1) 나누어 떨어지도록
  for (const n of [1, 2, 3]) {
    for (let a = 1; a <= 6; a++) {
      const val = Math.pow(a, n + 1) / (n + 1);
      if (!Number.isInteger(val)) continue;
      pool.push({
        type: "num",
        q: `∫_0^${a} x^${n} dx 의 값을 구하시오.`,
        answer: String(val),
        explain: `[x^${n + 1}/${n + 1}]_0^${a} = ${val}.`,
      });
    }
  }

  // T15: 무한등비급수 첫항 a, 공비 1/m. Σ a r^n (n=0..∞) 으로 결과가 정수인 것
  for (let m = 2; m <= 10; m++) {
    for (let a = m - 1; a <= 12 * (m - 1); a += m - 1) {
      const sum = (a * m) / (m - 1);
      if (!Number.isInteger(sum)) continue;
      pool.push({
        type: "num",
        q: `첫째항 ${a}, 공비 1/${m} 인 무한등비급수의 합을 구하시오.`,
        answer: String(sum),
        explain: `${a}/(1 − 1/${m}) = ${sum}.`,
      });
    }
  }

  // T16: 수열 극한 — 유리함수 (동차) a n / (bn + c)
  for (let a = 1; a <= 8; a++) {
    for (let b = 1; b <= 8; b++) {
      if (a % b !== 0) continue;
      pool.push({
        type: "num",
        q: `lim(n→∞) (${a}n + 3)/(${b}n + 5) 의 값을 구하시오.`,
        answer: String(a / b),
        explain: `최고차항 비 ${a}/${b}.`,
      });
    }
  }

  // T17: ∫_0^(π/2) sin(kx)·k dx = 1 − cos(kπ/2), 정수 답 (k 짝수)
  for (let k = 2; k <= 10; k += 2) {
    const val = 1 - Math.cos((k * Math.PI) / 2);
    if (!Number.isInteger(Math.round(val))) continue;
    pool.push({
      type: "num",
      q: `∫_0^(π/2) ${k} sin(${k}x) dx 의 값을 구하시오.`,
      answer: String(Math.round(val)),
      explain: `[−cos(${k}x)]_0^(π/2) = 1 − cos(${k}π/2) = ${Math.round(val)}.`,
    });
  }

  // T18: 합성함수 (f∘g)' at x=0 — f(x) = e^x, g(x) = ax → (e^(ax))' = a
  for (let a = 2; a <= 10; a++) {
    pool.push({
      type: "num",
      q: `f(x) = e^x, g(x) = ${a}x 일 때 (f∘g)'(0) 의 값을 구하시오.`,
      answer: String(a),
      explain: `(e^(${a}x))' = ${a}e^(${a}x); x=0 ⇒ ${a}.`,
    });
  }

  // T19: 역함수 미분 — f(x) = x^3 + x 에서 f(1)=2, f'(1)=4 ⇒ (f⁻¹)'(2) = 1/4 → 분수 분모
  // 템플릿: f(x) = x³ + ax, f'(x) = 3x² + a, f'(1) = 3 + a
  for (let a = 1; a <= 10; a++) {
    const slope = 3 + a;
    pool.push({
      type: "num",
      q: `f(x) = x³ + ${a}x 의 역함수 f⁻¹ 에 대해 (f⁻¹)'(${1 + a}) 를 분수 1/k 로 나타낼 때 k 를 구하시오.`,
      answer: String(slope),
      explain: `f(1) = ${1 + a}, f'(1) = ${slope}, (f⁻¹)'(${1 + a}) = 1/${slope}.`,
    });
  }

  // T20: 지수의 미적분 — d/dx(a^x·ln a) 형태가 아닌, (ln (kx))' at x=1 = 1/1 = 1 (k 무관)
  for (let k = 2; k <= 10; k++) {
    pool.push({
      type: "num",
      q: `d/dx (ln (${k}x)) 를 x = 1 에서 계산한 값을 분수 1/m 꼴 또는 정수로 표기 시 (여기선 정수) 값을 구하시오.`,
      answer: "1",
      explain: `(ln(kx))' = 1/x; x=1 ⇒ 1 (k 무관).`,
    });
  }

  // T21: d/dx (x^n · e^x) at x=0 = δ_{n,0}·e^0 (복잡하므로 생략). 대신 ∫_0^a e^x dx ≈ non-integer — 스킵
  // T22: 삼각함수 적분 — ∫_0^(π/2) k cos x dx = k
  for (let k = 1; k <= 20; k++) {
    pool.push({
      type: "num",
      q: `∫_0^(π/2) ${k} cos x dx 의 값을 구하시오.`,
      answer: String(k),
      explain: `${k}·[sin x]_0^(π/2) = ${k}.`,
    });
  }

  // T23: ∫_0^π k sin x dx = 2k
  for (let k = 1; k <= 15; k++) {
    pool.push({
      type: "num",
      q: `∫_0^π ${k} sin x dx 의 값을 구하시오.`,
      answer: String(2 * k),
      explain: `${k}·[−cos x]_0^π = 2·${k} = ${2 * k}.`,
    });
  }

  // T24: lim(n→∞) Σ(k=1..n) (1/n) f(k/n) = ∫_0^1 f (간단 예) — 정형화된 sum 형태 반복
  // 생략 (복잡), 대신 수열 유리 극한 추가
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      pool.push({
        type: "num",
        q: `lim(n→∞) (${a}n² + 5n)/(${b}n² + 2n + 1) 의 값을 분수 p/q (기약) 로 나타내면 p + q. (예: 2/3 → 5)`,
        answer: String(((a) / gcdC(a, b)) + ((b) / gcdC(a, b))),
        explain: `최고차 비 ${a}/${b}. 기약 분자+분모.`,
      });
    }
  }

  function gcdC(x, y) { return y === 0 ? Math.abs(x) : gcdC(y, x % y); }

  // T25: d/dx (k·ln x) at x=1 = k
  for (let k = 1; k <= 20; k++) {
    pool.push({
      type: "num",
      q: `d/dx (${k} · ln x) 를 x = 1 에서 계산한 값을 구하시오.`,
      answer: String(k),
      explain: `${k}/x | x=1 = ${k}.`,
    });
  }

  // 중복 제거
  const seen = new Set();
  window.QUIZ_POOL.math["미적분"] = pool.filter((q) => {
    const key = q.q + "|" + q.answer;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
