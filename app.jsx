// Main React app for 수능 퀴즈
const { useState, useEffect, useRef, useMemo } = React;

// ───────────────────────────────────────────────────────────
// Tweaks: theme persistence
// ───────────────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "ivory"
}/*EDITMODE-END*/;

// ───────────────────────────────────────────────────────────
// Hand-drawn SVG decorations
// ───────────────────────────────────────────────────────────
function ConfettiScatter({ count = 40, seed = 1 }) {
  const pieces = useMemo(() => {
    const colors = ["#F6D860", "#F4A6A6", "#8FC5E8", "#B8D9A3", "#E8B88F", "#C7A3D9", "#E87878"];
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: count }, (_, i) => ({
      x: rand() * 100,
      y: rand() * 100,
      r: rand() * 360,
      c: colors[Math.floor(rand() * colors.length)],
      w: 4 + rand() * 6,
      h: 2 + rand() * 3,
      delay: rand() * 0.6,
    }));
  }, [count, seed]);
  return (
    <svg className="confetti-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {pieces.map((p, i) => (
        <rect
          key={i}
          x={p.x}
          y={p.y}
          width={p.w * 0.3}
          height={p.h * 0.3}
          fill={p.c}
          transform={`rotate(${p.r} ${p.x} ${p.y})`}
          style={{ animationDelay: `${p.delay}s` }}
          className="confetti-piece"
        />
      ))}
    </svg>
  );
}

function PencilIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <g transform="rotate(-25 30 30)">
        <rect x="18" y="10" width="24" height="6" fill="#F6D860" stroke="#2A3D66" strokeWidth="1.5" />
        <rect x="18" y="10" width="24" height="6" fill="url(#pencilStripes)" opacity="0.3"/>
        <polygon points="18,10 12,13 18,16" fill="#F4A6A6" stroke="#2A3D66" strokeWidth="1.5" />
        <polygon points="12,13 15,13 15,13" fill="#2A3D66" />
        <rect x="42" y="10" width="6" height="6" fill="#E87878" stroke="#2A3D66" strokeWidth="1.5" />
        <defs>
          <pattern id="pencilStripes" width="3" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#2A3D66" strokeWidth="0.5" />
          </pattern>
        </defs>
      </g>
    </svg>
  );
}

function PaperScrapIcon({ size = 40, color = "#F6D860", tilt = 0 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ transform: `rotate(${tilt}deg)` }}>
      <path
        d="M 8 12 Q 10 8 14 10 L 50 14 Q 54 16 52 20 L 48 50 Q 46 54 42 52 L 10 46 Q 6 44 8 40 Z"
        fill={color}
        stroke="#2A3D66"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="14" y1="22" x2="42" y2="24" stroke="#2A3D66" strokeWidth="0.8" opacity="0.4" />
      <line x1="14" y1="30" x2="40" y2="31" stroke="#2A3D66" strokeWidth="0.8" opacity="0.4" />
      <line x1="14" y1="38" x2="36" y2="39" stroke="#2A3D66" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}

function NotebookHole({ style }) {
  return <div className="notebook-hole" style={style} />;
}

// ───────────────────────────────────────────────────────────
// Home screen
// ───────────────────────────────────────────────────────────
const QUIZ_LEN = 10; // 한 회당 출제 문항 수

function HomeScreen({ onStart }) {
  const [selected, setSelected] = useState(null);
  const [selectedSub, setSelectedSub] = useState(null);
  const subjects = Object.entries(window.QUIZ_BANK);
  const selectedData = selected ? window.QUIZ_BANK[selected] : null;

  const subjectPoolSize = (key, subs) =>
    subs.reduce((acc, s) => acc + window.getPoolSize(key, s), 0);

  const subPoolSize = selected && selectedSub ? window.getPoolSize(selected, selectedSub) : 0;

  // Auto-select first sub when selecting subject with only one sub (and the pool exists)
  useEffect(() => {
    if (selectedData) {
      if (selectedData.subs && selectedData.subs.length === 1) {
        setSelectedSub(selectedData.subs[0]);
      } else {
        setSelectedSub(null);
      }
    } else {
      setSelectedSub(null);
    }
  }, [selected]);

  const ready = selected && selectedSub && subPoolSize >= QUIZ_LEN;

  return (
    <div className="screen screen-home">
      <div className="notebook-margin">
        <NotebookHole style={{ top: "10%" }} />
        <NotebookHole style={{ top: "38%" }} />
        <NotebookHole style={{ top: "66%" }} />
        <NotebookHole style={{ top: "92%" }} />
      </div>

      <div className="home-content">
        <header className="home-header">
          <div className="title-stamp">
            <div className="stamp-date">2026. 11. 수능 D−200</div>
          </div>
          <h1 className="home-title">
            <span className="title-line">수능</span>
            <span className="title-line accent">가즈아!!</span>
          </h1>
          <p className="home-sub">오늘의 과목·영역을 골라 10문제 모의고사 시작! · 매번 새 문제 랜덤 출제</p>
        </header>

        <div className="mascot-row">
          <PaperScrapIcon size={52} color="#F6D860" tilt={-8} />
          <PencilIcon size={56} />
          <PaperScrapIcon size={48} color="#8FC5E8" tilt={12} />
        </div>

        <section className="subject-section">
          <div className="section-label">
            <span className="checkmark">✓</span> 과목 선택
          </div>
          <div className="subject-grid">
            {subjects.map(([key, s], i) => {
              const totalPool = subjectPoolSize(key, s.subs);
              return (
                <button
                  key={key}
                  className={`subject-btn ${selected === key ? "selected" : ""}`}
                  style={{
                    "--postit-color": s.color,
                    "--tilt": `${(i % 2 === 0 ? -1 : 1) * (1 + (i % 3))}deg`,
                  }}
                  onClick={() => setSelected(key)}
                >
                  <div className="postit-tape" />
                  <div className="subject-icon">{s.icon}</div>
                  <div className="subject-name">{s.name}</div>
                  <div className="subject-meta">
                    {s.subs.length === 1
                      ? `공통 · 풀 ${totalPool}문항`
                      : `${s.subs.length}개 영역 · 풀 ${totalPool}문항`}
                  </div>
                  {selected === key && <div className="subject-check">✓</div>}
                </button>
              );
            })}
          </div>
        </section>

        {selectedData && (
          <section className="sub-section">
            <div className="section-label">
              <span className="checkmark">✓</span> 세부 영역 —{" "}
              <span className="sub-section-subject" style={{ background: selectedData.color }}>
                {selectedData.icon} {selectedData.name}
              </span>
            </div>
            <div className="sub-chip-row">
              {selectedData.subs.map((sub) => {
                const ps = window.getPoolSize(selected, sub);
                const empty = ps < QUIZ_LEN;
                return (
                  <button
                    key={sub}
                    className={`sub-chip ${selectedSub === sub ? "active" : ""} ${empty ? "empty" : ""}`}
                    onClick={() => setSelectedSub(sub)}
                    disabled={empty}
                    title={empty ? `풀 준비 중 (현재 ${ps}문항)` : `${ps}문항 풀`}
                  >
                    {sub}
                    <span className="sub-chip-meta">{empty ? "준비 중" : `${ps}`}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <button
          className={`start-btn ${ready ? "ready" : ""}`}
          disabled={!ready}
          onClick={() => onStart(selected, selectedSub)}
        >
          <span className="start-ink">
            {ready
              ? `${selectedSub} 시작하기 (10문항)`
              : selected && selectedSub
              ? `${selectedSub} 풀 준비 중`
              : "시작하기"}
          </span>
          <span className="start-arrow">→</span>
        </button>

        <div className="home-footnote">
          ※ 매 회마다 풀에서 10문제가 무작위로 출제됩니다
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Quiz screen
// ───────────────────────────────────────────────────────────
function QuizScreen({ subjectKey, subKey, questions, onFinish }) {
  const subject = window.QUIZ_BANK[subjectKey];
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [showQuit, setShowQuit] = useState(false);
  const inputRef = useRef(null);

  const q = questions[idx];
  const total = questions.length;
  const progress = ((idx) / total) * 100;

  useEffect(() => {
    setCurrentAnswer(answers[idx] ?? null);
  }, [idx]);

  useEffect(() => {
    if ((q.type === "num" || q.type === "short") && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [idx, q.type]);

  const canAdvance = currentAnswer !== null && currentAnswer !== "" && currentAnswer !== undefined;

  const commit = () => {
    setAnswers((prev) => ({ ...prev, [idx]: currentAnswer }));
  };

  const next = () => {
    commit();
    if (idx < total - 1) {
      setIdx(idx + 1);
    }
  };

  const prev = () => {
    commit();
    if (idx > 0) setIdx(idx - 1);
  };

  const finish = () => {
    const final = { ...answers, [idx]: currentAnswer };
    onFinish({ subjectKey, subKey, answers: final });
  };

  const quit = () => {
    const final = { ...answers, [idx]: currentAnswer };
    onFinish({ subjectKey, subKey, answers: final, earlyExit: true, stoppedAt: idx });
  };

  return (
    <div className="screen screen-quiz">
      {/* Progress pencil track */}
      <div className="quiz-topbar">
        <button className="icon-btn" onClick={() => setShowQuit(true)} aria-label="종료">
          <span className="quit-x">×</span>
        </button>
        <div className="progress-wrap">
          <div className="progress-track" />
          <div className="progress-fill" style={{ width: `${progress}%` }} />
          <div className="progress-pencil" style={{ left: `calc(${progress}% - 14px)` }}>
            <PencilIcon size={28} />
          </div>
        </div>
        <div className="qcount">
          <span className="q-now">{idx + 1}</span>
          <span className="q-sep">/</span>
          <span className="q-total">{total}</span>
        </div>
      </div>

      <div className="subject-pill" style={{ "--pill-color": subject.color }}>
        {subject.icon} {subject.name}
        {subKey && subKey !== "공통" && <span className="pill-sub"> · {subKey}</span>}
        {subKey === "공통" && <span className="pill-sub"> · 공통</span>}
      </div>

      {/* Notebook page */}
      <div className="quiz-page">
        <div className="ruled-lines" />
        <div className="question-body">
          <div className="q-number">
            <span>문제 {idx + 1}.</span>
            <span className="q-type">
              {q.type === "mc5" ? "5지선다" : q.type === "num" ? "주관식 숫자" : "주관식 단답"}
            </span>
          </div>

          {q.passage && (
            <div className="passage">
              <div className="passage-label">
                {q._groupId
                  ? `[다음 글을 읽고 물음에 답하시오 · ${q._groupTotal}문제 세트]`
                  : "[지문]"}
              </div>
              <p>{q.passage}</p>
              {q._groupId && (
                <div className="passage-group-meta">
                  이 지문으로 {q._groupIdx}번째 / {q._groupTotal}문제
                </div>
              )}
            </div>
          )}

          <div className="q-number-line">
            {q._groupId && (
              <span className="q-group-badge">
                지문 공용 {q._groupIdx}/{q._groupTotal}
              </span>
            )}
          </div>

          <div className="q-text">
            {q.q.split("\n").map((line, i) => (
              <span key={i} className="q-line">
                {line}
                {i < q.q.split("\n").length - 1 && <br />}
              </span>
            ))}
          </div>

          {/* Answer area */}
          {q.type === "mc5" && (
            <div className="choices">
              {q.choices.map((c, i) => {
                const circled = "①②③④⑤"[i];
                const isSel = currentAnswer === i;
                return (
                  <button
                    key={i}
                    className={`choice ${isSel ? "selected" : ""}`}
                    onClick={() => setCurrentAnswer(i)}
                  >
                    <span className="choice-num">{circled}</span>
                    <span className="choice-text">{c}</span>
                    {isSel && <span className="choice-mark">✓</span>}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === "num" && (
            <div className="short-wrap">
              <label className="short-label">답:</label>
              <input
                ref={inputRef}
                className="short-input num-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={currentAnswer ?? ""}
                onChange={(e) => setCurrentAnswer(e.target.value.replace(/[^0-9-]/g, ""))}
                placeholder="숫자를 입력"
              />
              <div className="input-underline" />
            </div>
          )}

          {q.type === "short" && (
            <div className="short-wrap">
              <label className="short-label">답:</label>
              <input
                ref={inputRef}
                className="short-input"
                type="text"
                value={currentAnswer ?? ""}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="단답을 입력"
              />
              <div className="input-underline" />
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <div className="quiz-nav">
        <button className="nav-btn ghost" onClick={prev} disabled={idx === 0}>
          ← 이전
        </button>
        {idx < total - 1 ? (
          <button
            className={`nav-btn primary ${canAdvance ? "" : "dim"}`}
            onClick={next}
            disabled={!canAdvance}
          >
            다음 →
          </button>
        ) : (
          <button
            className={`nav-btn submit ${canAdvance ? "" : "dim"}`}
            onClick={finish}
            disabled={!canAdvance}
          >
            제출하기 ✓
          </button>
        )}
      </div>

      {showQuit && (
        <div className="modal-backdrop" onClick={() => setShowQuit(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">퀴즈를 종료할까요?</div>
            <div className="modal-body">
              지금까지 푼 문제로 채점이 진행됩니다.
            </div>
            <div className="modal-actions">
              <button className="nav-btn ghost" onClick={() => setShowQuit(false)}>
                계속 풀기
              </button>
              <button className="nav-btn submit" onClick={quit}>
                종료 후 채점
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Result screen
// ───────────────────────────────────────────────────────────
function gradeAnswer(q, userAns) {
  if (userAns === null || userAns === undefined || userAns === "") return false;
  if (q.type === "mc5") return userAns === q.answer;
  if (q.type === "num") return String(userAns).trim() === String(q.answer).trim();
  if (q.type === "short") {
    return (
      String(userAns).trim().replace(/\s+/g, "") ===
      String(q.answer).trim().replace(/\s+/g, "")
    );
  }
  return false;
}

function ResultScreen({ data, questions, onRetry, onHome, onExplain }) {
  const subject = window.QUIZ_BANK[data.subjectKey];
  const subLabel = data.subKey || "공통";
  const qs = questions;
  const correct = qs.reduce((acc, q, i) => acc + (gradeAnswer(q, data.answers[i]) ? 1 : 0), 0);
  const total = qs.length;
  const attempted = qs.reduce((acc, q, i) => {
    const a = data.answers[i];
    return acc + (a !== null && a !== undefined && a !== "" ? 1 : 0);
  }, 0);
  const scorePct = Math.round((correct / total) * 100);

  const grade =
    scorePct >= 90 ? "A" :
    scorePct >= 80 ? "B" :
    scorePct >= 70 ? "C" :
    scorePct >= 60 ? "D" : "F";

  const message =
    scorePct === 100 ? "완벽해요! 🎉" :
    scorePct >= 80 ? "훌륭해요!" :
    scorePct >= 60 ? "괜찮아요, 조금만 더!" :
    scorePct >= 40 ? "다시 한 번 도전!" :
    "오답부터 차근차근!";

  const wrongList = qs
    .map((q, i) => ({ q, i, user: data.answers[i], ok: gradeAnswer(q, data.answers[i]) }))
    .filter((x) => !x.ok);

  return (
    <div className="screen screen-result">
      <ConfettiScatter count={50} seed={correct + total * 7} />

      <div className="result-paper">
        <div className="paper-edge-top" />
        <div className="result-header">
          <div className="paper-stamp">
            <span className="stamp-line">채점 완료</span>
            <span className="stamp-sub">{subject.name} · {subLabel} · {total}문항</span>
          </div>
        </div>

        <div className="big-score">
          <div className="big-score-num">
            <span className="big-num">{correct}</span>
            <span className="big-slash">/</span>
            <span className="big-total">{total}</span>
          </div>
          <div className="score-caption">
            <div className={`grade-badge grade-${grade.toLowerCase()}`}>{grade}</div>
            <div className="score-msg">{message}</div>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat">
            <div className="stat-label">정답</div>
            <div className="stat-val">{correct}</div>
          </div>
          <div className="stat">
            <div className="stat-label">오답</div>
            <div className="stat-val danger">{attempted - correct}</div>
          </div>
          <div className="stat">
            <div className="stat-label">미응답</div>
            <div className="stat-val muted">{total - attempted}</div>
          </div>
          <div className="stat">
            <div className="stat-label">점수</div>
            <div className="stat-val">{scorePct}<span className="stat-unit">점</span></div>
          </div>
        </div>

        {data.earlyExit && (
          <div className="early-note">
            · 문제 {data.stoppedAt + 1}에서 종료하였습니다.
          </div>
        )}

        {wrongList.length > 0 && (
          <div className="wrong-section">
            <div className="wrong-title">
              <span className="red-marker">✗</span> 틀린 문제
            </div>
            <ul className="wrong-list">
              {wrongList.map(({ q, i, user }) => (
                <li key={i} className="wrong-item">
                  <span className="wrong-no">{i + 1}</span>
                  <span className="wrong-q">{q.q.split("\n")[0]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="result-actions">
          <button className="nav-btn ghost" onClick={onHome}>
            홈으로
          </button>
          <button className="nav-btn primary" onClick={onExplain}>
            해설 보기
          </button>
          <button className="nav-btn submit" onClick={onRetry}>
            새 문제로 다시
          </button>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Explanation screen
// ───────────────────────────────────────────────────────────
function ExplainScreen({ data, questions, onBack }) {
  const subject = window.QUIZ_BANK[data.subjectKey];
  const subLabel = data.subKey || "공통";
  const qs = questions;

  const fmtUser = (q, a) => {
    if (a === null || a === undefined || a === "") return "(미응답)";
    if (q.type === "mc5") return `${"①②③④⑤"[a]} ${q.choices[a]}`;
    return String(a);
  };
  const fmtCorrect = (q) => {
    if (q.type === "mc5") return `${"①②③④⑤"[q.answer]} ${q.choices[q.answer]}`;
    return String(q.answer);
  };

  return (
    <div className="screen screen-explain">
      <div className="explain-topbar">
        <button className="icon-btn" onClick={onBack}>←</button>
        <div className="explain-title">
          {subject.icon} {subject.name} · {subLabel} · 해설
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div className="explain-list">
        {qs.map((q, i) => {
          const user = data.answers[i];
          const ok = gradeAnswer(q, user);
          return (
            <div key={i} className={`explain-card ${ok ? "ok" : "ng"}`}>
              <div className="explain-head">
                <div className="explain-num">
                  <span className="explain-no">문제 {i + 1}</span>
                  <span className={`explain-badge ${ok ? "badge-ok" : "badge-ng"}`}>
                    {ok ? "정답" : "오답"}
                  </span>
                  {q._groupId && (
                    <span className="explain-group-badge">
                      지문 공용 {q._groupIdx}/{q._groupTotal}
                    </span>
                  )}
                </div>
                <div className="explain-type">
                  {q.type === "mc5" ? "5지선다" : q.type === "num" ? "숫자" : "단답"}
                </div>
              </div>
              {q.passage && (
                <div className="explain-passage">
                  {q._groupId && (
                    <div className="explain-passage-label">
                      [다음 글을 읽고 물음에 답하시오]
                    </div>
                  )}
                  {q.passage}
                </div>
              )}
              <div className="explain-q">{q.q}</div>

              {q.type === "mc5" && (
                <div className="explain-choices">
                  {q.choices.map((c, ci) => {
                    const isCorrect = ci === q.answer;
                    const isUser = ci === user;
                    return (
                      <div
                        key={ci}
                        className={`ec-line ${isCorrect ? "correct" : ""} ${isUser && !isCorrect ? "user-wrong" : ""}`}
                      >
                        <span className="ec-num">{"①②③④⑤"[ci]}</span>
                        <span className="ec-text">{c}</span>
                        {isCorrect && <span className="ec-tag">정답</span>}
                        {isUser && !isCorrect && <span className="ec-tag wrong">내 답</span>}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="explain-answers">
                <div className="ea-row">
                  <span className="ea-label">내 답</span>
                  <span className={`ea-val ${ok ? "ok" : "ng"}`}>{fmtUser(q, user)}</span>
                </div>
                <div className="ea-row">
                  <span className="ea-label">정답</span>
                  <span className="ea-val correct">{fmtCorrect(q)}</span>
                </div>
              </div>

              <div className="explain-text">
                <div className="et-label">해설</div>
                <p>{q.explain}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="explain-foot">
        <button className="nav-btn submit wide" onClick={onBack}>
          결과로 돌아가기
        </button>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Tweaks panel
// ───────────────────────────────────────────────────────────
function TweaksPanel({ active, theme, onThemeChange }) {
  if (!active) return null;
  const themes = [
    { key: "ivory", label: "아이보리", color: "#F6EFD9" },
    { key: "white", label: "화이트", color: "#FFFFFF" },
    { key: "dark", label: "다크", color: "#1F2937" },
  ];
  return (
    <div className="tweaks-panel">
      <div className="tweaks-title">Tweaks</div>
      <div className="tweaks-row">
        <div className="tweaks-label">색상 테마</div>
        <div className="tweaks-options">
          {themes.map((t) => (
            <button
              key={t.key}
              className={`theme-swatch ${theme === t.key ? "active" : ""}`}
              onClick={() => onThemeChange(t.key)}
              aria-label={t.label}
            >
              <div className="swatch-color" style={{ background: t.color }} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// App
// ───────────────────────────────────────────────────────────
function App() {
  const [view, setView] = useState("home"); // home | quiz | result | explain
  const [subjectKey, setSubjectKey] = useState(null);
  const [subKey, setSubKey] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState(null); // 이번 회차에 출제된 10문제
  const [resultData, setResultData] = useState(null);
  const [theme, setTheme] = useState(TWEAK_DEFAULTS.theme || "ivory");
  const [tweaksActive, setTweaksActive] = useState(false);

  // restore position
  useEffect(() => {
    try {
      const saved = localStorage.getItem("suneung-quiz-state");
      if (saved) {
        const s = JSON.parse(saved);
        if (s.view) setView(s.view);
        if (s.subjectKey) setSubjectKey(s.subjectKey);
        if (s.subKey) setSubKey(s.subKey);
        if (s.quizQuestions) setQuizQuestions(s.quizQuestions);
        if (s.resultData) setResultData(s.resultData);
      }
    } catch (e) {}
  }, []);
  useEffect(() => {
    localStorage.setItem(
      "suneung-quiz-state",
      JSON.stringify({ view, subjectKey, subKey, quizQuestions, resultData })
    );
  }, [view, subjectKey, subKey, quizQuestions, resultData]);

  // apply theme to root
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Tweaks protocol
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === "__activate_edit_mode") setTweaksActive(true);
      if (e.data?.type === "__deactivate_edit_mode") setTweaksActive(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const persistTheme = (t) => {
    setTheme(t);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { theme: t } }, "*");
  };

  const startQuiz = (key, sub) => {
    const drawn = window.pickRandomQuestions(key, sub, QUIZ_LEN);
    setSubjectKey(key);
    setSubKey(sub);
    setQuizQuestions(drawn);
    setResultData(null);
    setView("quiz");
  };

  const retryQuiz = () => {
    const drawn = window.pickRandomQuestions(subjectKey, subKey, QUIZ_LEN);
    setQuizQuestions(drawn);
    setResultData(null);
    setView("quiz");
  };

  // 안전망: quiz/result/explain 뷰인데 questions 가 비어 있으면 홈으로
  const needsQuestions = view === "quiz" || view === "result" || view === "explain";
  const questionsMissing = needsQuestions && (!quizQuestions || quizQuestions.length === 0);

  return (
    <div className="app-shell" data-theme={theme}>
      {(view === "home" || questionsMissing) && (
        <HomeScreen onStart={startQuiz} />
      )}
      {view === "quiz" && subjectKey && quizQuestions && quizQuestions.length > 0 && (
        <QuizScreen
          subjectKey={subjectKey}
          subKey={subKey}
          questions={quizQuestions}
          onFinish={(data) => {
            setResultData(data);
            setView("result");
          }}
        />
      )}
      {view === "result" && resultData && quizQuestions && quizQuestions.length > 0 && (
        <ResultScreen
          data={resultData}
          questions={quizQuestions}
          onHome={() => setView("home")}
          onRetry={retryQuiz}
          onExplain={() => setView("explain")}
        />
      )}
      {view === "explain" && resultData && quizQuestions && quizQuestions.length > 0 && (
        <ExplainScreen data={resultData} questions={quizQuestions} onBack={() => setView("result")} />
      )}

      <TweaksPanel active={tweaksActive} theme={theme} onThemeChange={persistTheme} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
