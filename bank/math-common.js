// 수학 — 공통 풀 (목표: 500+)
// 단독 문제 구조: { type: "mc5"|"num", q, choices?, answer, explain }
// 수학은 프로그래밍적 생성(템플릿) 허용. 중복 문항은 자동 제거.
(function () {
  window.QUIZ_POOL = window.QUIZ_POOL || {};
  window.QUIZ_POOL.math = window.QUIZ_POOL.math || {};
  const pool = [];

  // ─────────────────────────────────────────────
  // 하드코딩 — 개념 및 기출 스타일
  // ─────────────────────────────────────────────

  // 지수 · 로그
  pool.push({ type: "num", q: "log_2 32 의 값을 구하시오.", answer: "5", explain: "2^5 = 32 이므로 log_2 32 = 5." });
  pool.push({ type: "num", q: "log_3 81 의 값을 구하시오.", answer: "4", explain: "3^4 = 81." });
  pool.push({ type: "num", q: "log_2 8 + log_2 4 의 값을 구하시오.", answer: "5", explain: "3 + 2 = 5." });
  pool.push({ type: "num", q: "log_10 2 + log_10 5 의 값을 구하시오.", answer: "1", explain: "log 10 = 1." });
  pool.push({ type: "num", q: "2^(log_2 7) 의 값을 구하시오.", answer: "7", explain: "a^(log_a x) = x." });
  pool.push({ type: "num", q: "log_5 125 − log_5 25 의 값을 구하시오.", answer: "1", explain: "3 − 2 = 1." });
  pool.push({ type: "mc5", q: "log_2 3 = a 라 할 때, log_2 12 를 a로 나타낸 것은?",
    choices: ["a + 2", "2a + 1", "a + 1", "2a + 2", "a − 2"], answer: 0,
    explain: "log_2 12 = log_2(4·3) = 2 + log_2 3 = 2 + a." });
  pool.push({ type: "num", q: "2^x = 8 을 만족하는 실수 x 의 값을 구하시오.", answer: "3", explain: "2^x = 2^3." });
  pool.push({ type: "num", q: "3^(x+1) = 27 을 만족하는 실수 x 의 값을 구하시오.", answer: "2", explain: "x+1 = 3." });
  pool.push({ type: "num", q: "log_4 64 의 값을 구하시오.", answer: "3", explain: "4^3 = 64." });
  pool.push({ type: "num", q: "log_2 (x − 1) = 3 의 해 x 를 구하시오.", answer: "9", explain: "x − 1 = 8." });
  pool.push({ type: "num", q: "log_5 x + log_5 (x − 4) = 1 의 해 x 를 구하시오.", answer: "5",
    explain: "x(x−4) = 5 ⇒ x² − 4x − 5 = 0 ⇒ x = 5 (x>4)." });

  // 삼각함수
  pool.push({ type: "num", q: "sin(π/2) 의 값을 구하시오.", answer: "1", explain: "sin(π/2) = 1." });
  pool.push({ type: "num", q: "cos(0) + sin(0) 의 값을 구하시오.", answer: "1", explain: "1 + 0 = 1." });
  pool.push({ type: "num", q: "sin²(π/6) + cos²(π/6) 의 값을 구하시오.", answer: "1", explain: "기본 항등식." });
  pool.push({ type: "num", q: "삼각형 ABC 에서 A=60°, b=2, c=3 일 때 a² 의 값을 구하시오.", answer: "7",
    explain: "코사인법칙: 4 + 9 − 12·(1/2) = 7." });
  pool.push({ type: "mc5", q: "sin(π − θ) 와 같은 값을 가지는 것은?",
    choices: ["−sin θ", "sin θ", "cos θ", "−cos θ", "tan θ"], answer: 1, explain: "보각 공식." });
  pool.push({ type: "mc5", q: "cos(π/2 − θ) 와 같은 값을 가지는 것은?",
    choices: ["sin θ", "−sin θ", "cos θ", "−cos θ", "tan θ"], answer: 0, explain: "여각 공식." });
  pool.push({ type: "num", q: "sin A = 3/5 (0 < A < π/2) 일 때, 5 cos A 의 값을 구하시오.", answer: "4",
    explain: "cos A = 4/5." });
  pool.push({ type: "num", q: "sin θ + cos θ = 1 일 때 2 sin θ cos θ 의 값을 구하시오.", answer: "0",
    explain: "(sinθ+cosθ)² = 1 + 2sinθcosθ ⇒ 1 = 1 + 2sinθcosθ." });
  pool.push({ type: "num", q: "tan θ = 3/4 (0 < θ < π/2) 일 때 5 sin θ 의 값을 구하시오.", answer: "3",
    explain: "직각삼각형 변비 3:4:5 ⇒ sinθ = 3/5." });

  // 수열
  pool.push({ type: "num", q: "첫째항 2, 공차 3 인 등차수열의 제 10 항을 구하시오.", answer: "29", explain: "2 + 9·3 = 29." });
  pool.push({ type: "num", q: "첫째항 1, 공차 2 인 등차수열의 첫 20 항의 합을 구하시오.", answer: "400",
    explain: "20/2 · (2 + 38) = 400." });
  pool.push({ type: "num", q: "첫째항 3, 공비 2 인 등비수열의 제 5 항을 구하시오.", answer: "48", explain: "3·16 = 48." });
  pool.push({ type: "num", q: "등비수열 2, 6, 18, 54, … 의 첫 6 항까지의 합을 구하시오.", answer: "728",
    explain: "2(3^6 − 1)/2 = 728." });
  pool.push({ type: "num", q: "Σ(k=1..10) k 의 값을 구하시오.", answer: "55", explain: "10·11/2 = 55." });
  pool.push({ type: "num", q: "Σ(k=1..10) k² 의 값을 구하시오.", answer: "385", explain: "10·11·21/6 = 385." });
  pool.push({ type: "num", q: "Σ(k=1..10) (2k + 1) 의 값을 구하시오.", answer: "120", explain: "2·55 + 10 = 120." });
  pool.push({ type: "num", q: "수열 a_n = 3n − 1 의 첫 20 항의 합을 구하시오.", answer: "610",
    explain: "3·210 − 20 = 610." });
  pool.push({ type: "num", q: "a_1 = 1, a_{n+1} = a_n + 4 일 때 a_{10} 의 값을 구하시오.", answer: "37",
    explain: "1 + 9·4 = 37." });
  pool.push({ type: "num", q: "a_1 = 2, a_{n+1} = 3 a_n 일 때 a_4 의 값을 구하시오.", answer: "54",
    explain: "2·3³ = 54." });
  pool.push({ type: "num", q: "수열 a_n 의 합 S_n = n² + 2n 일 때 a_5 의 값을 구하시오.", answer: "11",
    explain: "a_n = 2n + 1, a_5 = 11." });
  pool.push({ type: "num", q: "수열 a_n 의 합 S_n = 2n² 일 때 a_{10} 의 값을 구하시오.", answer: "38",
    explain: "a_n = 4n − 2, a_10 = 38." });
  pool.push({ type: "num", q: "공차 d 인 등차수열의 a_3 = 7, a_7 = 19 일 때 d 의 값을 구하시오.", answer: "3",
    explain: "4d = 12 ⇒ d = 3." });
  pool.push({ type: "num", q: "등비수열에서 a_2 = 6, a_5 = 162 (양의 공비) 일 때 공비 r 을 구하시오.", answer: "3",
    explain: "r³ = 27." });

  // 다항함수 미분·적분
  pool.push({ type: "num", q: "f(x) = x² + 3x + 2 에 대하여 f'(1) 의 값을 구하시오.", answer: "5",
    explain: "f'(x) = 2x + 3." });
  pool.push({ type: "num", q: "f(x) = x³ − 3x 에 대하여 f'(2) 의 값을 구하시오.", answer: "9",
    explain: "f'(x) = 3x² − 3." });
  pool.push({ type: "num", q: "∫_0^2 (2x + 1) dx 의 값을 구하시오.", answer: "6", explain: "[x² + x]_0^2." });
  pool.push({ type: "num", q: "∫_0^1 (3x² + 2x) dx 의 값을 구하시오.", answer: "2", explain: "[x³ + x²]_0^1." });
  pool.push({ type: "num", q: "∫_0^3 2x dx 의 값을 구하시오.", answer: "9", explain: "[x²]_0^3." });
  pool.push({ type: "num", q: "∫_0^2 3x² dx 의 값을 구하시오.", answer: "8", explain: "[x³]_0^2." });
  pool.push({ type: "num", q: "곡선 y = x² 위의 점 (1,1) 에서의 접선의 기울기를 구하시오.", answer: "2",
    explain: "y' = 2x." });
  pool.push({ type: "num", q: "곡선 y = x³ 위의 점 (2,8) 에서의 접선의 기울기를 구하시오.", answer: "12",
    explain: "y' = 3x²." });
  pool.push({ type: "num", q: "f(x) = x² − 4x + 7 의 최솟값을 구하시오.", answer: "3", explain: "(x−2)² + 3." });
  pool.push({ type: "num", q: "함수 f(x) = x³ − 3x² + 4 의 극솟값을 구하시오.", answer: "0",
    explain: "f'(x) = 3x(x−2). x=2 에서 8 − 12 + 4 = 0." });
  pool.push({ type: "num", q: "함수 f(x) = x³ − 3x 의 극댓값을 구하시오.", answer: "2",
    explain: "x = −1 에서 −1 + 3 = 2." });
  pool.push({ type: "num", q: "삼차함수 f(x) = x³ − 6x² + 9x 의 극댓값을 구하시오.", answer: "4",
    explain: "f'(x)=3(x−1)(x−3); x=1 에서 1 − 6 + 9 = 4." });
  pool.push({ type: "num", q: "삼차함수 f(x) = x³ − 6x² + 9x 의 극솟값을 구하시오.", answer: "0",
    explain: "x=3 에서 27 − 54 + 27 = 0." });
  pool.push({ type: "num", q: "F(x) = ∫(6x + 2)dx, F(0) = 0 일 때 F(2) 의 값을 구하시오.", answer: "16",
    explain: "F(x) = 3x² + 2x." });
  pool.push({ type: "num", q: "곡선 y = x² 와 x축, x = 3 으로 둘러싸인 부분의 넓이를 구하시오.", answer: "9",
    explain: "∫_0^3 x² dx = 9." });
  pool.push({ type: "num", q: "f(x) = x² − 2x 에서 구간 [1,3] 의 평균변화율을 구하시오.", answer: "2",
    explain: "(f(3) − f(1))/2 = (3 − (−1))/2 = 2." });

  // 방정식·부등식·함수
  pool.push({ type: "num", q: "이차방정식 x² − 5x + 6 = 0 의 두 근의 합을 구하시오.", answer: "5",
    explain: "근과 계수 관계." });
  pool.push({ type: "num", q: "이차방정식 x² − 5x + 6 = 0 의 두 근의 곱을 구하시오.", answer: "6",
    explain: "근과 계수 관계." });
  pool.push({ type: "num", q: "|x − 3| = 5 의 해 중 큰 것을 구하시오.", answer: "8", explain: "x = 8 또는 −2." });
  pool.push({ type: "num", q: "부등식 2x − 7 > 3 의 해의 최소 정수 값을 구하시오.", answer: "6",
    explain: "x > 5 ⇒ 최소 정수 6." });
  pool.push({ type: "num", q: "x² + y² = 25, x + y = 7 일 때 xy 의 값을 구하시오.", answer: "12",
    explain: "49 = 25 + 2xy." });
  pool.push({ type: "num", q: "이차함수 f(x) = x² + 4x + c 의 최솟값이 −5 일 때 c 를 구하시오.", answer: "-1",
    explain: "(x+2)² + (c−4) = −5 ⇒ c = −1." });
  pool.push({ type: "num", q: "부등식 x² − 5x + 6 < 0 의 해 (a,b) 의 길이 b − a 를 구하시오.", answer: "1",
    explain: "(x−2)(x−3) < 0 ⇒ 길이 1." });
  pool.push({ type: "num", q: "방정식 x² = 49 의 양의 근을 구하시오.", answer: "7", explain: "x = 7." });

  // 극한
  pool.push({ type: "num", q: "lim(x→2) (x² − 4)/(x − 2) 의 값을 구하시오.", answer: "4", explain: "x+2 → 4." });
  pool.push({ type: "num", q: "lim(x→1) (x³ − 1)/(x − 1) 의 값을 구하시오.", answer: "3", explain: "x²+x+1 → 3." });
  pool.push({ type: "num", q: "lim(x→0) (x² + 3x)/x 의 값을 구하시오.", answer: "3", explain: "(x+3) → 3." });
  pool.push({ type: "num", q: "lim(x→3) (x² − 9)/(x − 3) 의 값을 구하시오.", answer: "6", explain: "x+3 → 6." });

  // 합성·역함수·기타
  pool.push({ type: "num", q: "f(x) = 2x + 1 의 역함수 g(x) 에 대해 g(5) 의 값을 구하시오.", answer: "2",
    explain: "y = 2x + 1 ⇒ x = (y−1)/2 ⇒ g(5) = 2." });
  pool.push({ type: "num", q: "합성함수 (f∘g)(2) 를 구하시오. f(x) = x + 3, g(x) = 2x.", answer: "7",
    explain: "g(2)=4, f(4)=7." });
  pool.push({ type: "num", q: "f(x) = 3x² − x + 4 의 f(2) 의 값을 구하시오.", answer: "14",
    explain: "12 − 2 + 4 = 14." });
  pool.push({ type: "mc5", q: "두 실수 a, b 에 대해 a² + b² ≥ 2ab 가 성립하는 이유로 가장 적절한 것은?",
    choices: ["(a+b)² ≥ 0", "(a−b)² ≥ 0", "a²+b² > 0", "ab > 0", "a+b ≥ 0"], answer: 1,
    explain: "(a−b)² ≥ 0 전개." });

  // ─────────────────────────────────────────────
  // 템플릿 생성 영역
  // ─────────────────────────────────────────────

  // T1: 이차방정식 두 근의 합 (서로 다른 양의 정수 근)
  for (let a = 1; a <= 10; a++) {
    for (let b = a + 1; b <= 12; b++) {
      const s = a + b, p = a * b;
      pool.push({
        type: "num",
        q: `이차방정식 x² − ${s}x + ${p} = 0 의 두 근의 합을 구하시오.`,
        answer: String(s),
        explain: `근과 계수 관계: 두 근의 합 = ${s}.`,
      });
    }
  }

  // T2: 이차방정식 두 근의 곱
  for (let a = 1; a <= 10; a++) {
    for (let b = a + 1; b <= 12; b++) {
      const s = a + b, p = a * b;
      pool.push({
        type: "num",
        q: `이차방정식 x² − ${s}x + ${p} = 0 의 두 근의 곱을 구하시오.`,
        answer: String(p),
        explain: `근과 계수 관계: 두 근의 곱 = ${p}.`,
      });
    }
  }

  // T3: 등차수열 일반항
  for (let a = 1; a <= 10; a++) {
    for (let d = 1; d <= 8; d++) {
      for (const n of [5, 10, 15, 20]) {
        const val = a + (n - 1) * d;
        pool.push({
          type: "num",
          q: `첫째항 ${a}, 공차 ${d} 인 등차수열의 제 ${n} 항을 구하시오.`,
          answer: String(val),
          explain: `a_n = a + (n−1)d = ${a} + ${n - 1}·${d} = ${val}.`,
        });
      }
    }
  }

  // T4: 등차수열 합
  for (let a = 1; a <= 8; a++) {
    for (let d = 1; d <= 6; d++) {
      for (const n of [10, 20]) {
        const S = (n * (2 * a + (n - 1) * d)) / 2;
        pool.push({
          type: "num",
          q: `첫째항 ${a}, 공차 ${d} 인 등차수열의 첫 ${n} 항까지의 합을 구하시오.`,
          answer: String(S),
          explain: `S_n = n/2(2a + (n−1)d) = ${S}.`,
        });
      }
    }
  }

  // T5: 등비수열 일반항
  for (const a of [1, 2, 3, 4, 5]) {
    for (const r of [2, 3]) {
      for (const n of [3, 4, 5, 6]) {
        const val = a * Math.pow(r, n - 1);
        pool.push({
          type: "num",
          q: `첫째항 ${a}, 공비 ${r} 인 등비수열의 제 ${n} 항을 구하시오.`,
          answer: String(val),
          explain: `a·r^(n−1) = ${a}·${r}^${n - 1} = ${val}.`,
        });
      }
    }
  }

  // T6: 다항함수의 미분계수 f'(x0) (f(x) = a x² + b x + c, x0 = 1..3)
  for (let a = 1; a <= 5; a++) {
    for (let b = -5; b <= 5; b++) {
      for (let c = 0; c <= 4; c++) {
        for (const x0 of [1, 2, 3]) {
          const val = 2 * a * x0 + b;
          const bStr = b >= 0 ? `+ ${b}x` : `− ${-b}x`;
          pool.push({
            type: "num",
            q: `f(x) = ${a}x² ${bStr} + ${c} 에 대해 f'(${x0}) 의 값을 구하시오.`,
            answer: String(val),
            explain: `f'(x) = ${2 * a}x ${b >= 0 ? "+ " + b : "− " + -b}; f'(${x0}) = ${val}.`,
          });
        }
      }
    }
  }

  // T7: ∫_0^n (ax + b) dx
  for (let a = 1; a <= 6; a++) {
    for (let b = 0; b <= 8; b++) {
      for (const n of [1, 2, 3, 4]) {
        const val = (a * n * n) / 2 + b * n;
        if (!Number.isInteger(val)) continue;
        pool.push({
          type: "num",
          q: `∫_0^${n} (${a}x + ${b}) dx 의 값을 구하시오.`,
          answer: String(val),
          explain: `[${a}/2 · x² + ${b}x]_0^${n} = ${val}.`,
        });
      }
    }
  }

  // T8: ∫_0^n a x² dx (정수만)
  for (const a of [3, 6, 9, 12]) {
    for (const n of [1, 2, 3, 4, 5]) {
      const val = (a * n * n * n) / 3;
      pool.push({
        type: "num",
        q: `∫_0^${n} ${a}x² dx 의 값을 구하시오.`,
        answer: String(val),
        explain: `[${a}/3 · x³]_0^${n} = ${a}·${n ** 3}/3 = ${val}.`,
      });
    }
  }

  // T9: 접선의 기울기 (y = a x² + b x)
  for (let a = 1; a <= 5; a++) {
    for (let b = 1; b <= 6; b++) {
      for (let x0 = 1; x0 <= 5; x0++) {
        const slope = 2 * a * x0 + b;
        pool.push({
          type: "num",
          q: `곡선 y = ${a}x² + ${b}x 위의 x = ${x0} 에서의 접선의 기울기를 구하시오.`,
          answer: String(slope),
          explain: `y' = ${2 * a}x + ${b}; 대입: ${slope}.`,
        });
      }
    }
  }

  // T10: 단순 인수분해 극한
  for (let a = 2; a <= 12; a++) {
    pool.push({
      type: "num",
      q: `lim(x → ${a}) (x² − ${a * a})/(x − ${a}) 의 값을 구하시오.`,
      answer: String(2 * a),
      explain: `(x + ${a}) → ${2 * a}.`,
    });
  }

  // T11: log_a (a^n)
  for (const base of [2, 3, 5, 7, 10]) {
    for (let n = 1; n <= 6; n++) {
      pool.push({
        type: "num",
        q: `log_${base} (${base}^${n}) 의 값을 구하시오.`,
        answer: String(n),
        explain: `log_a (a^n) = n.`,
      });
    }
  }

  // T12: log 덧셈
  for (const base of [2, 3, 5]) {
    for (let m = 2; m <= 5; m++) {
      for (let n = 2; n <= 5; n++) {
        pool.push({
          type: "num",
          q: `log_${base} ${Math.pow(base, m)} + log_${base} ${Math.pow(base, n)} 의 값을 구하시오.`,
          answer: String(m + n),
          explain: `log_${base}(${base}^${m} · ${base}^${n}) = ${m + n}.`,
        });
      }
    }
  }

  // T13: 2차함수 (x − h)² + k 의 최솟값
  for (let h = -6; h <= 6; h++) {
    for (let k = -10; k <= 10; k++) {
      const sign = h >= 0 ? `− ${h}` : `+ ${-h}`;
      pool.push({
        type: "num",
        q: `f(x) = (x ${sign})² + (${k}) 의 최솟값을 구하시오.`,
        answer: String(k),
        explain: `x = ${h} 에서 최솟값 ${k}.`,
      });
    }
  }

  // T14: Σk, Σk²
  for (const n of [5, 10, 15, 20, 25, 30, 50, 100]) {
    pool.push({
      type: "num",
      q: `Σ(k=1..${n}) k 의 값을 구하시오.`,
      answer: String((n * (n + 1)) / 2),
      explain: `n(n+1)/2 = ${(n * (n + 1)) / 2}.`,
    });
    pool.push({
      type: "num",
      q: `Σ(k=1..${n}) k² 의 값을 구하시오.`,
      answer: String((n * (n + 1) * (2 * n + 1)) / 6),
      explain: `n(n+1)(2n+1)/6 = ${(n * (n + 1) * (2 * n + 1)) / 6}.`,
    });
  }

  // T15: 이차부등식 해의 길이
  for (let a = 1; a <= 10; a++) {
    for (let b = a + 1; b <= 12; b++) {
      pool.push({
        type: "num",
        q: `부등식 (x − ${a})(x − ${b}) < 0 의 해의 구간 길이를 구하시오.`,
        answer: String(b - a),
        explain: `${a} < x < ${b}, 길이 ${b - a}.`,
      });
    }
  }

  // T16: 합성함수 f(g(k))
  for (let a = 1; a <= 5; a++) {
    for (let b = 0; b <= 5; b++) {
      for (let k = 1; k <= 5; k++) {
        const fVal = a * (k + b);
        pool.push({
          type: "num",
          q: `f(x) = ${a}x, g(x) = x + ${b} 일 때 f(g(${k})) 의 값을 구하시오.`,
          answer: String(fVal),
          explain: `g(${k}) = ${k + b}, f(${k + b}) = ${fVal}.`,
        });
      }
    }
  }

  // T17: 코사인법칙 (A=60°)
  for (let b = 1; b <= 6; b++) {
    for (let c = 1; c <= 6; c++) {
      const a2 = b * b + c * c - b * c;
      pool.push({
        type: "num",
        q: `삼각형에서 A = 60°, b = ${b}, c = ${c} 일 때 a² 의 값을 구하시오.`,
        answer: String(a2),
        explain: `a² = ${b * b} + ${c * c} − ${b * c} = ${a2}.`,
      });
    }
  }

  // T18: 삼각함수 단위원 값
  const trigCases = [
    { q: "sin 0", v: 0 }, { q: "cos 0", v: 1 },
    { q: "sin (π/2)", v: 1 }, { q: "cos (π/2)", v: 0 },
    { q: "sin π", v: 0 }, { q: "cos π", v: -1 },
    { q: "sin (3π/2)", v: -1 }, { q: "cos (3π/2)", v: 0 },
  ];
  for (const t of trigCases) {
    pool.push({
      type: "num",
      q: `${t.q} 의 값을 구하시오.`,
      answer: String(t.v),
      explain: `단위원: ${t.q} = ${t.v}.`,
    });
  }

  // T19: 일차방정식 해 (ax + b = c)
  for (let a = 2; a <= 9; a++) {
    for (let b = -5; b <= 5; b++) {
      for (let x = 1; x <= 8; x++) {
        const c = a * x + b;
        const bStr = b >= 0 ? `+ ${b}` : `− ${-b}`;
        pool.push({
          type: "num",
          q: `방정식 ${a}x ${bStr} = ${c} 의 해를 구하시오.`,
          answer: String(x),
          explain: `${a}x = ${c - b} ⇒ x = ${x}.`,
        });
      }
    }
  }

  // 중복 제거
  const seen = new Set();
  window.QUIZ_POOL.math["공통"] = pool.filter((q) => {
    const key = q.q + "|" + q.answer;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
