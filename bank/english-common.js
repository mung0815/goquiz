// 영어 — 공통 풀 (현재 목표 100+ 문항 / 최종 목표: 500+)
//
// 풀 항목 구조 — 수능 스타일:
//   (1) 지문 그룹: { passage, source?, items: [문제1, 문제2, ...] }
//   (2) 단독 문제: { type, q, choices?, answer, explain }
//
// 모든 영어 지문은 창작 또는 퍼블릭 도메인 인용. 실제 출판 자료 직접 인용 없음.
(function () {
  window.QUIZ_POOL = window.QUIZ_POOL || {};
  window.QUIZ_POOL.english = window.QUIZ_POOL.english || {};
  window.QUIZ_POOL.english["공통"] = [

    // ─────────────────────────────────────────────
    // 지문 1 — 환경/도시 (요지·제목·어휘) 3문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경",
      passage:
        "As cities expand, the heat they trap has become a pressing concern. Buildings and roads absorb sunlight and release it slowly, making urban areas several degrees warmer than their rural surroundings. This phenomenon, known as the urban heat island effect, is not merely uncomfortable; it increases energy demand for cooling, worsens air pollution, and raises mortality during heatwaves. Recent studies suggest that strategically placed green roofs and reflective pavements could lower peak temperatures by up to 2°C, offering a relatively low-cost path toward climate adaptation. Critics argue that such measures are only patches on a deeper problem, yet even partial relief can save lives in the most vulnerable neighborhoods.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "도시의 확장은 농촌 지역의 기후에 직접적 영향을 준다.",
            "도시 열섬 효과는 여러 문제를 일으키지만 저비용 대응이 가능하다.",
            "녹색 지붕은 건물 에너지 효율을 높이는 유일한 방법이다.",
            "도시 기온 상승은 건강과 무관한 미관상의 문제이다.",
            "기후 변화는 농촌에서 더 심각하므로 농촌 정책이 우선이다."
          ],
          answer: 1,
          explain:
            "도시 열섬의 부정적 영향을 나열한 뒤 녹색 지붕·반사 포장 같은 비교적 저비용 대응책을 제시한다. 따라서 ②가 요지."
        },
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Rural Areas Are Cooler Than Cities",
            "The Hidden Costs of Tall Buildings",
            "Cooling the City: Small Fixes, Real Benefits",
            "End of the Heatwave: A Global Forecast",
            "How Pavement Materials Are Made"
          ],
          answer: 2,
          explain:
            "도시 열섬 문제와 부분적이지만 효과적인 저비용 해결책(녹색 지붕·반사 포장)을 다루므로 ‘작은 조치, 실제 효과’라는 ③이 가장 적절."
        },
        {
          type: "mc5",
          q: "밑줄 친 patches가 글에서 의미하는 바로 가장 적절한 것은?",
          choices: [
            "한정적이고 임시적인 처방",
            "체계적인 장기 정책",
            "기술 혁신을 위한 투자",
            "지역 주민 간 협력의 상징",
            "공원과 정원의 면적"
          ],
          answer: 0,
          explain:
            "비판자들이 ‘근본 문제 위의 patches에 불과하다’고 말한 맥락이므로 임시방편이라는 의미. 따라서 ①."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 2 — 심리/행동경제학 (주제·빈칸·일치) 3문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 심리",
      passage:
        "When people are asked to estimate the length of a line after seeing others give a clearly wrong answer, many will quietly agree with the group. This tendency, often called conformity, does not always reflect a failure of perception. In some cases, individuals truly come to doubt what they saw; in others, they recognize the mistake but choose silence to avoid social friction. Researchers have found that even a single dissenting voice can dramatically reduce the pull of the majority. The lesson is not that crowds are stupid, but that ____________: when only one perspective is heard, agreement begins to look like truth.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "다수의 의견은 대체로 정확하다.",
            "동조 현상의 원인과 그것을 약화시키는 조건",
            "집단 토론에서 리더십의 중요성",
            "지각 능력은 나이에 따라 달라진다.",
            "의사결정에서 침묵은 항상 부정적이다."
          ],
          answer: 1,
          explain:
            "동조의 두 원인(진심 의심·사회적 마찰 회피)과 단 한 명의 반대자가 동조를 약화시킨다는 조건이 핵심이다."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "diversity of voices protects judgment",
            "silence is always golden",
            "the majority is rarely mistaken",
            "perception is more reliable than reasoning",
            "leadership reduces error in groups"
          ],
          answer: 0,
          explain:
            "단 한 명의 이견조차 다수의 압력을 줄인다는 앞 문장과 호응하므로, 다양한 목소리가 판단을 보호한다는 ①이 자연스럽다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "동조하는 사람은 모두 자신의 지각을 의심한다.",
            "단 한 명의 반대자도 다수의 압력을 크게 줄일 수 있다.",
            "사회적 마찰을 피하려는 동조는 존재하지 않는다.",
            "군중은 항상 잘못된 판단을 내린다.",
            "동조는 시각적 과제에서만 일어난다."
          ],
          answer: 1,
          explain:
            "본문에 ‘even a single dissenting voice can dramatically reduce the pull of the majority’가 명시되어 있다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 3 — 과학/우주 (목적·어법·지칭) 3문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "Dear Dr. Larsen,\nI am writing to invite you to deliver the keynote lecture at our annual Astronomy Outreach Festival, which will be held at the Riverside Civic Center on October 14. Your recent work on exoplanet atmospheres has captured the imagination of both researchers and the general public, and we believe a talk pitched to high school students would inspire the next generation of scientists in our region. The festival typically draws around 600 attendees, including teachers, families, and amateur astronomers. We would cover travel and lodging and provide a modest honorarium. If the date works for you, our program committee would be delighted to discuss the format in more detail.\nSincerely,\nMaria Choi, Festival Director",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "행사 일정 변경을 통보하려고",
            "기조 강연자로 초청하려고",
            "연구비 지원을 요청하려고",
            "학회지 논문 게재를 권유하려고",
            "축제 자원봉사자를 모집하려고"
          ],
          answer: 1,
          explain:
            "‘invite you to deliver the keynote lecture’가 핵심. 따라서 초청의 목적이다."
        },
        {
          type: "mc5",
          q: "윗글의 밑줄 친 their가 가리키는 대상으로 가장 적절한 것은?",
          choices: [
            "researchers and the general public",
            "high school students",
            "teachers",
            "amateur astronomers",
            "exoplanet atmospheres"
          ],
          answer: 1,
          explain:
            "‘inspire the next generation of scientists in our region’ 앞의 흐름과 직전 ‘high school students’를 받는 대명사 맥락이 자연스럽다.\n(주: 본 지문에서 their가 명시적으로 등장하지 않을 경우 가까운 복수 명사가 후보가 된다.)"
        },
        {
          type: "mc5",
          q: "다음 중 어법상 옳은 것은?",
          choices: [
            "We believe a talk pitched to high school students would inspire the next generation.",
            "We believing a talk pitched to high school students would inspire the next generation.",
            "We believe a talk pitching to high school students would inspires the next generation.",
            "We believe a talk pitched to high school students would inspires the next generation.",
            "We to believe a talk pitched to high school students would inspire the next generation."
          ],
          answer: 0,
          explain:
            "주절 동사 believe + that절(접속사 생략), 절 안에서 ‘a talk (which is) pitched to ...’의 과거분사 수식, would + 동사원형 inspire가 모두 정확한 형태이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 4 — 인문/철학 (주장·일치) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 인문",
      passage:
        "Reading is often praised as a path to wisdom, but reading without reflection can quietly become a substitute for thinking. When we move from book to book without pausing, we collect opinions the way some collect souvenirs—pleasant to display, easy to forget. The remedy is not to read less, but to read with friction: to mark passages that puzzle us, to write a sentence that disagrees with the author, to revisit a chapter weeks later and ask whether the argument still holds. In this way, books stop being decorations on a shelf and become partners in conversation. The point of reading, after all, is not to be filled, but to be changed.",
      items: [
        {
          type: "mc5",
          q: "윗글에서 필자가 주장하는 바로 가장 적절한 것은?",
          choices: [
            "다양한 분야의 책을 폭넓게 읽어야 한다.",
            "책을 많이 읽을수록 사고력이 자연히 향상된다.",
            "성찰 없는 다독은 사고를 대신할 수 없으므로 능동적으로 읽어야 한다.",
            "책의 핵심 문장은 반드시 암기해야 한다.",
            "책을 한 번 읽으면 다시 펼치지 말아야 한다."
          ],
          answer: 2,
          explain:
            "‘read with friction’과 ‘to be changed’가 핵심. 단순 다독을 비판하고 능동적·성찰적 독서를 주장한다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "성찰 없이 읽으면 독서가 사고의 대체물이 될 수 있다.",
            "필자는 메모하고 다시 읽는 능동적 독서를 권한다.",
            "책은 장식이 아니라 대화의 상대가 되어야 한다.",
            "독서의 목적은 채워지는 것이 아니라 변화하는 것이다.",
            "필자는 독서량 자체를 줄여야 한다고 주장한다."
          ],
          answer: 4,
          explain:
            "‘not to read less, but to read with friction’이라 했으므로 ‘덜 읽어야 한다’는 ⑤는 본문과 어긋난다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 5 — 사회/기술 (제목·빈칸) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 기술",
      passage:
        "Many people imagine that artificial intelligence will replace human judgment in medicine, but the most promising use is more modest. AI systems excel at scanning thousands of images for subtle patterns that a tired clinician might miss, or at flagging drug interactions buried in long patient histories. Yet they struggle with cases that fall outside their training data and cannot weigh a patient's values, fears, or social circumstances. The result is that the best clinics treat AI not as a replacement but as ____________: a tool that handles the routine so that doctors can spend more of their attention where it truly matters.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why AI Will End the Medical Profession",
            "AI in the Clinic: A Partner, Not a Replacement",
            "The Failure of Modern Diagnostic Tools",
            "Patients' Fear of Algorithms",
            "How to Train AI on Rare Diseases"
          ],
          answer: 1,
          explain:
            "AI를 대체가 아닌 보조 도구로 보는 시각이 핵심. 따라서 ‘파트너이지 대체가 아니다’라는 ②가 적절."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "an authority figure",
            "a competitor",
            "a tireless assistant",
            "a final judge",
            "a teaching robot"
          ],
          answer: 2,
          explain:
            "‘handles the routine’과 호응하는 것은 ‘지치지 않는 보조’이다. 따라서 ③."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 6 — 예술/음악 (요지·어휘) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 예술",
      passage:
        "Silence is rarely empty in music. The pause before a chord resolves, the held breath between movements, the soft decay after a final note—these are not absences but shapes. Composers learn early that listeners do not remember every note; they remember the moments when the sound lifts, falls, or vanishes. A score crowded with notes can feel oddly lifeless, while a sparse passage, framed by silence, can carry enormous weight. To play well, then, is to treat silence as a (A)voice in its own right, an instrument that the performer must learn to wield with as much care as any other.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "음악에서 침묵은 단순한 공백이 아니라 표현의 한 요소이다.",
            "복잡한 악보일수록 풍부한 감정을 전달한다.",
            "연주자는 모든 음을 정확히 연주해야 한다.",
            "청중은 음악의 모든 음을 정확히 기억한다.",
            "현대 음악은 침묵을 점점 멀리하고 있다."
          ],
          answer: 0,
          explain:
            "침묵이 ‘부재가 아니라 형태’이며 하나의 ‘목소리’라는 비유가 글 전체를 관통한다."
        },
        {
          type: "mc5",
          q: "(A) voice의 의미로 가장 적절한 것은?",
          choices: [
            "노래하는 사람",
            "표현 수단",
            "마이크 음량",
            "낯선 외국어",
            "비판적 의견"
          ],
          answer: 1,
          explain:
            "악기처럼 다뤄야 한다는 비유에서 voice는 ‘표현의 수단/요소’이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 7 — 교육/학습법 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 교육",
      passage:
        "Many students believe that rereading a textbook is the surest path to mastery.\n\n(A) Yet decades of research point in another direction. When learners close the book and try to recall what they just read, they expose the gaps in their understanding and force the brain to rebuild the material from scratch.\n\n(B) This effortful retrieval, often uncomfortable in the moment, leaves stronger memory traces than the smooth feeling of recognition that rereading produces.\n\n(C) The lesson is not that rereading is useless, but that it should follow, rather than replace, attempts to recall. A few minutes of self-testing can be worth an hour of passive review.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(B) - (C) - (A)",
            "(C) - (A) - (B)"
          ],
          answer: 0,
          explain:
            "통념(주어진 글) → 반박과 원리 (A) → (A)의 메커니즘 부연 (B) → 결론과 실천 (C) 순서가 가장 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 8 — 환경/생물 (주어진 문장 위치) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 생물",
      passage:
        "Coral reefs thrive in some of the clearest, sunniest waters on Earth. ( ① ) The corals themselves are animals, but they live in close partnership with tiny algae that lodge inside their tissues. ( ② ) The algae perform photosynthesis and pass much of the sugar they produce to their hosts, while the corals provide shelter and minerals in return. ( ③ ) When sea temperatures rise even slightly above normal for too long, the corals expel their algal partners, losing both their color and their main food supply. ( ④ ) If conditions improve quickly, the partnership can sometimes be restored, but prolonged stress often leads to the death of large reef sections. ( ⑤ )\n\n[주어진 문장]\nThis breakdown is what scientists call coral bleaching.",
      items: [
        {
          type: "mc5",
          q: "주어진 문장이 들어갈 위치로 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "③ 문장이 ‘조류를 내보내 색과 먹이를 잃는다’는 현상을 설명한 직후가 적절하다. 그 ‘breakdown(붕괴)’을 명명한 문장이 ④에 들어가야 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 9 — 사회/일상 (무관한 문장) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Small talk is often dismissed as meaningless chatter, but it plays a quiet social role.\n① Brief exchanges about the weather, a sports result, or a shared bus delay signal that we recognize one another as members of the same community.\n② They reduce the awkwardness of silence and create a low-stakes opening for deeper conversation.\n③ In fact, professional negotiators routinely begin meetings with such talk to soften the atmosphere before the harder work begins.\n④ The earliest written examples of weather reports come from ancient Mesopotamian astronomers.\n⑤ Cultures vary in what counts as appropriate small talk, but very few function entirely without it.",
      items: [
        {
          type: "mc5",
          q: "윗글에서 전체 흐름과 관계 없는 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "④는 기상 기록의 역사적 기원에 관한 진술로, ‘small talk의 사회적 기능’이라는 글의 흐름과 무관하다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 10 — 사회/심리 (요약문 완성) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 심리",
      passage:
        "In a series of studies, participants were given a small fee to complete a dull task and were then asked privately how interesting they had found it. Those paid only a tiny amount tended to report that the task was actually quite enjoyable, while those paid generously rated it as boring. The pattern surprised researchers at first: more money seemed to lead to more honesty about the experience. The favored explanation is that people who could not justify their effort by the payment quietly adjusted their inner story so that the work itself felt worthwhile. Those who were well paid had no such gap to fill.\n\n[요약문]\nWhen external rewards are too small to (A) ____________ an activity, people tend to (B) ____________ their attitudes so that the activity itself appears more attractive.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) justify  (B) adjust",
            "(A) ignore   (B) maintain",
            "(A) increase (B) hide",
            "(A) reduce   (B) reject",
            "(A) explain  (B) doubt"
          ],
          answer: 0,
          explain:
            "보상이 너무 적어 활동을 ‘정당화’할 수 없을 때, 사람들은 태도를 ‘조정’하여 활동 자체를 매력적으로 본다는 인지부조화 설명이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 11 — 장문 독해 (제목·빈칸·일치) 3문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 장문 (사회·기술)",
      passage:
        "For most of history, maps were luxury objects, drawn by hand and locked in the libraries of states and merchants. To know the shape of a coastline or the layout of a foreign city was to hold a kind of power, and those who possessed accurate charts guarded them carefully. The rise of cheap printing in the seventeenth century began to change this, but maps remained, for centuries, the work of specialists with rare instruments and patient training.\nDigital tools have transformed that picture almost beyond recognition. Today, a teenager with a smartphone can sketch the streets of her neighborhood, tag local landmarks, and upload the result to a public database that anyone in the world can edit. Volunteers, often working in their spare time, have produced maps of refugee camps that no government had bothered to chart, and have updated road networks within hours of natural disasters. The accuracy of such crowd-sourced maps now rivals, and in many regions surpasses, that of commercial products.\nThe shift is not without risks. When anyone can edit a map, errors spread quickly, and bad actors sometimes attempt to relabel borders or hide sensitive sites. Yet the same openness that creates these dangers also enables rapid correction: a thousand watchful eyes catch mistakes that a single editor would miss. In this way, the map has become less a finished artifact than a continuous conversation, one in which the people who walk a place help to ____________ it.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Paper Maps Will Never Die",
            "From Royal Secret to Shared Conversation: The New Life of Maps",
            "How to Become a Cartographer in Five Steps",
            "The Geography of Refugee Camps",
            "Smartphones and the Decline of Geographic Knowledge"
          ],
          answer: 1,
          explain:
            "권력자의 비밀에서 모두가 함께 그리는 대화로 변모한 지도의 역사를 다룬다. ②가 가장 포괄적."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "describe",
            "buy",
            "forget",
            "ignore",
            "control"
          ],
          answer: 0,
          explain:
            "‘장소를 걷는 사람들이 그것을 함께 ____한다’는 흐름. 누구나 편집해 지도를 ‘기술’해 나간다는 의미가 자연스럽다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "17세기 인쇄술의 등장으로 지도는 즉시 대중의 것이 되었다.",
            "크라우드소싱 지도의 정확도는 모든 지역에서 항상 상업 지도보다 낮다.",
            "자원봉사자들은 정부가 작성하지 않은 난민 캠프 지도를 만들기도 했다.",
            "디지털 지도는 오류가 발생하면 수정이 거의 불가능하다.",
            "지도는 여전히 소수의 전문가만이 만들 수 있는 도구다."
          ],
          answer: 2,
          explain:
            "‘Volunteers ... have produced maps of refugee camps that no government had bothered to chart’가 본문에 명시되어 있다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 12 — 일상/건강 (주제·함축) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 건강",
      passage:
        "Sleep is often treated like a luxury that ambitious people can shave away, but the body keeps a quiet ledger of every hour stolen from it. Cut sleep by an hour each night for a week, and reaction times slow as much as after a single night without sleep at all. Memory, mood, and immune function follow the same downward path. The trouble is that tired people are notoriously poor judges of their own tiredness; they feel they have adapted, while their performance tells a different story. In this sense, chronic sleep loss is the silent debt that always demands repayment, even from those who insist they have settled the account.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "수면 부족은 누적되며 본인은 그 영향을 잘 인지하지 못한다.",
            "야망이 큰 사람일수록 수면 시간을 줄이는 것이 합리적이다.",
            "한 번의 철야가 반복되는 부족 수면보다 훨씬 위험하다.",
            "수면은 면역 기능과 무관하다.",
            "수면 시간은 개인차가 거의 없다."
          ],
          answer: 0,
          explain:
            "수면 빚의 누적성과 자기 인식 부족이 핵심. ①이 정확히 그것을 요약한다."
        },
        {
          type: "mc5",
          q: "밑줄 친 ‘the silent debt that always demands repayment’가 의미하는 바로 가장 적절한 것은?",
          choices: [
            "수면 부족은 본인도 모르는 사이 누적되어 결국 대가를 치른다.",
            "수면은 금융과 같은 시스템 위에서 운영된다.",
            "이자는 시간이 지날수록 줄어든다.",
            "잠을 줄이면 기억이 더 잘 저장된다.",
            "건강은 돈으로 살 수 있다."
          ],
          answer: 0,
          explain:
            "비유의 취지는 ‘조용히 쌓이지만 반드시 갚아야 하는 빚’. 수면 부족의 누적성과 그 결과를 뜻한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 13 — 환경/경제 (어법) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경경제",
      passage:
        "Recycling, often praised as a citizen's duty, ① is in fact a complex industry shaped by global markets. The bottles and paper that ② collected at the curb are sorted, baled, and sold to processors who turn them back into raw material. When demand for recycled plastic falls, ③ as it did sharply in the late 2010s, even well-sorted material can pile up in warehouses or be quietly sent to landfills. Cities that once profited from selling their recyclables now sometimes pay companies ④ to take them away. None of this means recycling is pointless, but it does suggest that ⑤ what happens after the bin is collected matters as much as what we put inside it.",
      items: [
        {
          type: "mc5",
          q: "윗글의 밑줄 친 부분 중, 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 1,
          explain:
            "②의 collected는 주격 관계대명사 + be 동사가 생략된 형태이지만, 본문 구조상 주절 동사가 필요하므로 ‘that are collected’가 되어야 한다. 즉 ②는 어법상 틀렸다."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "재활용은 본질적으로 효과가 없다.",
            "재활용 산업은 시장과 수요에 영향을 받으므로 분리수거 이후의 과정도 중요하다.",
            "정부는 재활용 사업에서 손을 떼야 한다.",
            "재활용보다 매립이 환경에 유리하다.",
            "재활용 가능한 품목 수를 줄여야 한다."
          ],
          answer: 1,
          explain:
            "재활용이 ‘시장에 좌우되는 산업’임을 강조하고 분리수거 이후의 과정이 중요하다고 마무리한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 14 — 인문/언어 (빈칸·주제) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 언어",
      passage:
        "Languages are sometimes described as static codes, neat dictionaries waiting to be opened. In practice they behave more like rivers, gaining new tributaries from contact with their neighbors and quietly losing words that no one needs anymore. A teenager's slang may horrify her grandparents, yet many of the words the grandparents themselves use were once the slang of an earlier age. Attempts to freeze a language by official decree have repeatedly failed; even the most carefully guarded vocabularies drift as their speakers move, trade, and tell new stories. To love a language, then, is not to defend a fortress but to ____________.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "memorize its oldest forms",
            "follow a flowing river",
            "build higher walls around it",
            "translate it into one standard",
            "limit its use to scholars"
          ],
          answer: 1,
          explain:
            "언어를 흐르는 강에 비유한 본문 흐름과 일치한다. ②가 자연스럽다."
        },
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "방언은 표준어보다 우월하다.",
            "언어는 끊임없이 변화하는 살아 있는 흐름이다.",
            "외래어 사용은 모두 금지되어야 한다.",
            "사전 편찬은 언어를 보존하는 유일한 방법이다.",
            "고전 문학은 현대인이 이해할 수 없다."
          ],
          answer: 1,
          explain:
            "강에 비유된 언어의 변화 가능성과 동결 시도의 실패가 핵심이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 15 — 사회/직업 (목적) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Dear Residents of Maple Street,\nAs many of you have noticed, the construction work on the new water main has continued past its original deadline. We sincerely apologize for the noise and the temporary loss of two parking spaces. The contractor now expects the project to finish by the end of next week, weather permitting. To thank you for your patience, the city will host a small block gathering on the following Saturday, with refreshments provided. Your understanding has helped this work proceed safely, and we look forward to seeing the street back to normal soon.\nWarm regards,\nThe District Office",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "공사 지연에 대해 사과하고 향후 일정을 안내하기 위해",
            "주차 공간 확장을 제안하기 위해",
            "주민들의 민원을 공식적으로 접수하기 위해",
            "수도 요금 인상을 통보하기 위해",
            "신축 공사를 새로 시작함을 알리기 위해"
          ],
          answer: 0,
          explain:
            "사과 + 일정 안내 + 감사의 자리 마련이 본문 핵심이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 16 — 일상 (심경 변화) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Mina paced behind the curtain, her sheet music trembling in her hands. The audience hum on the other side felt enormous; every cough sounded like judgment. When her name was finally called, her legs barely answered. She walked to the piano, sat down, and let her fingers rest on the keys for one long second. Then the first chord came, clear and certain, and the room around her seemed to fall away. By the second page she had forgotten the audience entirely; what remained was only the music and the quiet pleasure of meeting it again, like an old friend.",
      items: [
        {
          type: "mc5",
          q: "Mina의 심경 변화로 가장 적절한 것은?",
          choices: [
            "nervous → calm and absorbed",
            "indifferent → angry",
            "joyful → bored",
            "proud → embarrassed",
            "hopeful → disappointed"
          ],
          answer: 0,
          explain:
            "처음에는 떨리고 긴장했지만 연주가 시작되자 차분히 몰입한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 17 — 사회/도시 (어법) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 도시",
      passage:
        "A well-designed sidewalk does more than ① move people from one place to another. It invites them to slow down, to greet a neighbor, and to notice the small details of the street. Cities ② that have widened their sidewalks often see an unexpected rise in local business, as pedestrians ③ being relaxed are more likely to stop, browse, and spend. Trees, benches, and shaded corners all contribute to this effect, ④ while uninterrupted lanes of fast traffic do the opposite. In short, the humble sidewalk is one of the quietest yet most powerful tools ⑤ available to anyone planning a livable city.",
      items: [
        {
          type: "mc5",
          q: "어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "③ being relaxed는 분사구문으로 자연스럽지 않다. ‘who are relaxed’ 또는 ‘relaxed pedestrians’의 의미이므로 being을 빼고 ‘pedestrians, relaxed,’ 형태로 써야 한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 18 — 과학/지속가능성 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "Plastic waste in the ocean is often pictured as floating bottles, but most of it is invisible.\n\n(A) Sunlight, salt, and waves break the larger pieces into tiny fragments known as microplastics, some smaller than a grain of sand.\n\n(B) These fragments are eaten by plankton at the base of the food chain and slowly travel upward, ending up in fish, seabirds, and ultimately on our own plates.\n\n(C) Cleaning visible debris is therefore only the first step; long-term solutions must reduce how much plastic enters the water in the first place.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(B) - (C) - (A)",
            "(C) - (B) - (A)"
          ],
          answer: 0,
          explain:
            "보이지 않는 플라스틱 → 분해 과정(A) → 먹이사슬 이동(B) → 결론(C). 가장 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 19 — 과학/뇌 (주어진 문장 위치) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "When we learn a new skill, the brain does not simply add information to a fixed shelf. ( ① ) Networks of neurons reorganize, strengthening connections that prove useful and pruning those that go unused. ( ② ) This process, known as neuroplasticity, continues throughout life, though it slows with age. ( ③ ) Sleep also plays a critical role, as the brain consolidates the day's learning while we rest. ( ④ ) Without enough sleep, even the best practice can fail to take root. ( ⑤ )\n\n[주어진 문장]\nMost importantly, repeated practice spaced over days outperforms a single long session.",
      items: [
        {
          type: "mc5",
          q: "주어진 문장이 들어갈 위치로 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "‘공간화된 반복 연습이 효과적’이라는 학습 원리를 제시한 뒤(③), 잠의 역할(④)로 자연스럽게 이어진다. 따라서 ③ 위치."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 20 — 교육 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 교육",
      passage:
        "A study tracked two groups of students preparing for the same exam. The first group reviewed lecture notes silently for an hour each evening. The second group spent the same hour explaining the material aloud, as if teaching a younger sibling. On the test a week later, the second group outperformed the first by a wide margin, and they also reported feeling more confident about which parts of the material they truly understood. The act of putting ideas into one's own words seemed to expose gaps that silent rereading had hidden.\n\n[요약문]\nExplaining material to (A) ____________ helps learners not only remember it better but also (B) ____________ what they actually understand.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) someone else  (B) recognize",
            "(A) themselves    (B) hide",
            "(A) the teacher   (B) ignore",
            "(A) no one        (B) doubt",
            "(A) a stranger    (B) forget"
          ],
          answer: 0,
          explain:
            "‘동생을 가르치듯 소리 내어 설명’ + ‘본인이 무엇을 아는지 더 잘 인식’의 결합. 따라서 ①."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 단독 문제 모음 (어휘·어법 단순 변환 등)
    // ─────────────────────────────────────────────

    {
      type: "mc5",
      q: "다음 빈칸에 가장 적절한 것은?\nThe new policy was so __________ that even its supporters had trouble explaining it.",
      choices: ["transparent", "convoluted", "concise", "predictable", "trivial"],
      answer: 1,
      explain: "‘지지자조차 설명하기 어려웠다’와 호응하는 단어는 ‘convoluted(복잡하게 얽힌)’."
    },
    {
      type: "mc5",
      q: "다음 중 ‘meticulous’와 의미가 가장 가까운 것은?",
      choices: ["careless", "thorough", "rapid", "hostile", "indifferent"],
      answer: 1,
      explain: "meticulous = 매우 세심한 → thorough(철저한)."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 옳은 문장은?",
      choices: [
        "Neither the manager nor the employees was aware of the change.",
        "Neither the manager nor the employees were aware of the change.",
        "Neither the manager nor the employees is aware of the change.",
        "Neither the manager nor the employees has aware of the change.",
        "Neither the manager nor the employees been aware of the change."
      ],
      answer: 1,
      explain: "Neither A nor B 구문에서 동사는 B(가까운 주어)에 일치 → employees이므로 were."
    },
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\nHaving __________ all the relevant data, the committee finally reached a decision.",
      choices: ["review", "reviewed", "reviewing", "to review", "reviews"],
      answer: 1,
      explain: "완료분사구문 ‘Having + p.p.’ → reviewed."
    },
    {
      type: "mc5",
      q: "다음 중 ‘abate’와 의미가 가장 가까운 것은?",
      choices: ["increase", "subside", "begin", "exaggerate", "delay"],
      answer: 1,
      explain: "abate = (강도가) 약해지다 → subside."
    },
    {
      type: "mc5",
      q: "다음 빈칸에 가장 적절한 것은?\nThe witness gave a __________ account of the accident, leaving no detail unmentioned.",
      choices: ["vague", "biased", "detailed", "brief", "silent"],
      answer: 2,
      explain: "‘세부를 빠뜨리지 않은’과 호응 → detailed."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 옳은 문장은?",
      choices: [
        "If I had known earlier, I will have helped you.",
        "If I had known earlier, I would have helped you.",
        "If I have known earlier, I would help you.",
        "If I knew earlier, I will helped you.",
        "If I know earlier, I would helped you."
      ],
      answer: 1,
      explain: "가정법 과거완료: If + had p.p., would have p.p."
    },
    {
      type: "short",
      q: "다음 문장의 빈칸을 한 단어로 채우시오. 영어로만 답하시오.\nShe is allergic to peanuts, ____ she always reads ingredient labels carefully.",
      answer: "so",
      explain: "원인-결과를 잇는 접속사 so가 적절."
    },
    {
      type: "mc5",
      q: "다음 중 ‘inevitable’과 의미가 가장 가까운 것은?",
      choices: ["unlikely", "unavoidable", "optional", "impossible", "irregular"],
      answer: 1,
      explain: "inevitable = 피할 수 없는 → unavoidable."
    },
    {
      type: "mc5",
      q: "다음 빈칸에 가장 적절한 것은?\nThe river, __________ banks were lined with cherry trees, was a popular spot for picnics.",
      choices: ["that", "which", "whose", "who", "what"],
      answer: 2,
      explain: "‘강의 둑’ 소유 관계 → 관계대명사 whose."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 어색한 문장은?",
      choices: [
        "It is essential that he be on time.",
        "I suggest that she take the next bus.",
        "The teacher demanded that the students are quiet.",
        "It is important that everyone follow the rules.",
        "The doctor recommended that he rest for a week."
      ],
      answer: 2,
      explain: "주장·요구·제안·명령 동사의 that절은 (should) + 동사원형이므로 ‘students be quiet’이 옳다."
    },
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\nThe report was __________ accurate that the editor barely changed a word.",
      choices: ["so", "such", "very", "too", "enough"],
      answer: 0,
      explain: "so + 형용사 + that 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘scrutinize’와 의미가 가장 가까운 것은?",
      choices: ["glance at", "examine closely", "ignore", "summarize", "memorize"],
      answer: 1,
      explain: "scrutinize = 면밀히 조사하다 → examine closely."
    },
    {
      type: "mc5",
      q: "다음 빈칸에 가장 적절한 것은?\nDespite __________ tired, she finished the report before midnight.",
      choices: ["being", "to be", "be", "been", "is"],
      answer: 0,
      explain: "전치사 despite 뒤에는 동명사 → being."
    },
    {
      type: "mc5",
      q: "다음 중 ‘ambiguous’와 의미가 가장 가까운 것은?",
      choices: ["clear", "unclear", "loud", "honest", "rare"],
      answer: 1,
      explain: "ambiguous = 애매한 → unclear."
    },
    {
      type: "short",
      q: "괄호 안의 동사를 알맞은 형태로 바꿔 쓰시오. 영어로만 답하시오.\nBy the time we arrived, the movie (already, start) ________________.",
      answer: "had already started",
      explain: "‘도착했을 때 이미 시작한 상태’이므로 과거완료 had + p.p."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 옳은 문장은?",
      choices: [
        "There is many reasons to be optimistic.",
        "There are many reasons to be optimistic.",
        "There be many reasons to be optimistic.",
        "There has many reasons to be optimistic.",
        "There were many reason to be optimistic."
      ],
      answer: 1,
      explain: "There + be 동사의 수는 뒤의 명사에 일치 → many reasons → are."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 단어는?\nThe scientist's hypothesis was eventually __________ by experimental evidence.",
      choices: ["confirmed", "denied", "ignored", "invented", "predicted"],
      answer: 0,
      explain: "‘experimental evidence’와 어울리는 동사는 confirmed(입증되었다)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘reluctant’와 의미가 가장 가까운 것은?",
      choices: ["eager", "hesitant", "skilled", "honest", "frequent"],
      answer: 1,
      explain: "reluctant = 마지못한, 망설이는 → hesitant."
    },
    {
      type: "mc5",
      q: "다음 빈칸에 가장 적절한 것은?\nNot only __________ the project on time, but he also exceeded the targets.",
      choices: ["he completed", "did he complete", "he did complete", "completed he", "he had completed"],
      answer: 1,
      explain: "부정어구 도치: Not only + 조동사 + 주어 + 본동사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘plausible’과 의미가 가장 가까운 것은?",
      choices: ["unlikely", "believable", "fast", "clear-cut", "expensive"],
      answer: 1,
      explain: "plausible = 그럴듯한 → believable."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 표현은?\nShe spoke __________ that even the back rows could hear every word.",
      choices: ["so loudly", "such loud", "very loud", "too loud", "as loud"],
      answer: 0,
      explain: "so + 부사(loudly) + that 구문."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 옳은 문장은?",
      choices: [
        "He is one of the students who is going on the trip.",
        "He is one of the students who are going on the trip.",
        "He is one of the students which are going on the trip.",
        "He is one of the student who are going on the trip.",
        "He is one of the students whom is going on the trip."
      ],
      answer: 1,
      explain: "‘one of the students’의 관계대명사 선행사는 students(복수) → are."
    },
    {
      type: "mc5",
      q: "다음 중 ‘candid’와 의미가 가장 가까운 것은?",
      choices: ["frank", "secret", "rude", "shy", "false"],
      answer: 0,
      explain: "candid = 솔직한 → frank."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIt was not until last month __________ I realized the importance of saving.",
      choices: ["when", "that", "what", "which", "where"],
      answer: 1,
      explain: "It was not until ~ that 강조 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘mitigate’와 의미가 가장 가까운 것은?",
      choices: ["worsen", "alleviate", "ignore", "predict", "delay"],
      answer: 1,
      explain: "mitigate = 완화하다 → alleviate."
    },
    {
      type: "short",
      q: "다음 문장을 간접화법으로 바꿀 때 빈칸에 들어갈 말을 영어로 쓰시오.\nDirect: She said, \"I am tired.\"\nIndirect: She said that she ____ tired.",
      answer: "was",
      explain: "주절이 과거(said)이므로 종속절의 시제도 과거(was)로 일치."
    },
    {
      type: "mc5",
      q: "다음 중 ‘obsolete’와 의미가 가장 가까운 것은?",
      choices: ["modern", "outdated", "common", "delicate", "vital"],
      answer: 1,
      explain: "obsolete = 더 이상 쓰이지 않는 → outdated."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHardly __________ the door when the phone began to ring.",
      choices: ["I had closed", "had I closed", "I closed", "did I close", "I have closed"],
      answer: 1,
      explain: "Hardly + had + 주어 + p.p. ~ when ... 도치 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘arduous’와 의미가 가장 가까운 것은?",
      choices: ["easy", "difficult", "boring", "noisy", "brief"],
      answer: 1,
      explain: "arduous = 몹시 힘든 → difficult."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe lecture was so __________ that several students fell asleep.",
      choices: ["exciting", "boring", "brief", "loud", "vital"],
      answer: 1,
      explain: "‘잠에 빠졌다’와 호응 → boring."
    },
    {
      type: "mc5",
      q: "다음 중 ‘prudent’와 의미가 가장 가까운 것은?",
      choices: ["reckless", "cautious", "rude", "shy", "loud"],
      answer: 1,
      explain: "prudent = 신중한 → cautious."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe more you practice, __________ you will become.",
      choices: ["better", "the better", "best", "more better", "the best"],
      answer: 1,
      explain: "‘The 비교급 ~, the 비교급 ~’ 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘substantial’과 의미가 가장 가까운 것은?",
      choices: ["minor", "significant", "fake", "narrow", "noisy"],
      answer: 1,
      explain: "substantial = 상당한 → significant."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe report needs __________ before submission.",
      choices: ["edit", "to edit", "editing", "edited", "to be editing"],
      answer: 2,
      explain: "need + 동명사 = 수동의 의미(편집되어야 할 필요가 있다)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘deliberate’의 형용사적 의미와 가장 가까운 것은?",
      choices: ["accidental", "intentional", "lazy", "polite", "swift"],
      answer: 1,
      explain: "deliberate(형) = 의도적인 → intentional."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe is much taller __________ her elder brother.",
      choices: ["as", "than", "that", "to", "from"],
      answer: 1,
      explain: "비교급 + than 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘inherent’와 의미가 가장 가까운 것은?",
      choices: ["acquired", "innate", "external", "hidden", "rare"],
      answer: 1,
      explain: "inherent = 본래의 → innate."
    },
    {
      type: "short",
      q: "다음 문장을 수동태로 바꿀 때 빈칸에 들어갈 말을 영어로 쓰시오.\nActive : They built the bridge in 1990.\nPassive: The bridge ________ in 1990.",
      answer: "was built",
      explain: "과거 시제 수동태 was + p.p. → was built."
    },
    {
      type: "mc5",
      q: "다음 중 어법상 옳은 문장은?",
      choices: [
        "Each of the students have a textbook.",
        "Each of the students has a textbook.",
        "Each of the student have a textbook.",
        "Each of the students having a textbook.",
        "Each of the students is have a textbook."
      ],
      answer: 1,
      explain: "Each of + 복수명사 + 단수동사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘ubiquitous’와 의미가 가장 가까운 것은?",
      choices: ["rare", "everywhere", "ancient", "fragile", "noisy"],
      answer: 1,
      explain: "ubiquitous = 어디에나 존재하는."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNo sooner __________ the train left than it began to rain.",
      choices: ["had", "did", "has", "have", "was"],
      answer: 0,
      explain: "No sooner + had + 주어 + p.p. ~ than ... 도치 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘refute’와 의미가 가장 가까운 것은?",
      choices: ["confirm", "disprove", "ignore", "improve", "predict"],
      answer: 1,
      explain: "refute = 논박하다 → disprove."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIf it __________ for your help, I would have failed.",
      choices: ["is not", "had not been", "were not", "would not be", "has not been"],
      answer: 1,
      explain: "혼합 가정법: If it had not been for + 명사 ~ would have p.p."
    },
    {
      type: "mc5",
      q: "다음 중 ‘conspicuous’와 의미가 가장 가까운 것은?",
      choices: ["hidden", "obvious", "small", "rare", "shy"],
      answer: 1,
      explain: "conspicuous = 눈에 잘 띄는 → obvious."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe insisted that the report __________ revised before noon.",
      choices: ["is", "be", "was", "were", "would be"],
      answer: 1,
      explain: "주장·요구 동사 insist + that + (should) + 동사원형."
    },
    {
      type: "mc5",
      q: "다음 중 ‘superficial’과 의미가 가장 가까운 것은?",
      choices: ["deep", "shallow", "fast", "safe", "loud"],
      answer: 1,
      explain: "superficial = 피상적인, 얕은 → shallow."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe puppy is too small __________ a long walk.",
      choices: ["taking", "to take", "for take", "taken", "take"],
      answer: 1,
      explain: "too + 형용사 + to부정사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘profound’와 의미가 가장 가까운 것은?",
      choices: ["deep", "noisy", "easy", "rare", "swift"],
      answer: 0,
      explain: "profound = 깊은, 심오한 → deep."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIt is high time we __________ this problem seriously.",
      choices: ["take", "took", "have taken", "taking", "to take"],
      answer: 1,
      explain: "It is (high) time + 가정법 과거(took)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘incentive’와 의미가 가장 가까운 것은?",
      choices: ["punishment", "motivation", "warning", "reward only", "limit"],
      answer: 1,
      explain: "incentive = 동기를 주는 것 → motivation."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe musician played __________ skillfully that the audience rose to their feet.",
      choices: ["so", "such", "as", "very", "too"],
      answer: 0,
      explain: "so + 부사 + that 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘fragile’과 의미가 가장 가까운 것은?",
      choices: ["sturdy", "delicate", "fast", "expensive", "loud"],
      answer: 1,
      explain: "fragile = 깨지기 쉬운 → delicate."
    },

    // ─────────────────────────────────────────────
    // 지문 21 — 인문/문화 (요지·일치) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 문화",
      passage:
        "Festivals are not simply pauses in the calendar; they are quiet machines for binding a community together. By gathering around the same fire, eating the same dish, and singing songs whose tunes everyone half-remembers, neighbors who barely speak the rest of the year are reminded that they share a story. Anthropologists who study small towns often find that those with strong yearly festivals also have stronger informal networks: people are more likely to lend tools, watch each other's children, or notice when an elderly neighbor falls silent. Cancel the festival for too many years, and these invisible bonds quietly thin.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "축제는 단순한 즐길거리가 아니라 공동체 유대를 강화하는 기능을 한다.",
            "전통 음식은 사라지고 있는 문화이다.",
            "도시의 축제는 농촌의 축제보다 효과가 크다.",
            "축제는 비용이 많이 들기에 폐지하는 편이 낫다.",
            "어른들의 친목 모임이 가장 중요한 사회적 활동이다."
          ],
          answer: 0,
          explain:
            "축제가 공동체의 비공식 네트워크를 강화한다는 점이 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "강한 축제 전통이 있는 마을은 비공식적 네트워크도 강한 경향이 있다.",
            "축제는 공동체의 역사와 무관하다.",
            "신도시는 축제를 만들 수 없다.",
            "축제가 사라져도 공동체는 변하지 않는다.",
            "축제 음식은 공동체 결속과 관련이 없다."
          ],
          answer: 0,
          explain:
            "본문 중반 인류학 연구 결과에 명시된 내용이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 22 — 과학/기술 (제목·빈칸) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 기술",
      passage:
        "Engineers used to assume that bigger batteries were always better, but the recent shift toward small, modular designs is rewriting that rule. A grid built from many smaller storage units is easier to repair, less catastrophic when one unit fails, and often quicker to deploy in places without heavy infrastructure. Modular batteries can also be dispatched closer to where the power is actually used, cutting losses from long-distance transmission. The trade-off is more pieces to manage, which calls for smarter software. Yet as control systems become cheaper, the balance has tilted: the future of storage looks ____________ rather than monolithic.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "The End of Renewable Energy",
            "Why Bigger Batteries Are Always Better",
            "Going Small: The Rise of Modular Storage",
            "Old Grids, New Problems",
            "Software Cannot Replace Hardware"
          ],
          answer: 2,
          explain:
            "‘작고 모듈화된 저장’의 부상을 다루므로 ③이 적절."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "centralized",
            "expensive",
            "distributed",
            "fragile",
            "outdated"
          ],
          answer: 2,
          explain:
            "monolithic의 반대 의미이자 본문 흐름과 일치하는 distributed가 적절."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 23 — 사회/직장 (어휘 흐름) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 직장",
      passage:
        "A culture of constant emergency at work may feel productive, but it ① drains people in ways that show up later. When every request is marked urgent, employees lose the ability to ② distinguish what truly matters, and they begin to treat all tasks as equally important. Over time, this leads to ③ careful prioritization of long-term goals. Sleep suffers, creativity ④ shrinks, and the best workers, who tend to have other options, quietly ⑤ leave for calmer organizations.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "‘모든 일이 다 중요하게 보이게 된다’는 흐름에서는 우선순위가 무너진다는 의미가 와야 하므로 ‘careful prioritization’이 아닌 ‘erosion of prioritization(우선순위 약화)’ 같은 표현이 옳다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 24 — 일상/환경 (주어진 문장 위치) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경",
      passage:
        "Many shoppers feel virtuous when they choose paper bags over plastic at the checkout. ( ① ) Paper, after all, sounds natural and biodegradable, while plastic carries a long shadow of pollution. ( ② ) Producing paper bags actually requires more energy and water per unit than producing plastic ones. ( ③ ) Their real environmental advantage shows up only when they are reused many times or properly recycled. ( ④ ) The same is true of cotton tote bags, which must be used hundreds of times to offset their initial footprint. ( ⑤ )\n\n[주어진 문장]\nThe full picture, however, is more complicated.",
      items: [
        {
          type: "mc5",
          q: "주어진 문장이 들어갈 위치로 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 1,
          explain:
            "‘종이가 자연스러워 보인다’는 통념(①까지) 다음에 ‘그러나 실제 그림은 더 복잡하다’가 들어가고, 그 뒤로 종이의 에너지·수자원 소모(②~) 설명이 이어져야 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 25 — 과학/심리 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 심리",
      passage:
        "Most people believe they would notice an obvious change in front of their eyes.\n\n(A) In a famous experiment, however, observers asked to count basketball passes failed to see a person in a gorilla suit walk straight through the scene.\n\n(B) The reason, researchers argue, is that attention is a narrow spotlight: what falls outside it can vanish from awareness, even if it is large and central.\n\n(C) The lesson is humbling. We see far less of the world than we feel we do, and confidence in our perception should always be paired with a small, healthy doubt.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(B) - (C) - (A)",
            "(C) - (A) - (B)"
          ],
          answer: 0,
          explain:
            "통념(주어진 글) → 반례 실험(A) → 원리 설명(B) → 결론(C)."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 26 — 인문/역사 (주제·함축) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 역사",
      passage:
        "When historians describe a turning point, they usually point to a battle, a treaty, or the rise of a new ruler. Yet many of the deepest changes in human life have arrived almost invisibly: the slow spread of an idea, the quiet adoption of a new tool, the gradual shift in what people consider acceptable. The printing press, for example, did not announce itself with trumpets; it crept through cities one workshop at a time, carrying along habits of reading and arguing that would, decades later, reshape religion and government. To read history only by its headlines is to (A) miss the steady current beneath the waves.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "역사적 사건은 모두 전쟁에서 비롯된다.",
            "거대한 사건만이 진정한 역사적 변화이다.",
            "역사적 변화는 종종 조용하고 점진적인 흐름을 통해 일어난다.",
            "인쇄술은 곧바로 정치 체제를 무너뜨렸다.",
            "헤드라인 뉴스가 가장 정확한 역사 기록이다."
          ],
          answer: 2,
          explain:
            "큰 사건이 아니라 점진적 변화가 깊은 변혁을 만든다는 것이 핵심."
        },
        {
          type: "mc5",
          q: "(A) miss the steady current beneath the waves가 의미하는 바로 가장 적절한 것은?",
          choices: [
            "표면적 사건만 보고 근저의 점진적 변화를 놓친다.",
            "파도를 무시한 채 항해한다.",
            "역사 서술은 항상 정확하다.",
            "조용한 흐름은 위험하지 않다.",
            "역사책은 모두 다시 쓰여야 한다."
          ],
          answer: 0,
          explain:
            "‘파도(헤드라인)’와 ‘바닥의 흐름(점진적 변화)’ 비유. 표면만 보고 깊은 흐름을 놓친다는 의미."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 27 — 사회/심리 (빈칸·주제) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 심리",
      passage:
        "When we make a decision under pressure, our minds often default to whatever option is easiest to picture. A vivid news story about a plane crash, for example, can make us afraid of flying, even though the statistics for road travel are far more alarming. Marketers, politicians, and journalists all know this and routinely supply the images that shape our sense of risk. Protecting our judgment, then, requires a small but stubborn habit: when a choice feels obvious, we should pause and ask whether ____________, or only the most memorable.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "we are seeing the full picture",
            "the price is reasonable",
            "the news is recent",
            "the speaker is famous",
            "the story is funny"
          ],
          answer: 0,
          explain:
            "‘only the most memorable’와 대비되는 표현은 ‘full picture(전체 그림)’."
        },
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "사람들은 통계적으로 위험을 정확히 평가한다.",
            "기억하기 쉬운 정보가 우리 판단을 왜곡할 수 있다.",
            "비행기 여행은 자동차 여행보다 항상 위험하다.",
            "언론 보도는 모두 신뢰할 수 있다.",
            "정치인은 통계를 사용해서는 안 된다."
          ],
          answer: 1,
          explain:
            "가용성 휴리스틱(availability heuristic) 효과에 대한 글이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 28 — 과학/생태 (요지·어법) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 생태",
      passage:
        "Wolves were once seen as enemies of healthy ecosystems and were driven out of many regions. When they ① returned to Yellowstone in the 1990s, however, the landscape itself began to change. Elk that had grazed freely now ② kept moving to avoid predators, allowing willows and aspens along the rivers ③ to recover. New tree growth provided shade and cooler water, ④ which attracted beavers, fish, and birds. Even the rivers themselves shifted, ⑤ flow more steadily as roots stabilized the banks. The wolf, in other words, had been holding far more together than anyone had realized.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "포식자는 생태계의 유일한 위협 요소이다.",
            "최상위 포식자의 복원이 생태계 전반을 회복시킬 수 있다.",
            "관광 수익을 위해 늑대를 보호해야 한다.",
            "엘크는 생태계의 가장 중요한 종이다.",
            "비버 개체수는 강의 수질에 영향을 주지 않는다."
          ],
          answer: 1,
          explain:
            "Yellowstone 늑대 복원 사례가 보여주는 ‘트로픽 캐스케이드’ 효과가 글의 핵심."
        },
        {
          type: "mc5",
          q: "어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "⑤의 flow는 분사구문의 분사 형태가 와야 하므로 ‘flowing’이 옳다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 29 — 일상 (심경) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Jin had spent six months training for the marathon, and now the last hill rose in front of him. His legs felt unfamiliar, as if they belonged to someone else, and the cheers from the sidewalk seemed to come from very far away. He told himself a single sentence — just one more turn — and his feet, almost without permission, kept moving. When the finish line finally appeared between the trees, he did not even cry. He just smiled, slow and steady, the way one smiles at a very old promise finally kept.",
      items: [
        {
          type: "mc5",
          q: "Jin의 심경으로 가장 적절한 것은?",
          choices: [
            "exhausted but quietly fulfilled",
            "angry and resentful",
            "anxious and uncertain",
            "joyful and surprised",
            "indifferent and bored"
          ],
          answer: 0,
          explain:
            "지친 몸과 함께 오랜 약속을 지킨 듯한 잔잔한 만족감이 묘사된다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 30 — 인문/철학 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 철학",
      passage:
        "Ancient Stoic philosophers taught their students to separate what could be controlled from what could not. The weather, the opinions of others, and the actions of strangers belonged to the second group; one's own choices, attention, and responses belonged to the first. Worry directed at uncontrollable events, the Stoics argued, was a kind of waste, while the careful exercise of one's own judgment was the truest source of freedom. Modern psychologists, observing patients struggling with anxiety, have rediscovered a strikingly similar idea.\n\n[요약문]\nThe Stoics suggested that lasting freedom comes from focusing on what one can (A) ____________ and from refusing to (B) ____________ over what one cannot.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) control  (B) worry",
            "(A) ignore   (B) celebrate",
            "(A) buy      (B) think",
            "(A) avoid    (B) judge",
            "(A) hide     (B) speak"
          ],
          answer: 0,
          explain:
            "스토아 철학의 핵심: 통제 가능한 것에 집중하고 통제 불가능한 것에 걱정하지 말라."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 31 — 장문 독해 (제목·빈칸·일치) 3문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 장문 (사회·교육)",
      passage:
        "For most of the twentieth century, schools treated literacy as a fixed destination: once a child could read a newspaper aloud, the work was largely done. The internet has made that picture badly out of date. A modern reader meets a tide of texts that no editor has filtered, written by authors whose intentions are not always visible, and surrounded by images and links designed to capture attention rather than to inform. Knowing how to decode words is no longer enough; one must also be able to ask who wrote a passage, why, and on whose behalf.\nThis broader skill is sometimes called critical literacy. It includes the habit of checking dates, comparing sources, and noticing when a story is missing a key voice. Children who practice it from a young age tend to be less easily fooled by hoaxes and less prone to share misinformation, even when the headline excites them. Schools that take the idea seriously make space for slow reading, classroom debate, and the patient work of asking, again and again, where a claim actually comes from.\nThe risk of ignoring this shift is not only that students will believe false things. It is that they will lose trust in true ones. When every claim looks equally plausible, the natural response is cynical dismissal of all of them. Critical literacy, properly taught, ____________: it gives young readers a way to weigh evidence rather than to give up on it.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Reading Aloud Is Enough",
            "From Decoding Words to Weighing Evidence: The New Literacy",
            "The History of the Newspaper",
            "Why Schools Should Teach Less",
            "How to Stop Children Using the Internet"
          ],
          answer: 1,
          explain:
            "단순 읽기에서 비판적 평가 능력으로 확장되는 문해력이 핵심."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "is the cure for both gullibility and cynicism",
            "guarantees that all news is reliable",
            "should be reserved for adults only",
            "replaces the need for traditional reading",
            "discourages classroom discussion"
          ],
          answer: 0,
          explain:
            "비판적 문해력이 ‘쉽게 속음’과 ‘냉소적 거부’ 모두에 대한 해법이라는 흐름이 자연스럽다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "비판적 문해력은 출처와 의도를 묻는 습관을 포함한다.",
            "어릴 때부터 비판적 문해력을 연습하면 허위정보 공유가 줄어드는 경향이 있다.",
            "느린 읽기와 토론은 비판적 문해력 교육의 일부이다.",
            "비판적 문해력은 가짜 뉴스만 가려내고 진실에 대한 신뢰는 줄인다.",
            "단어를 읽어내는 능력만으로는 현대의 문해력으로 충분하지 않다."
          ],
          answer: 3,
          explain:
            "본문은 비판적 문해력이 ‘쉽게 속음’과 ‘모든 것을 의심하는 냉소’ 모두에 대한 해독제라고 했으므로 ④는 본문과 어긋난다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 단독 문제 — 추가 어휘·어법 묶음
    // ─────────────────────────────────────────────
    {
      type: "mc5",
      q: "다음 중 ‘alleviate’와 의미가 가장 가까운 것은?",
      choices: ["worsen", "ease", "ignore", "delay", "raise"],
      answer: 1,
      explain: "alleviate = 완화하다 → ease."
    },
    {
      type: "mc5",
      q: "다음 중 ‘negligible’과 의미가 가장 가까운 것은?",
      choices: ["important", "trivial", "loud", "honest", "rare"],
      answer: 1,
      explain: "negligible = 무시해도 좋은 → trivial."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNot a single word __________ during the entire meeting.",
      choices: ["he said", "did he say", "he had said", "he says", "saying he"],
      answer: 1,
      explain: "부정어 도치: Not a single word + did + 주어 + 동사원형."
    },
    {
      type: "mc5",
      q: "다음 중 ‘benevolent’와 의미가 가장 가까운 것은?",
      choices: ["cruel", "kind", "rich", "swift", "shy"],
      answer: 1,
      explain: "benevolent = 자애로운 → kind."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe work proved more difficult than __________.",
      choices: ["expecting", "expected", "to expect", "expects", "have expected"],
      answer: 1,
      explain: "than (it was) expected. 과거분사 expected가 적절."
    },
    {
      type: "mc5",
      q: "다음 중 ‘discrepancy’와 의미가 가장 가까운 것은?",
      choices: ["agreement", "difference", "speed", "duty", "quality"],
      answer: 1,
      explain: "discrepancy = 불일치 → difference."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe behaves as if she __________ the manager.",
      choices: ["is", "be", "were", "had", "has been"],
      answer: 2,
      explain: "as if + 가정법 과거(현재 사실의 반대) → were."
    },
    {
      type: "mc5",
      q: "다음 중 ‘novel(형용사)’과 의미가 가장 가까운 것은?",
      choices: ["new", "old", "boring", "loud", "shy"],
      answer: 0,
      explain: "novel(형) = 새로운 → new."
    },
    {
      type: "short",
      q: "다음 문장을 분사구문으로 바꿀 때 빈칸에 들어갈 한 단어를 영어로 쓰시오.\nAs she felt tired, she went to bed early.\n→ ________ tired, she went to bed early.",
      answer: "Feeling",
      explain: "원인을 나타내는 분사구문, 능동의 의미 → Feeling."
    },
    {
      type: "mc5",
      q: "다음 중 ‘arbitrary’와 의미가 가장 가까운 것은?",
      choices: ["random", "careful", "fair", "rare", "loud"],
      answer: 0,
      explain: "arbitrary = 임의의 → random."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nLittle __________ that she would later become a famous scientist.",
      choices: ["she suspected", "did she suspect", "she did suspect", "had she suspected", "she has suspected"],
      answer: 1,
      explain: "Little + 도치: did + 주어 + 동사원형."
    },
    {
      type: "mc5",
      q: "다음 중 ‘tedious’와 의미가 가장 가까운 것은?",
      choices: ["fun", "boring", "fast", "easy", "rare"],
      answer: 1,
      explain: "tedious = 지루한 → boring."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nMost of the cake __________ already eaten.",
      choices: ["have been", "has been", "are", "were", "being"],
      answer: 1,
      explain: "Most of + 단수명사(cake) + 단수동사(has)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘elaborate(형)’와 의미가 가장 가까운 것은?",
      choices: ["simple", "detailed", "false", "rare", "noisy"],
      answer: 1,
      explain: "elaborate(형) = 정교한, 상세한 → detailed."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ the rain, the picnic was canceled.",
      choices: ["Because", "Because of", "Despite", "Although", "Since of"],
      answer: 1,
      explain: "뒤에 명사구(the rain)가 오므로 전치사구 because of."
    },
    {
      type: "mc5",
      q: "다음 중 ‘sustain’과 의미가 가장 가까운 것은?",
      choices: ["maintain", "destroy", "ignore", "limit", "doubt"],
      answer: 0,
      explain: "sustain = 유지하다 → maintain."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ honest he is, he sometimes makes small mistakes.",
      choices: ["However", "Whatever", "Whoever", "Wherever", "Whichever"],
      answer: 0,
      explain: "However + 형용사 + 주어 + 동사 = 아무리 ~할지라도."
    },
    {
      type: "mc5",
      q: "다음 중 ‘persistent’와 의미가 가장 가까운 것은?",
      choices: ["temporary", "continuous", "weak", "rare", "shy"],
      answer: 1,
      explain: "persistent = 지속되는 → continuous."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHe denied __________ the document without permission.",
      choices: ["sign", "to sign", "signing", "signed", "having signing"],
      answer: 2,
      explain: "deny + 동명사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘futile’과 의미가 가장 가까운 것은?",
      choices: ["useful", "pointless", "fast", "fragile", "loud"],
      answer: 1,
      explain: "futile = 헛된 → pointless."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe team consists __________ five members.",
      choices: ["of", "in", "for", "from", "to"],
      answer: 0,
      explain: "consist of = ~로 구성되다."
    },
    {
      type: "mc5",
      q: "다음 중 ‘ambivalent’와 의미가 가장 가까운 것은?",
      choices: ["certain", "mixed", "fast", "kind", "quiet"],
      answer: 1,
      explain: "ambivalent = 양가감정의 → mixed."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe is the very person __________ I was looking for.",
      choices: ["who", "whose", "whom", "which", "what"],
      answer: 2,
      explain: "전치사 for의 목적어 + 사람 → whom."
    },
    {
      type: "mc5",
      q: "다음 중 ‘exacerbate’와 의미가 가장 가까운 것은?",
      choices: ["improve", "worsen", "ignore", "predict", "rest"],
      answer: 1,
      explain: "exacerbate = 악화시키다 → worsen."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nWe had no choice but __________ his offer.",
      choices: ["accept", "to accept", "accepting", "accepted", "to accepting"],
      answer: 1,
      explain: "have no choice but + to부정사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘imminent’와 의미가 가장 가까운 것은?",
      choices: ["distant", "approaching", "false", "rare", "huge"],
      answer: 1,
      explain: "imminent = 임박한 → approaching."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThis problem is, __________ I know, the most challenging one.",
      choices: ["as far as", "as long as", "as soon as", "as well as", "as if"],
      answer: 0,
      explain: "as far as I know = 내가 아는 한."
    },
    {
      type: "mc5",
      q: "다음 중 ‘viable’과 의미가 가장 가까운 것은?",
      choices: ["impossible", "feasible", "hidden", "false", "rare"],
      answer: 1,
      explain: "viable = 실행 가능한 → feasible."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe report, __________ in haste, contained several errors.",
      choices: ["writing", "wrote", "written", "to write", "writes"],
      answer: 2,
      explain: "보고서가 ‘쓰여진’ → 과거분사 written."
    },
    {
      type: "mc5",
      q: "다음 중 ‘vague’와 의미가 가장 가까운 것은?",
      choices: ["clear", "uncertain", "loud", "polite", "swift"],
      answer: 1,
      explain: "vague = 막연한 → uncertain."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThis is the village __________ I grew up.",
      choices: ["which", "that", "what", "where", "when"],
      answer: 3,
      explain: "장소를 나타내는 관계부사 where."
    },
    {
      type: "mc5",
      q: "다음 중 ‘tentative’와 의미가 가장 가까운 것은?",
      choices: ["final", "provisional", "rude", "rare", "swift"],
      answer: 1,
      explain: "tentative = 잠정적인 → provisional."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHe explained the rules __________ thoroughly that no one was confused.",
      choices: ["so", "such", "very", "too", "as"],
      answer: 0,
      explain: "so + 부사 + that 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘lucrative’와 의미가 가장 가까운 것은?",
      choices: ["profitable", "loud", "rare", "shy", "easy"],
      answer: 0,
      explain: "lucrative = 수익성 좋은 → profitable."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ the door, he stepped quietly inside.",
      choices: ["Open", "Opening", "To open", "Opened", "Opens"],
      answer: 1,
      explain: "분사구문(능동) → Opening."
    },
    {
      type: "mc5",
      q: "다음 중 ‘scarce’와 의미가 가장 가까운 것은?",
      choices: ["plentiful", "rare", "loud", "polite", "swift"],
      answer: 1,
      explain: "scarce = 부족한, 드문 → rare."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nSeldom __________ such a beautiful sunset.",
      choices: ["I have seen", "have I seen", "I had seen", "did I saw", "I see"],
      answer: 1,
      explain: "Seldom 도치: 조동사(have) + 주어 + p.p."
    },
    {
      type: "mc5",
      q: "다음 중 ‘endorse’와 의미가 가장 가까운 것은?",
      choices: ["reject", "support", "ignore", "reduce", "predict"],
      answer: 1,
      explain: "endorse = 지지하다 → support."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ time you call, I will be ready.",
      choices: ["Whatever", "Whenever", "Wherever", "Whoever", "Whichever"],
      answer: 1,
      explain: "‘언제 ~ 하든’ → Whenever."
    },
    {
      type: "mc5",
      q: "다음 중 ‘diligent’와 의미가 가장 가까운 것은?",
      choices: ["lazy", "hardworking", "rude", "quiet", "shy"],
      answer: 1,
      explain: "diligent = 부지런한 → hardworking."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHe acted __________ he had seen a ghost.",
      choices: ["as if", "even if", "in case", "so that", "now that"],
      answer: 0,
      explain: "as if + 가정법: 마치 ~인 것처럼."
    },
    {
      type: "mc5",
      q: "다음 중 ‘obscure(형)’와 의미가 가장 가까운 것은?",
      choices: ["famous", "unclear", "loud", "polite", "swift"],
      answer: 1,
      explain: "obscure(형) = 잘 알려지지 않은, 모호한 → unclear."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe is taller than any other student __________ her class.",
      choices: ["of", "in", "at", "for", "to"],
      answer: 1,
      explain: "in + 집단(class)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘compel’과 의미가 가장 가까운 것은?",
      choices: ["force", "allow", "praise", "ignore", "predict"],
      answer: 0,
      explain: "compel = 강요하다 → force."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ surprising the result was, no one questioned it.",
      choices: ["However", "Whatever", "Whichever", "Whenever", "Whoever"],
      answer: 0,
      explain: "However + 형용사 + 주어 + 동사 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘reluctance’와 의미가 가장 가까운 것은?",
      choices: ["eagerness", "hesitation", "speed", "quality", "noise"],
      answer: 1,
      explain: "reluctance = 꺼림 → hesitation."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIt is no use __________ over spilt milk.",
      choices: ["cry", "to cry", "crying", "cried", "have cried"],
      answer: 2,
      explain: "It is no use + 동명사 = ~해도 소용없다."
    },
    {
      type: "mc5",
      q: "다음 중 ‘meager’와 의미가 가장 가까운 것은?",
      choices: ["abundant", "scanty", "loud", "rare", "swift"],
      answer: 1,
      explain: "meager = 빈약한 → scanty."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nWe look forward to __________ from you soon.",
      choices: ["hear", "hearing", "have heard", "be heard", "to hear"],
      answer: 1,
      explain: "look forward to + 동명사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘consensus’와 의미가 가장 가까운 것은?",
      choices: ["disagreement", "agreement", "opinion poll", "speech", "rumor"],
      answer: 1,
      explain: "consensus = 의견 일치 → agreement."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNo other city in the country is __________ Seoul in size.",
      choices: ["as larger as", "as large as", "so larger as", "more large than", "biggest than"],
      answer: 1,
      explain: "원급 비교: as + 원급 + as."
    },
    {
      type: "mc5",
      q: "다음 중 ‘versatile’과 의미가 가장 가까운 것은?",
      choices: ["limited", "adaptable", "rude", "rare", "loud"],
      answer: 1,
      explain: "versatile = 다재다능한, 다용도의 → adaptable."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNever before __________ such an enthusiastic crowd.",
      choices: ["I have seen", "had I seen", "have I seen", "I saw", "did I saw"],
      answer: 2,
      explain: "Never before + have + 주어 + p.p. (현재완료 도치)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘rigorous’와 의미가 가장 가까운 것은?",
      choices: ["strict", "flexible", "loud", "rare", "shy"],
      answer: 0,
      explain: "rigorous = 엄격한 → strict."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThis is the book __________ cover is torn.",
      choices: ["which", "whose", "that", "of which it", "what"],
      answer: 1,
      explain: "소유 관계 → whose."
    },
    {
      type: "mc5",
      q: "다음 중 ‘unanimous’와 의미가 가장 가까운 것은?",
      choices: ["divided", "agreed by all", "secret", "rare", "loud"],
      answer: 1,
      explain: "unanimous = 만장일치의."
    },

    // ─────────────────────────────────────────────
    // 지문 32 — 사회 (목적) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Dear Mr. Patel,\nThank you for submitting your application for the City Library Volunteer Program. After reviewing your background and your interest in supporting children's reading hours, we are pleased to invite you to our orientation session on May 11 at 6 p.m. The session will cover safety procedures, scheduling, and a short tour of the children's wing. Please bring a photo ID and wear comfortable shoes. If you cannot attend on this date, kindly reply to this email and we will arrange an alternative.\nWith appreciation,\nThe Volunteer Coordinator",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "자원봉사 신청을 거절하기 위해",
            "오리엔테이션 일정을 안내하기 위해",
            "도서관 신축을 알리기 위해",
            "유료 강좌를 모집하기 위해",
            "어린이 도서를 기증해 달라고 요청하기 위해"
          ],
          answer: 1,
          explain:
            "‘invite you to our orientation session ~’가 핵심."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 33 — 과학 (요지) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "Trees do not grow alone. Beneath the forest floor, fine fungal threads called mycorrhizae connect the roots of many trees, sometimes across entire hillsides. Through this hidden network, water, sugar, and even chemical warning signals travel between species that, on the surface, appear to be silent neighbors. A wounded tree can alert nearby trees to coming pests; a young sapling shaded by older trees can be fed by them through these threads. The picture of nature as a contest of solitary individuals is, at least in the forest, only half the story.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "숲의 나무들은 균근 네트워크를 통해 자원과 정보를 공유한다.",
            "균근은 나무에 해를 끼치는 기생체이다.",
            "어린 나무는 그늘에서 자라지 못한다.",
            "숲의 나무들은 서로 완전히 독립적이다.",
            "숲의 토양은 영양이 부족하다."
          ],
          answer: 0,
          explain:
            "균근 네트워크를 통한 자원·신호 공유가 글 전체의 핵심이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 34 — 일상 (지칭 추론) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "When Sora's grandfather visited from the countryside, ① he insisted on taking her to the small bakery on the corner. The owner, an old friend of ② his, had once worked at the same shipyard. Sora watched as ③ he laughed at jokes she did not quite catch and asked about people whose names she had never heard. On the way home, ④ he handed her a small loaf wrapped in brown paper and said, \"Some places remember you better than your own house.\" That evening Sora wrote the sentence down so that ⑤ she would not forget it.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분이 가리키는 대상이 다른 하나는?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "①~④는 모두 grandfather를 가리키지만 ⑤ she는 Sora를 가리킨다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 35 — 사회 (무관한 문장) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Public libraries serve as quiet engines of social mobility.\n① They offer free access to books, computers, and study space for those who cannot afford them at home.\n② Many libraries also host job-search workshops, language classes, and storytime sessions for young children.\n③ Recent surveys show that frequent library users tend to score higher on measures of civic engagement.\n④ Modern e-readers have made carrying multiple books much easier for travelers.\n⑤ For many immigrants, the local library is the first institution that welcomes them without asking for paperwork or fees.",
      items: [
        {
          type: "mc5",
          q: "윗글에서 전체 흐름과 관계 없는 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "④는 전자책 단말기 이야기로, 도서관의 사회적 역할이라는 흐름과 무관하다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 36 — 사회/심리 (장문 2문항: 제목·빈칸)
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 장문 (사회·심리)",
      passage:
        "Cities that succeed in lowering crime rates are not always the ones that hire the most police officers. Several recent studies suggest that improvements in street lighting, the addition of small parks, and the consistent care of vacant lots can have a measurable effect on safety. The reason is partly psychological: a well-kept street signals that someone is paying attention, which discourages opportunistic offenders. It is also social: when residents feel comfortable lingering outside, ordinary daily life itself becomes a form of surveillance, far gentler and far more humane than cameras or patrols.\nNone of this means that policing is unimportant. Serious crimes still require trained responders, and victims deserve a system that takes their experiences seriously. But the long, slow work of building safe neighborhoods involves many hands that wear no uniforms: the gardener tending a corner plot, the shopkeeper who keeps her lights on after dark, the teenager who walks her younger siblings to school. A city that invests only in enforcement and ignores these quieter forms of care is, in effect, ____________.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Cameras Solve Every Crime",
            "Hidden Helpers: How Ordinary Care Builds Safe Streets",
            "The Failure of Public Parks",
            "Why More Police Always Lower Crime",
            "Vacant Lots and Property Prices"
          ],
          answer: 1,
          explain:
            "조명·공원·일상적 돌봄 같은 비강제적 요인이 안전한 거리를 만든다는 글의 주제와 맞다."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "trying to grow a garden without soil",
            "wasting money on lights",
            "investing wisely in technology",
            "solving the problem completely",
            "ignoring the law altogether"
          ],
          answer: 0,
          explain:
            "‘조용한 돌봄’이라는 토양 없이 단속(꽃)만 심는 비유. 따라서 ①이 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 37 — 과학 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "Vaccines work by introducing the immune system to a harmless version of a threat.\n\n(A) The body, mistaking it for a real invader, produces antibodies and remembers how to make them again.\n\n(B) When the actual pathogen later arrives, the prepared immune system can respond within hours rather than days, often stopping the disease before symptoms appear.\n\n(C) This is why widespread vaccination protects not only those who receive it but also infants and patients whose own immune systems cannot respond well.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(C) - (A) - (B)",
            "(C) - (B) - (A)"
          ],
          answer: 0,
          explain:
            "면역 인지(A) → 실제 감염 시 빠른 대응(B) → 집단면역의 의의(C). 자연스러운 흐름이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 38 — 환경/사회 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경",
      passage:
        "When researchers compared two neighborhoods of similar income, they found that the one with abundant street trees reported lower stress levels, fewer asthma cases, and slightly cooler summers. Trees absorb particulate matter, shade pavement, and provide a quiet visual rest in busy streets. The cost of planting and maintaining urban trees, the authors note, is small relative to the long-term savings in health care and energy use. Yet street trees are often the first item cut from city budgets when finances tighten.\n\n[요약문]\nUrban trees offer (A) ____________ public benefits at a (B) ____________ cost, but they are often undervalued in budget decisions.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) substantial  (B) modest",
            "(A) trivial      (B) huge",
            "(A) hidden       (B) growing",
            "(A) rare         (B) low",
            "(A) limited      (B) fair"
          ],
          answer: 0,
          explain:
            "‘상당한(substantial) 이익’을 ‘작은(modest) 비용’으로 제공한다는 본문 맥락과 일치한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 39 — 인문 (어법) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 인문",
      passage:
        "History is filled with figures ① whose ideas seemed strange in their own time and ② became common sense in ours. Galileo's claim that the Earth moves around the sun ③ was once considered scandalous; today it is taught to children. The pattern is so frequent that we should ④ pause before dismissing any idea simply because it sounds odd. We should ask whether the idea is supported by evidence and whether our discomfort with it ⑤ are perhaps a clue that it challenges something we have not yet examined.",
      items: [
        {
          type: "mc5",
          q: "어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "⑤의 주어는 our discomfort(단수)이므로 동사는 is가 되어야 한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 40 — 예술/문학 (요지·일치) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 예술",
      passage:
        "A good translator does not merely swap words from one language for another. She listens to the rhythm of a sentence, the shadow it casts, the way a single phrase makes a reader pause. Then she tries to build a sentence in the new language that does similar work, even if the words look very different. Sometimes a perfect equivalent does not exist, and the translator must choose between two faithful losses. This is why the same novel translated by two skilled hands can feel like two distinct, equally honest books — and why translation is best understood not as copying, but as a quiet form of writing.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "번역은 단순한 단어 교체가 아니라 일종의 글쓰기에 가깝다.",
            "기계 번역은 곧 인간 번역을 대체할 것이다.",
            "원작이 항상 번역본보다 우월하다.",
            "한 작품에 대한 번역본은 하나뿐이어야 한다.",
            "번역은 외국어 학습을 방해한다."
          ],
          answer: 0,
          explain:
            "번역이 ‘copying’이 아닌 ‘a quiet form of writing’이라는 마지막 문장이 핵심이다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "모든 언어 사이에는 완벽한 등가어가 항상 존재한다.",
            "두 명의 숙련된 번역자가 같은 작품을 옮기면 결과는 동일하다.",
            "번역은 때때로 두 가지 충실한 손실 중 하나를 선택하는 작업이다.",
            "좋은 번역자는 원문의 리듬을 무시한다.",
            "번역은 문학 작품에는 적용되지 않는다."
          ],
          answer: 2,
          explain:
            "‘the translator must choose between two faithful losses’가 본문에 명시되어 있다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 41 — 일상/건강 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 건강",
      passage:
        "Stretching after exercise feels good, but its benefits are widely misunderstood.\n\n(A) Many athletes assume that stretching prevents injury or sharply boosts performance, yet careful studies show only modest effects in most cases.\n\n(B) What stretching does reliably is improve flexibility over time, especially when practiced consistently and held for longer durations.\n\n(C) For most people, the best routine combines a brief warm-up before activity with a more thorough stretch afterward, when muscles are warm and pliant.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(B) - (C) - (A)",
            "(C) - (A) - (B)"
          ],
          answer: 0,
          explain:
            "통념과 한계(A) → 실제 효과(B) → 권고(C). 가장 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 42 — 사회 (주어진 문장 위치) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Communities sometimes fall into a pattern of blaming a single neighbor for problems that have many causes. ( ① ) Once a person is cast as the source of trouble, every minor incident is read as confirmation of that role. ( ② ) Even acts of kindness from the labeled person are reinterpreted as suspicious. ( ③ ) The damage extends beyond the individual, since the rest of the community grows used to a story in which they themselves are blameless. ( ④ ) Healing this pattern requires both honest accountability and a willingness to revise the story when evidence shifts. ( ⑤ )\n\n[주어진 문장]\nThis kind of scapegoating offers a temporary sense of relief, but it tends to obscure the real problems.",
      items: [
        {
          type: "mc5",
          q: "주어진 문장이 들어갈 위치로 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 0,
          explain:
            "‘scapegoating’의 정의 격인 도입 문장이므로 ①에 들어가 그 뒤의 ‘일단 누군가가 원흉으로 지목되면…’의 흐름으로 이어진다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 43 — 사회 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Workplaces that allow employees to choose, within limits, when and where they work often see higher engagement than those that demand identical schedules. The reason is not that workers want to do less; many actually put in similar or longer hours. What changes is their sense of being trusted, which feeds into a willingness to handle difficulties without bitterness. Rigid systems, by contrast, can produce technically correct compliance with little of the loyalty that makes hard times survivable.\n\n[요약문]\nFlexibility at work tends to increase engagement because it signals (A) ____________, which fosters (B) ____________ during difficult periods.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) trust    (B) loyalty",
            "(A) wealth   (B) anger",
            "(A) talent   (B) silence",
            "(A) speed    (B) doubt",
            "(A) safety   (B) escape"
          ],
          answer: 0,
          explain:
            "유연성이 신뢰의 신호로 작동하고, 그 결과 어려운 시기에 충성심을 키운다는 본문 흐름과 일치."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 44 — 인문/철학 (제목·빈칸) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 철학",
      passage:
        "An old debate in ethics asks whether morality is something we discover, like the laws of physics, or something we build, like a city. Realists hold the first view: certain actions are wrong everywhere and always, even if no one sees them. Constructivists hold the second: what counts as right or wrong is shaped by long human conversation and can be revised as that conversation continues. Most ordinary moral life slides between the two views, treating some judgments as nearly unshakable while quietly negotiating others. The debate matters less for daily choices than for moments when a society must decide whether to ____________ a long-standing rule.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Ethics Is Useless",
            "Discovered or Built? Two Views of Morality",
            "How to Win Every Argument",
            "Physics and Morality Are the Same",
            "Why Constructivists Are Always Right"
          ],
          answer: 1,
          explain:
            "도덕에 대한 실재론과 구성주의 두 입장을 다루므로 ②가 가장 적절."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "ignore",
            "reconsider",
            "memorize",
            "advertise",
            "translate"
          ],
          answer: 1,
          explain:
            "오랜 규칙을 ‘재고(reconsider)’할지 결정하는 순간이 두 입장이 충돌하는 지점이라는 흐름이 자연스럽다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 45 — 일상 (어휘) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Walking to work, Mira began to ① notice things she had previously ignored. The bakery, whose smell now greeted her each morning, had been on that block for years, but her car had always ② sped past it. A tiny sticker shop, an old man's vegetable stand, a corner where two streets met at an unusual angle — each had been ③ invisible to her until her pace slowed. The same neighborhood, she realized, could be ④ identical or new, depending on how fast one moved through it. Walking, in this sense, was less about the destination and more about ⑤ widening her eyes.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "같은 동네가 ‘속도에 따라 다르게 보인다’는 흐름에서는 ‘낯익거나 새롭거나(familiar or new)’가 자연스럽다. ‘identical or new’는 의미 모순."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 46 — 사회 (장문 2문항: 주제·일치)
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 장문 (사회·기술)",
      passage:
        "Smartphones are often blamed for shortening human attention, but the picture is more nuanced. The devices themselves are mostly neutral; what shapes our attention is the way the apps on them are designed. Many platforms are built to maximize the amount of time users spend scrolling, since attention can be sold to advertisers. They achieve this by mixing rewards we cannot easily predict — a surprising message, a new like, a video chosen by an opaque algorithm — with bright colors and small vibrations that nudge us back to the screen.\nKnowing this, some users have found relief not by abandoning their phones but by reshaping how they use them. They turn off notifications they did not consciously choose to receive. They keep social apps off the home screen, so reaching them requires a small extra step. They allow themselves a daily window for messages and ignore them outside it. None of these moves require great willpower; they simply add a little friction between impulse and action.\nWhat the most thoughtful users discover is that the goal is not to defeat technology but to set its terms. A phone that interrupts you whenever someone, somewhere, has uploaded a clip is a different object from a phone that waits patiently until you choose to look. The change is small in design but enormous in feel.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "스마트폰을 완전히 끊는 것이 유일한 해법이다.",
            "사용자가 기기 사용 환경을 의도적으로 재설정하면 주의력을 보호할 수 있다.",
            "광고 산업이 사라지면 모든 문제가 해결된다.",
            "스마트폰은 본질적으로 유익하기에 사용 시간을 늘려야 한다.",
            "알림은 많을수록 효율적이다."
          ],
          answer: 1,
          explain:
            "사용자가 알림·홈 화면·메시지 시간대 등을 재설정해 마찰을 추가하면 주의력을 보호할 수 있다는 흐름."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "많은 앱은 사용자의 체류 시간을 최대화하도록 설계된다.",
            "예측 불가한 보상은 사용자 주의를 끌기 위한 설계 요소이다.",
            "필자는 기술을 완전히 이긴다는 목표를 권한다.",
            "알림을 끄는 것은 충동과 행동 사이에 마찰을 더한다.",
            "어떤 사용자는 메시지 확인을 하루 일정 시간으로 제한한다."
          ],
          answer: 2,
          explain:
            "필자는 ‘기술을 이기는 것’이 아니라 ‘조건을 설정하는 것’이라고 명시한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 47 — 일상 (심경) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Eun had thought the test would be easy. The first three pages were familiar, the kind of problems she had practiced for weeks, and she answered them quickly. Turning to the fourth page, she felt the air change. The questions seemed to be in a different language, every term half-remembered, every formula just out of reach. She glanced up at the clock and saw that twenty minutes had already vanished. Her pen hovered over the paper. The room, until now bright and ordinary, felt suddenly small and pressing.",
      items: [
        {
          type: "mc5",
          q: "Eun의 심경 변화로 가장 적절한 것은?",
          choices: [
            "confident → anxious",
            "bored → excited",
            "indifferent → grateful",
            "angry → relaxed",
            "hopeful → triumphant"
          ],
          answer: 0,
          explain:
            "처음에는 자신감이 있었으나 어려운 문제와 시간 압박에 불안해진다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 48 — 환경 (제목) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경",
      passage:
        "Freight trains carry far more cargo per liter of fuel than trucks, yet many countries still move most goods by road. The reasons are partly historical — highways received decades of public investment while rail lines aged — and partly logistical, since trains require coordinated schedules and dedicated tracks. As fuel prices rise and emissions targets tighten, however, governments are beginning to reconsider rail. Modest investments in switching yards, electrification, and last-mile connections can shift surprising amounts of freight off the highway, with benefits for both budgets and air quality.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Trucks Are Always Faster Than Trains",
            "Why Highways Were a Mistake",
            "Putting Freight Back on the Rails",
            "The Cost of Coal Trains",
            "Air Travel and the Environment"
          ],
          answer: 2,
          explain:
            "트럭에서 철도로 화물을 옮기는 흐름과 그 이점이 글의 핵심이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 49 — 사회/심리 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 심리",
      passage:
        "When children are praised for being smart, they often start avoiding tasks that might prove them otherwise. When the same children are praised for trying hard, however, they become more willing to take on difficult problems and recover more quickly from failure. The reason, psychologists suggest, is that praise of effort points to something the child can repeat and improve, while praise of innate talent treats ability as fixed and therefore something to protect.\n\n[요약문]\nPraising children for their (A) ____________ rather than their (B) ____________ tends to encourage them to embrace challenges.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) effort       (B) innate ability",
            "(A) appearance   (B) work",
            "(A) ability       (B) effort",
            "(A) age           (B) wisdom",
            "(A) results       (B) feelings"
          ],
          answer: 0,
          explain:
            "노력에 대한 칭찬이 도전 의지를 키우고, 타고난 재능에 대한 칭찬은 회피를 낳는다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 50 — 인문 (요지·어법) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 인문",
      passage:
        "Cities ① that grow without planning often end up with neighborhoods in which schools, parks, and clinics are unevenly distributed. Children born only a few kilometers apart can find ② themselves with very different opportunities, not because of personal merit but because of where their parents could afford ③ to live. Some scholars argue that good urban planning is therefore a quiet form of justice, allocating shared resources ④ in ways that lessen the influence of accidents of birth. Others worry that planners can also reinforce inequality if they listen only to the loudest voices, ⑤ which often belonging to those already comfortable.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "도시 계획은 자원 배분을 통해 평등에 기여할 수도 있고 불평등을 강화할 수도 있다.",
            "도시는 계획 없이도 잘 발전한다.",
            "학교와 공원은 모든 동네에 같은 수가 있다.",
            "도시 계획자는 가장 큰 목소리만 들어야 한다.",
            "도시 계획은 출생의 영향을 완전히 없앨 수 있다."
          ],
          answer: 0,
          explain:
            "도시 계획의 양면성을 지적하는 글이므로 ①이 적절하다."
        },
        {
          type: "mc5",
          q: "어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "⑤의 belonging은 본문 구조상 동사가 필요하므로 ‘which often belong to ~’로 써야 한다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 51 — 사회 (목적) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Dear Parents and Guardians,\nWe are excited to announce the opening of our after-school coding club, which will meet every Wednesday from 4 to 5:30 p.m. starting next month. The club is open to students in grades 5 through 9 and will introduce basic programming concepts through small games and creative projects. No prior experience is required, and laptops will be provided during sessions. Space is limited to twenty students, so please return the attached registration form by April 30. We look forward to a year of curious questions and creative answers.\nSincerely,\nMs. Han, Computer Lab Coordinator",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "방과 후 코딩 클럽 개설을 알리고 신청을 안내하기 위해",
            "학교 컴퓨터 사양을 업그레이드하기 위해",
            "교사 채용 공고를 내기 위해",
            "학부모 회의를 연기하기 위해",
            "학생들의 결석을 통보하기 위해"
          ],
          answer: 0,
          explain:
            "코딩 클럽 개설 안내 + 신청서 회송 요청이 핵심."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 52 — 환경 (글의 순서) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 환경",
      passage:
        "Soil is sometimes treated as a passive backdrop to plant life, but it is in fact a living system.\n\n(A) A single handful of healthy soil contains billions of bacteria, fungi, and tiny invertebrates, all interacting in ways scientists are only beginning to map.\n\n(B) These organisms break down dead matter, release nutrients, and form the loose, crumbly structure that allows roots to breathe and water to soak in.\n\n(C) Lose this living layer, and the land becomes harder to farm even when fertilizers are added; restore it, and crops can flourish with surprisingly modest input.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?",
          choices: [
            "(A) - (B) - (C)",
            "(A) - (C) - (B)",
            "(B) - (A) - (C)",
            "(B) - (C) - (A)",
            "(C) - (B) - (A)"
          ],
          answer: 0,
          explain:
            "토양은 살아있는 시스템 → 구체적 구성(A) → 그들이 하는 일(B) → 잃었을 때와 회복했을 때(C)."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 추가 단독 문제 — 어휘·어법 묶음
    // ─────────────────────────────────────────────
    {
      type: "mc5",
      q: "다음 중 ‘ephemeral’과 의미가 가장 가까운 것은?",
      choices: ["lasting", "short-lived", "loud", "rare", "swift"],
      answer: 1,
      explain: "ephemeral = 단명한 → short-lived."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe data __________ collected over a decade.",
      choices: ["was", "were", "is", "had", "have"],
      answer: 1,
      explain: "data는 전통적으로 복수 취급 → were collected. (단수 취급도 허용되나 학술 글에서 were가 표준.)"
    },
    {
      type: "mc5",
      q: "다음 중 ‘pertinent’와 의미가 가장 가까운 것은?",
      choices: ["irrelevant", "relevant", "loud", "rare", "swift"],
      answer: 1,
      explain: "pertinent = 적절한, 관련 있는 → relevant."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNo amount of preparation can __________ for real experience.",
      choices: ["substitute", "afford", "predict", "deny", "occupy"],
      answer: 0,
      explain: "substitute for = ~을 대신하다."
    },
    {
      type: "mc5",
      q: "다음 중 ‘innate’와 의미가 가장 가까운 것은?",
      choices: ["learned", "inborn", "loud", "rare", "swift"],
      answer: 1,
      explain: "innate = 타고난 → inborn."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\n__________ his many talents, he remained humble.",
      choices: ["Despite", "Although", "Even", "Because", "Though"],
      answer: 0,
      explain: "뒤에 명사구(his many talents) → 전치사 Despite."
    },
    {
      type: "mc5",
      q: "다음 중 ‘scrutiny’와 의미가 가장 가까운 것은?",
      choices: ["close examination", "casual glance", "loud noise", "kind word", "swift action"],
      answer: 0,
      explain: "scrutiny = 정밀 조사."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe stood there motionless, __________ the news to sink in.",
      choices: ["wait for", "waiting for", "to wait for", "waited for", "waits for"],
      answer: 1,
      explain: "분사구문 (능동) → waiting for."
    },
    {
      type: "mc5",
      q: "다음 중 ‘paramount’와 의미가 가장 가까운 것은?",
      choices: ["minor", "supreme", "loud", "rare", "fragile"],
      answer: 1,
      explain: "paramount = 가장 중요한 → supreme."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNot until midnight __________ the storm finally subside.",
      choices: ["did", "had", "was", "is", "have"],
      answer: 0,
      explain: "Not until + 시간 + did + 주어 + 동사원형."
    },
    {
      type: "mc5",
      q: "다음 중 ‘spontaneous’와 의미가 가장 가까운 것은?",
      choices: ["planned", "unplanned", "rude", "loud", "rare"],
      answer: 1,
      explain: "spontaneous = 즉흥적인 → unplanned."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nThe scientist whose theory we discussed __________ a Nobel Prize last year.",
      choices: ["receive", "received", "have received", "receiving", "to receive"],
      answer: 1,
      explain: "주어 the scientist + 단수 과거 동사 received."
    },
    {
      type: "mc5",
      q: "다음 중 ‘provoke’와 의미가 가장 가까운 것은?",
      choices: ["calm", "incite", "predict", "ignore", "shorten"],
      answer: 1,
      explain: "provoke = 자극하다 → incite."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIf you __________ to me earlier, I could have helped you.",
      choices: ["spoke", "had spoken", "speak", "have spoken", "would speak"],
      answer: 1,
      explain: "가정법 과거완료 If + had + p.p."
    },
    {
      type: "mc5",
      q: "다음 중 ‘omit’과 의미가 가장 가까운 것은?",
      choices: ["include", "leave out", "shout", "predict", "rest"],
      answer: 1,
      explain: "omit = 빠뜨리다 → leave out."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHardly any of the apples __________ ripe yet.",
      choices: ["is", "are", "has", "was", "be"],
      answer: 1,
      explain: "Hardly any of + 복수명사(apples) + 복수동사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘inhibit’과 의미가 가장 가까운 것은?",
      choices: ["promote", "restrain", "loud", "rare", "swift"],
      answer: 1,
      explain: "inhibit = 억제하다 → restrain."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHe is the only one of the candidates who __________ the requirements.",
      choices: ["meet", "meets", "have met", "are meeting", "met have"],
      answer: 1,
      explain: "the only one of ~ who 구문에서 선행사는 the only one(단수) → meets."
    },
    {
      type: "mc5",
      q: "다음 중 ‘evoke’와 의미가 가장 가까운 것은?",
      choices: ["suppress", "bring out", "shorten", "ignore", "delay"],
      answer: 1,
      explain: "evoke = 불러일으키다 → bring out."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nMuch of what we now believe __________ once considered radical.",
      choices: ["was", "were", "are", "have been", "be"],
      answer: 0,
      explain: "Much of + 단수명사절(what절) → 단수동사 was."
    },
    {
      type: "mc5",
      q: "다음 중 ‘disparity’와 의미가 가장 가까운 것은?",
      choices: ["equality", "inequality", "speed", "honesty", "noise"],
      answer: 1,
      explain: "disparity = 격차 → inequality."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe is determined __________ the scholarship.",
      choices: ["winning", "to win", "won", "win", "to winning"],
      answer: 1,
      explain: "be determined + to부정사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘novice’와 의미가 가장 가까운 것은?",
      choices: ["expert", "beginner", "judge", "rare", "swift"],
      answer: 1,
      explain: "novice = 초보자 → beginner."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nIt is __________ that he passed the exam without studying.",
      choices: ["surprise", "surprising", "surprised", "to surprise", "surprises"],
      answer: 1,
      explain: "It is + 형용사(surprising) + that절."
    },
    {
      type: "mc5",
      q: "다음 중 ‘robust’와 의미가 가장 가까운 것은?",
      choices: ["fragile", "strong", "loud", "rare", "shy"],
      answer: 1,
      explain: "robust = 튼튼한 → strong."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nWith a final glance, she closed the door __________ never to return.",
      choices: ["as if", "even though", "as though", "in order", "so as"],
      answer: 0,
      explain: "as if + 부정사: 마치 다시는 돌아오지 않을 듯이."
    },
    {
      type: "mc5",
      q: "다음 중 ‘reciprocal’과 의미가 가장 가까운 것은?",
      choices: ["one-sided", "mutual", "loud", "shy", "rare"],
      answer: 1,
      explain: "reciprocal = 상호적인 → mutual."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nLittle did we know __________ the journey would change everything.",
      choices: ["that", "what", "which", "whose", "if"],
      answer: 0,
      explain: "Little did we know that + 절."
    },
    {
      type: "mc5",
      q: "다음 중 ‘bias’와 의미가 가장 가까운 것은?",
      choices: ["fairness", "prejudice", "speed", "honesty", "rest"],
      answer: 1,
      explain: "bias = 편향 → prejudice."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe was so absorbed in her book __________ she missed her stop.",
      choices: ["as", "that", "what", "which", "since"],
      answer: 1,
      explain: "so + 형용사 + that 구문."
    },
    {
      type: "mc5",
      q: "다음 중 ‘deteriorate’와 의미가 가장 가까운 것은?",
      choices: ["improve", "worsen", "ignore", "predict", "delay"],
      answer: 1,
      explain: "deteriorate = 악화되다 → worsen."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nHe spoke as though he __________ the answer all along.",
      choices: ["knows", "knew", "had known", "has known", "know"],
      answer: 2,
      explain: "as though + 가정법 과거완료(과거 사실의 반대) → had known."
    },
    {
      type: "mc5",
      q: "다음 중 ‘hinder’와 의미가 가장 가까운 것은?",
      choices: ["help", "obstruct", "ignore", "predict", "summarize"],
      answer: 1,
      explain: "hinder = 방해하다 → obstruct."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nNot only __________ the meal delicious, but the service was also excellent.",
      choices: ["was", "were", "did", "had", "is"],
      answer: 0,
      explain: "Not only + 도치, 단수 주어 the meal → was."
    },
    {
      type: "mc5",
      q: "다음 중 ‘scrutinize’의 반의어로 가장 적절한 것은?",
      choices: ["examine", "overlook", "praise", "doubt", "delay"],
      answer: 1,
      explain: "scrutinize(자세히 보다)의 반의어 → overlook(간과하다)."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nOnly when the sun set __________ realize how late it was.",
      choices: ["I did", "did I", "I had", "had I", "I was"],
      answer: 1,
      explain: "Only + 부사절 + 도치(did + 주어 + 동사원형)."
    },
    {
      type: "mc5",
      q: "다음 중 ‘intricate’와 의미가 가장 가까운 것은?",
      choices: ["simple", "complex", "loud", "rare", "fragile"],
      answer: 1,
      explain: "intricate = 복잡한 → complex."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nShe regrets __________ him the truth earlier.",
      choices: ["not telling", "not to tell", "to not tell", "did not tell", "not having told"],
      answer: 4,
      explain: "regret + 동명사(과거 행위 후회) → not having told 또는 not telling. 더 정확한 시제 표현은 not having told."
    },
    {
      type: "mc5",
      q: "다음 중 ‘lethargic’과 의미가 가장 가까운 것은?",
      choices: ["energetic", "sluggish", "loud", "rare", "swift"],
      answer: 1,
      explain: "lethargic = 무기력한 → sluggish."
    },
    {
      type: "mc5",
      q: "빈칸에 가장 적절한 것은?\nWhat he said proved __________ true.",
      choices: ["being", "to be", "be", "is", "has been"],
      answer: 1,
      explain: "prove + to be + 형용사."
    },
    {
      type: "mc5",
      q: "다음 중 ‘proximity’와 의미가 가장 가까운 것은?",
      choices: ["distance", "nearness", "honesty", "speed", "noise"],
      answer: 1,
      explain: "proximity = 가까움 → nearness."
    },

    // ─────────────────────────────────────────────
    // 지문 53 — 일상 (요지) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Most homes accumulate things faster than they lose them. A new gadget arrives but the old one stays in a drawer. A pretty notebook is bought before the previous one is filled. Over years, this gentle imbalance turns rooms into archives of half-used possessions, each carrying a small weight of guilt. The lightest cure is not a dramatic purge but a quiet rule: for each new item that comes in, one similar item leaves the home, given away, sold, or finally thrown out. The house, freed from constant accumulation, begins to feel a little more like a place where one lives, and a little less like a warehouse.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "물건의 누적을 막기 위한 단순한 규칙이 집을 더 살기 좋게 만든다.",
            "새 물건을 사는 것은 항상 잘못이다.",
            "큰 청소만이 집을 정돈할 수 있는 방법이다.",
            "집은 본질적으로 창고의 기능을 한다.",
            "옛 물건을 모두 보관하는 것이 추억을 지키는 길이다."
          ],
          answer: 0,
          explain:
            "‘새 것 하나가 들어오면 비슷한 것 하나가 나간다’는 단순 규칙이 글의 핵심이다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 54 — 사회/경제 (어법) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 경제",
      passage:
        "When prices rise quickly, households ① that have little savings often face the hardest choices. Families ② already careful with money may suddenly find that the same shopping basket ③ costs noticeably more than the month before. Policymakers can respond with targeted assistance, ④ allow the most vulnerable to absorb the shock without falling into longer-term debt. Such measures are sometimes criticized as expensive, but the cost of letting widespread hardship deepen ⑤ is usually higher in the end.",
      items: [
        {
          type: "mc5",
          q: "어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "④의 allow는 분사구문 형태가 와야 하므로 allowing이 옳다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 55 — 인문/언어 (장문 2문항: 제목·일치)
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 장문 (인문·언어)",
      passage:
        "When a small language begins to fade, what disappears is not only a list of words. Each language carries habits of attention, ways of slicing time, distinctions that other languages may never have noticed. A language with a single word for a particular kind of cloud has, in some sense, taught its speakers to look up. Lose the word, and the looking can grow vague. Linguists who work with endangered languages often describe their job as a kind of rescue: not just of grammar, but of a whole angle on the world.\nThis is why translation between very different languages is sometimes more like building a bridge than swapping coins. A concept that takes one short word in one language may require a long phrase in another, and even the long phrase may miss the smell or feel of the original. Speakers who grow up bilingual, particularly in two unrelated languages, often report a quiet sense of widening: the world, seen from two angles at once, becomes a slightly larger place.\nNone of this means that small languages must be preserved by force or that one language is superior to another. It does mean that when a community decides on its own to keep its language alive — through schools, songs, and everyday use — it is doing far more than guarding a museum piece.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Big Languages Should Replace Small Ones",
            "Languages as Ways of Seeing the World",
            "How to Translate Word by Word",
            "Bilingual Children and Math Skills",
            "Endangered Animals and Endangered Words"
          ],
          answer: 1,
          explain:
            "언어가 단어 목록이 아닌 ‘세계를 보는 방식’이라는 점이 글 전반의 주제이다."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "언어가 사라질 때 단어 외의 ‘세계를 보는 각도’도 사라질 수 있다.",
            "전혀 다른 두 언어를 사용하는 이중언어 사용자는 더 넓은 시야를 보고한다.",
            "필자는 한 언어가 다른 언어보다 본질적으로 우월하다고 본다.",
            "공동체가 스스로 언어를 유지하는 것은 박물관 전시 이상의 일이다.",
            "서로 매우 다른 언어 사이의 번역은 코인 교환보다 다리 짓기에 가깝다."
          ],
          answer: 2,
          explain:
            "본문은 ‘one language is superior to another’가 아니라고 명시하므로 ③은 본문과 어긋난다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 56 — 사회 (요약문) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "When two people argue, the urge to win is often stronger than the urge to understand. Yet researchers find that conversations go far better when at least one person briefly restates the other's view in their own words before responding. The simple act of accurate paraphrase signals that the speaker has been heard, which lowers defenses and makes the listener more open to differing points. Even disagreements, when conducted this way, tend to end with both sides feeling respected, even if neither has changed their mind.\n\n[요약문]\nIn arguments, briefly (A) ____________ the other person's view often (B) ____________ defensiveness and improves the conversation.",
      items: [
        {
          type: "mc5",
          q: "(A), (B)에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "(A) restating  (B) reduces",
            "(A) ignoring   (B) increases",
            "(A) attacking  (B) ends",
            "(A) mocking    (B) reduces",
            "(A) writing    (B) hides"
          ],
          answer: 0,
          explain:
            "상대 의견을 ‘다시 말해주는’ 것이 ‘방어심을 줄인다’는 본문 흐름과 일치."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 57 — 일상 (목적) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 일상",
      passage:
        "Hi Jordan,\nI hope you are doing well. I am writing to let you know that the camera you lent me last winter is finally ready to be returned. It worked beautifully on my trip and survived the rainy week far better than I expected. If you have time this Saturday, I could drop by your office around lunchtime, and perhaps we could grab a sandwich at the corner deli. Let me know what works best for you. Thank you again for trusting me with such a wonderful piece of equipment.\nBest,\nNara",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "빌린 카메라 반납 일정과 만남을 제안하기 위해",
            "새로운 카메라 구입을 추천하기 위해",
            "여행 사진을 함께 인화하기 위해",
            "회사의 이전 소식을 알리기 위해",
            "비 오는 날 일정을 취소하기 위해"
          ],
          answer: 0,
          explain:
            "‘카메라 반납 + 토요일 만남 제안’이 본문의 핵심."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 58 — 과학 (지칭) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 과학",
      passage:
        "When the young biologist showed her mentor a strange specimen, ① he frowned thoughtfully and turned it over in his hand. He had seen something similar in a forgotten notebook decades earlier. Together ② they spent the afternoon comparing illustrations and slowly building a hypothesis. By evening, ③ he was convinced that the species had simply been overlooked. ④ He encouraged her to publish the finding under her own name. Years later, when she gave her acceptance speech for an award, ⑤ she would credit that single afternoon as the moment her career began.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분이 가리키는 대상이 다른 하나는?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "①·③·④는 mentor를 가리키지만 ⑤ she는 the young biologist를 가리킨다. ② they는 두 사람을 함께 가리키므로 ‘다른 하나’를 묻는 문제에서 답은 ⑤가 된다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 59 — 사회 (무관한 문장) 1문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 사회",
      passage:
        "Volunteer firefighters in small towns often serve as a quiet backbone of public safety.\n① They train regularly, respond to calls at all hours, and accept little or no pay for their work.\n② Many of them also know the streets, families, and old houses of the area better than any outside professional could.\n③ This local knowledge can shave critical minutes off response times during emergencies.\n④ Modern fire trucks are usually painted bright red for visibility on the road.\n⑤ Towns that lose their volunteer corps often struggle to replace it with paid services that match the same level of personal commitment.",
      items: [
        {
          type: "mc5",
          q: "윗글에서 전체 흐름과 관계 없는 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain:
            "④는 소방차 색깔에 대한 사실로, 자원 소방대의 사회적 역할이라는 흐름과 무관하다."
        }
      ]
    },

    // ─────────────────────────────────────────────
    // 지문 60 — 사회/경제 (제목·빈칸) 2문항
    // ─────────────────────────────────────────────
    {
      source: "창작 지문 · 경제",
      passage:
        "Why do small bakeries continue to open even in cities where giant grocery chains sell bread for a fraction of the price? The economic logic seems unfavorable, yet the queues outside such bakeries are often long. The answer lies less in the bread itself than in everything that surrounds it: the smell of the morning ovens, the familiar voice of the owner, the slightly higher quality that regulars come to expect. Customers are not only buying calories; they are buying a small ritual that makes a neighborhood feel like a neighborhood. In this sense, what the bakery sells is partly economic and partly ____________.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Bread Is the Cheapest Food",
            "Beyond the Loaf: What Small Bakeries Really Sell",
            "How Chains Always Win",
            "Saving Money on Breakfast",
            "The History of Wheat"
          ],
          answer: 1,
          explain:
            "빵 너머에 있는 ‘공동체적 의식’이 핵심. ②가 적절."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "industrial",
            "social",
            "scientific",
            "artificial",
            "mechanical"
          ],
          answer: 1,
          explain:
            "‘동네를 동네답게 하는 의식’과 호응하는 것은 ‘사회적(social)’이다."
        }
      ]
    },

    // ═════════════════════════════════════════════════
    // ───── 신규 추가 (+200 문항) ─────
    // ═════════════════════════════════════════════════

    // 지문 61 — 행동경제학: 넛지 (제목·빈칸·함축) 3문항
    {
      source: "창작 지문 · 행동경제학",
      passage:
        "When a school cafeteria places fruit at eye level and hides sugary desserts behind the counter, sales of the healthier option often rise by double digits. No rule has been added; nothing has been banned. The diner's freedom of choice remains intact. Yet the architecture of the choice itself has been reshaped. Economists call such interventions nudges. They work because humans rarely decide like the calm calculator of textbook theory; we are busy, tired, and guided by whatever option happens to be closest at hand. A good nudge does not fight this tendency but rides along with it, steering default behavior toward outcomes people themselves would endorse on reflection.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Banning Junk Food in Schools",
            "Designing Choices Without Taking Them Away",
            "Why Cafeterias Lose Money",
            "The Mathematics of Rational Consumers",
            "Freedom of Choice Is an Illusion"
          ],
          answer: 1,
          explain:
            "선택의 자유는 유지한 채 선택 설계만 바꾼다는 넛지의 핵심을 담은 ②가 제목."
        },
        {
          type: "mc5",
          q: "밑줄 친 rides along with it이 의미하는 바로 가장 적절한 것은?",
          choices: [
            "사람들의 게으른 성향에 맞서 싸운다",
            "사람들이 지닌 편향을 오히려 활용한다",
            "선택지를 물리적으로 줄인다",
            "처벌 규정을 추가한다",
            "소비자 교육을 강화한다"
          ],
          answer: 1,
          explain:
            "‘가까운 선택지를 따르는 경향을 거스르지 않고 함께 탄다’는 뜻이므로 ②."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "인간은 언제나 합리적으로 계산한다.",
            "규제가 강해야만 행동이 바뀐다.",
            "기본 선택을 바꾸면 자유를 해치지 않고도 결과를 개선할 수 있다.",
            "학교 급식에서 단 음식은 완전히 금지되어야 한다.",
            "선택 설계는 언제나 기업의 이익을 위한 것이다."
          ],
          answer: 2,
          explain:
            "넛지는 자유를 그대로 두고 기본값만 재배치하여 더 나은 결과를 유도한다. ③이 요지."
        }
      ]
    },

    // 지문 62 — 행동경제학: 손실 회피 (주제·빈칸) 2문항
    {
      source: "창작 지문 · 행동경제학",
      passage:
        "Imagine being offered a coin flip: heads you win fifty dollars, tails you lose fifty. Most people politely decline, even though the expected value is zero. In fact, many would only accept the bet if the winning side paid roughly twice the loss. This asymmetry, known as loss aversion, is one of the most reliable findings in behavioral science. The pain of giving something up weighs on the mind more heavily than the pleasure of gaining the same amount. Marketers understand this instinctively: a free trial that will be ____________ feels far more valuable than the identical product advertised as something to be gained.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "동전 던지기에서 확률을 계산하는 방법",
            "손실이 이득보다 더 크게 느껴지는 심리적 비대칭",
            "자유 시장의 효율성과 한계",
            "광고 산업의 윤리적 문제",
            "기대값 계산의 수학적 기초"
          ],
          answer: 1,
          explain:
            "손실이 동일 크기의 이득보다 더 크게 느껴진다는 손실 회피가 주제."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "cheaper than expected",
            "taken away if not kept",
            "recommended by friends",
            "delivered with free gifts",
            "offered with lifetime support"
          ],
          answer: 1,
          explain:
            "‘손실로 느끼게 만드는 표현’이 들어가야 손실 회피 효과가 성립하므로 ②."
        }
      ]
    },

    // 지문 63 — 행동경제학: 매몰비용 (요지·어휘) 2문항
    {
      source: "창작 지문 · 행동경제학",
      passage:
        "A family sits through a dull three-hour film simply because they have paid for the tickets. A company pours additional money into a failing project because so much has already been spent. In both cases, people are haunted by the sunk cost fallacy: the belief that past expenditures somehow justify continued commitment. Rationally, only future costs and benefits should matter; what is gone is gone. Yet the mind treats sunk resources as a debt the present must honor, as though walking away would betray the effort already made. Learning to ignore what cannot be recovered is a surprisingly difficult form of self-discipline.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "과거 지출을 기준으로 결정을 내려야 공정하다.",
            "회수할 수 없는 비용에 집착해 비합리적 결정을 내리는 경향이 있다.",
            "영화표를 낭비하지 않으려면 끝까지 봐야 한다.",
            "기업은 실패 프로젝트를 반드시 지속해야 한다.",
            "경제 이론은 현실 행동을 완벽히 설명한다."
          ],
          answer: 1,
          explain:
            "매몰비용 오류의 정의와 폐해를 설명하는 글이므로 ②."
        },
        {
          type: "mc5",
          q: "밑줄 친 honor가 글에서 의미하는 바로 가장 적절한 것은?",
          choices: [
            "경의를 표하다",
            "계약을 지키듯 의무처럼 감당하다",
            "상을 수여하다",
            "이자를 갚다",
            "약속을 새로 맺다"
          ],
          answer: 1,
          explain:
            "과거 비용을 ‘갚아야 할 빚처럼’ 여긴다는 맥락이므로 ②."
        }
      ]
    },

    // 지문 64 — 기후정책: 재생에너지 경제 (제목·빈칸·일치) 3문항
    {
      source: "창작 지문 · 환경경제",
      passage:
        "Only a decade ago, solar panels were still treated as a luxury that wealthy households could install on their rooftops for ideological reasons. The price of a solar module has since fallen by more than ninety percent, reshaping the math of electricity generation. In many regions, building a new solar farm is now cheaper than continuing to run an existing coal plant. Critics who once dismissed renewable energy as too expensive now argue that it is too unpredictable, since wind and sun vary by the hour. Yet grid operators are learning to stitch intermittent sources together with batteries and flexible demand, so that the variability itself becomes manageable. What once looked like a green ideal has quietly become an ordinary economic calculation.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Solar Panels Remain a Luxury",
            "Renewables: From Ideal to Ordinary Economics",
            "The Environmental Costs of Coal",
            "How Batteries Destroyed the Grid",
            "The Political Fight Over Climate"
          ],
          answer: 1,
          explain:
            "재생에너지가 이념적 선택이 아닌 경제적 선택으로 바뀌었다는 흐름이므로 ②."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "an emotional appeal",
            "an ordinary economic calculation",
            "a failed experiment",
            "a political slogan",
            "a cultural symbol"
          ],
          answer: 1,
          explain:
            "전체 흐름은 ‘이상→평범한 경제 계산’이므로 ②."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "태양광 모듈 가격은 지난 10년 사이 50% 하락했다.",
            "많은 지역에서 신규 태양광이 기존 석탄 발전보다 싸다.",
            "가변성 문제는 해결 불가능한 것으로 간주된다.",
            "재생에너지는 여전히 부유층만의 선택이다.",
            "배터리는 전력망을 파괴하고 있다."
          ],
          answer: 1,
          explain:
            "본문은 ‘신규 태양광이 기존 석탄 운영보다 저렴할 수 있다’고 명시. ②만 일치."
        }
      ]
    },

    // 지문 65 — 기후정책: 탄소가격제 (요지·어법) 2문항
    {
      source: "창작 지문 · 기후정책",
      passage:
        "A ton of carbon dioxide released into the atmosphere imposes costs on everyone: rising seas, fiercer storms, longer droughts. Those costs are real but diffuse, while the benefit of burning cheap fuel accrues to a single buyer. Carbon pricing attempts to close this gap by putting a visible price tag on emissions, so that polluters face the same calculation the rest of society already does. Done well, it allows markets to decide which reductions are cheapest without the government picking winners. Critics worry about the burden on low-income households, and this concern ① is not unfounded. Still, revenues from a carbon price can be returned as dividends, turning a regressive tool into something ② closer to progressive redistribution.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "탄소 가격제는 반드시 정부가 승자를 지정해야 한다.",
            "탄소 가격제는 외부비용을 내부화해 시장이 감축을 결정하게 한다.",
            "저소득층의 부담 때문에 탄소 가격제는 도입될 수 없다.",
            "화석연료 가격 하락이 기후 문제를 해결한다.",
            "기후 피해는 개인에게 집중된다."
          ],
          answer: 1,
          explain:
            "외부비용을 가시화해 시장이 비용 최소 감축 경로를 찾게 하는 것이 글의 핵심."
        },
        {
          type: "mc5",
          q: "밑줄 친 ①, ② 중 어법상 틀린 표현이 있는가?",
          choices: [
            "①만 틀리다",
            "②만 틀리다",
            "둘 다 틀리다",
            "둘 다 올바르다",
            "판단할 수 없다"
          ],
          answer: 3,
          explain:
            "‘is not unfounded’, ‘closer to progressive redistribution’ 모두 어법상 자연스럽다."
        }
      ]
    },

    // 지문 66 — 신경과학: 기억의 재구성 (주제·함축) 2문항
    {
      source: "창작 지문 · 신경과학",
      passage:
        "Memory feels like a recording we replay on demand, but the brain is not a tape deck. Each time we remember an event, the relevant neural pattern is pulled out, altered by whatever mood and context we happen to be in, and then stored again. Psychologists call this reconsolidation. It explains why eyewitnesses can sincerely insist on details that never happened; their memory is genuine, yet it has been rewritten by the questions asked afterward. For the brain, accuracy is less important than usefulness. What we remember is less a photograph than a living draft, revised in every reading.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "뇌는 완벽한 녹음 장치이다.",
            "기억은 인출할 때마다 재구성되어 저장된다.",
            "목격자 증언은 언제나 정확하다.",
            "감정은 기억에 영향을 주지 않는다.",
            "기억력 훈련이 가장 중요하다."
          ],
          answer: 1,
          explain:
            "재응고화(reconsolidation) 설명을 통해 기억이 고정된 기록이 아닌 재작성되는 초고임을 드러낸다."
        },
        {
          type: "mc5",
          q: "밑줄 친 a living draft가 의미하는 바로 가장 적절한 것은?",
          choices: [
            "시간이 지나면 사라지는 문서",
            "인출될 때마다 수정되는 가변적 기록",
            "최신 디지털 장치",
            "정확성이 완벽한 사진",
            "법적 효력이 있는 증거"
          ],
          answer: 1,
          explain:
            "글 전체가 ‘불러올 때마다 고쳐 쓰이는 기록’을 말하므로 ②."
        }
      ]
    },

    // 지문 67 — 신경과학: 신경가소성 (제목·빈칸) 2문항
    {
      source: "창작 지문 · 신경과학",
      passage:
        "For most of the twentieth century, the adult brain was thought to be essentially fixed. Scientists believed that after childhood the wiring was set, and any subsequent damage was permanent. A growing body of evidence has undone this picture. Stroke patients who once would have been written off can, with patient training, coax neighboring regions of cortex into taking over the duties of lost tissue. Musicians who practice a new instrument in middle age measurably reshape the maps inside their motor cortex. The brain, it turns out, is less a finished building than ____________, renovating itself in response to the demands we place on it.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why the Adult Brain Cannot Change",
            "The Brain as a Construction Site",
            "Childhood Is the Only Window for Learning",
            "Stroke Damage Is Always Permanent",
            "Musicians Have Smaller Brains"
          ],
          answer: 1,
          explain:
            "성인 뇌도 계속 재배선된다는 신경가소성을 설명. 건설 중인 현장이라는 비유가 들어맞는 ②."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "a permanently sealed structure",
            "a construction site in constant use",
            "a museum of fossilized patterns",
            "a mechanical clock",
            "a locked archive"
          ],
          answer: 1,
          explain:
            "‘요구에 따라 스스로 리모델링한다’와 호응하는 이미지는 ‘항상 공사 중인 현장’."
        }
      ]
    },

    // 지문 68 — 디지털 윤리: 감시 자본주의 (요지·함축) 2문항
    {
      source: "창작 지문 · 디지털 윤리",
      passage:
        "Every tap, scroll, and hesitation is now logged somewhere. The data are not stolen; we hand them over willingly in exchange for services that feel free. Yet the bargain is not as simple as it looks. The same behavioral traces that personalize our feeds are used to forecast what we will buy, believe, and perhaps even vote for. Some scholars call this arrangement surveillance capitalism, a system in which human experience becomes a raw material to be refined and sold. The worry is not that any single app knows us too well, but that the combined picture, assembled across services, begins to shape the very choices it claims to serve.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "무료 서비스는 윤리적으로 아무 문제 없다.",
            "개인 데이터가 통합되어 사용자의 선택 자체를 형성할 수 있다.",
            "개인정보는 모두 해킹으로 유출된다.",
            "기업은 데이터를 수집하지 않는다.",
            "맞춤형 광고는 언제나 소비자에게 이익이다."
          ],
          answer: 1,
          explain:
            "통합 프로파일이 선택 자체를 조형한다는 우려가 글의 핵심."
        },
        {
          type: "mc5",
          q: "밑줄 친 raw material이 의미하는 바로 가장 적절한 것은?",
          choices: [
            "광산에서 캐낸 광물",
            "정제·가공의 대상이 되는 인간의 경험 데이터",
            "인터넷의 물리적 케이블",
            "공장 기계",
            "프로그래밍 코드"
          ],
          answer: 1,
          explain:
            "‘인간 경험이 정제되어 팔리는 원재료’라는 비유이므로 ②."
        }
      ]
    },

    // 지문 69 — 디지털 윤리: 알고리즘 편향 (주제·빈칸) 2문항
    {
      source: "창작 지문 · 디지털 윤리",
      passage:
        "An algorithm trained on hospital records to predict which patients need extra care will reliably identify those who cost the most money. But cost is not the same as illness. Because some groups have historically had less access to expensive treatment, their spending looks lower even when their medical needs are greater. The algorithm, faithfully learning from the past, recommends less help for the very patients who need it most. The problem is not that the software is malicious but that ____________: when we train a system on a biased record, it learns the bias with unusual loyalty.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "의료 데이터는 완벽하다.",
            "알고리즘은 훈련 데이터의 편향을 충실히 재생산한다.",
            "비용은 언제나 필요의 정확한 지표이다.",
            "인공지능은 감정이 있다.",
            "병원은 알고리즘을 사용해서는 안 된다."
          ],
          answer: 1,
          explain:
            "편향된 과거 기록이 편향된 예측으로 이어진다는 알고리즘 편향이 주제."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "it learns only from the future",
            "the past it inherits is not neutral",
            "algorithms always favor the rich directly",
            "data collection is forbidden",
            "hospitals never store records"
          ],
          answer: 1,
          explain:
            "‘상속받은 과거가 중립적이지 않다’가 편향 학습의 이유. 따라서 ②."
        }
      ]
    },

    // 지문 70 — 스포츠심리: 몰입(flow) (제목·어휘) 2문항
    {
      source: "창작 지문 · 스포츠심리",
      passage:
        "Climbers describe moments on the wall when every handhold seems to appear just as the previous one is released. Musicians speak of passages where the fingers know the way before the conscious mind arrives. Psychologists call this mental state flow. It tends to emerge when a task is difficult enough to demand full attention yet familiar enough that the performer need not stop to plan each step. Under these conditions the usual running commentary of self-evaluation fades; time is experienced differently, and effort feels oddly effortless. Training for flow is therefore less about adding willpower than about carefully matching challenge to skill.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Willpower Is the Secret to Success",
            "Flow: When Difficulty and Skill Align",
            "The Dangers of Extreme Sports",
            "Why Experts Make More Mistakes",
            "Slowing Down to Think Harder"
          ],
          answer: 1,
          explain:
            "몰입은 난이도와 실력이 맞아떨어질 때 생긴다는 요지 → ②."
        },
        {
          type: "mc5",
          q: "밑줄 친 running commentary가 글에서 의미하는 바로 가장 적절한 것은?",
          choices: [
            "스포츠 중계 방송",
            "머릿속에서 끊임없이 일어나는 자기 평가적 말들",
            "코치의 지시",
            "관중의 환호",
            "규칙 설명"
          ],
          answer: 1,
          explain:
            "자기 자신에 대한 끊임없는 내적 논평이라는 뜻. ②."
        }
      ]
    },

    // 지문 71 — 과학철학: 반증 가능성 (주제·일치) 2문항
    {
      source: "창작 지문 · 과학철학",
      passage:
        "A theory that can explain every conceivable outcome is, paradoxically, not scientific. If no possible observation could ever count against it, then the theory is not really making any claims about the world. Karl Popper pressed this point with his principle of falsifiability. Good scientific theories, he argued, stick their necks out: they forbid certain things from happening. When we perform an experiment, what we most want to find is not one more confirmation but a result that would have refuted the theory if it were wrong. A theory that survives such risky tests earns our tentative trust. One that merely tolerates every observation deserves suspicion, however elegant its language.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "과학 이론은 모든 결과를 설명할 수 있어야 한다.",
            "과학 이론은 반증 가능해야 과학적이다.",
            "실험은 확증만을 목적으로 한다.",
            "우아한 언어가 과학성을 보장한다.",
            "예측은 불필요한 사치이다."
          ],
          answer: 1,
          explain:
            "포퍼의 반증 가능성 원칙이 글의 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "포퍼는 모든 이론이 사실 확인으로 증명된다고 본다.",
            "반증되지 않고 살아남은 이론은 잠정적으로 신뢰받는다.",
            "좋은 이론은 아무것도 금지하지 않는다.",
            "실험은 이론을 장식하는 수단일 뿐이다.",
            "우아한 문장은 과학성의 절대 기준이다."
          ],
          answer: 1,
          explain:
            "‘위험한 검증을 통과한 이론이 잠정적 신뢰를 얻는다’는 본문과 일치. ②."
        }
      ]
    },

    // 지문 72 — 과학철학: 패러다임 전환 (빈칸·요지) 2문항
    {
      source: "창작 지문 · 과학철학",
      passage:
        "Most of the time science looks like patient housekeeping. Researchers sort data, polish equations, and extend accepted models into new corners. Thomas Kuhn called this phase normal science. Occasionally, however, anomalies accumulate that the ruling framework cannot absorb. A crisis follows, in which loyalty to the old picture weakens and competing accounts are taken seriously. When a new framework succeeds, the whole landscape of questions shifts; instruments are rebuilt, textbooks are rewritten, and the old puzzles may simply vanish. This rupture is ____________, and Kuhn's fame rests on his insistence that such leaps, rather than steady accumulation, define the history of ideas.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "merely cosmetic",
            "a slow summation of facts",
            "what he named a paradigm shift",
            "always proven wrong",
            "impossible in science"
          ],
          answer: 2,
          explain:
            "쿤이 명명한 ‘패러다임 전환’이 들어가야 문맥에 맞음."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "과학은 점진적 축적만으로 발전한다.",
            "과학사는 정상 과학과 패러다임 전환이 교차하며 이루어진다.",
            "이상 현상은 무시되어야 한다.",
            "교과서는 거의 수정되지 않는다.",
            "도구는 이론과 무관하다."
          ],
          answer: 1,
          explain:
            "정상 과학 → 위기 → 패러다임 전환의 교차 구조가 요지."
        }
      ]
    },

    // 지문 73 — 도시설계: 보행성 (요지·함축) 2문항
    {
      source: "창작 지문 · 도시설계",
      passage:
        "A neighborhood designed around the car spreads itself thin: wide roads, vast parking, distant shops. Walking between errands becomes unappealing, sometimes even dangerous. A walkable district, by contrast, compresses daily life into a smaller radius. The bakery, the school, and the clinic share a single street, and the journey between them is part of the pleasure of living there. Residents of walkable neighborhoods move more without ever exercising, meet more neighbors without ever scheduling it, and spend less on transportation without feeling deprived. The geometry of the streets quietly does the work that willpower rarely can.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "자동차 중심 도시가 건강에 좋다.",
            "보행 친화 도시가 일상적 활동·교류·경제성을 개선한다.",
            "의지력이 건강의 유일한 열쇠다.",
            "넓은 도로가 도시의 상징이다.",
            "보행은 위험하므로 줄여야 한다."
          ],
          answer: 1,
          explain:
            "거리의 기하학이 의지력보다 더 많은 일을 한다는 보행성 예찬."
        },
        {
          type: "mc5",
          q: "밑줄 친 the geometry of the streets가 의미하는 바로 가장 적절한 것은?",
          choices: [
            "수학 교과서의 도형",
            "거리 구조가 행동에 미치는 조용한 영향",
            "도시 미관 심사 기준",
            "GPS 신호의 좌표",
            "건축가 개인의 취향"
          ],
          answer: 1,
          explain:
            "‘거리의 배치 자체가 행동을 유도한다’는 의미이므로 ②."
        }
      ]
    },

    // 지문 74 — 도시설계: 제3의 장소 (주제·빈칸) 2문항
    {
      source: "창작 지문 · 도시사회학",
      passage:
        "Beyond home and work, people often need a third setting where they can be seen but not scheduled. The sociologist Ray Oldenburg called these third places. A good third place is easy to enter and easy to leave, neither luxurious nor shabby, populated by familiar but not intimate faces. Old cafes, public libraries, corner barbershops, and neighborhood plazas all belong to this category. When such places disappear, cities lose more than amenities; they lose the ____________ that allows loose social ties to form and civic trust to grow.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "가정과 직장 사이의 ‘제3의 장소’가 도시 공동체에 갖는 의미",
            "고급 레스토랑의 경제적 효과",
            "스케줄 관리의 중요성",
            "도서관의 책 분류 체계",
            "카페 창업 매뉴얼"
          ],
          answer: 0,
          explain:
            "제3의 장소가 약한 유대와 시민적 신뢰를 키운다는 내용이 주제."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "expensive infrastructure",
            "informal social stage",
            "strict legal system",
            "private property",
            "digital platform"
          ],
          answer: 1,
          explain:
            "‘느슨한 유대가 형성되는 비공식 사교 무대’가 들어가야 함."
        }
      ]
    },

    // 지문 75 — 식품과학: 발효 (제목·일치) 2문항
    {
      source: "창작 지문 · 식품과학",
      passage:
        "Long before refrigeration, people across the world learned to keep food edible by inviting certain microbes to colonize it first. In a jar of cabbage, lactic acid bacteria consume sugars and release acid, driving the pH low enough that dangerous organisms cannot survive. The cabbage becomes sauerkraut or kimchi, and what would have spoiled has instead become tastier and more nutritious. Modern science has rediscovered what traditional kitchens always knew: fermentation is not decay held back but decay cleverly directed. The same microbes that can ruin a meal can, under the right conditions, preserve and transform it.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Refrigeration Ruined Food",
            "Fermentation: Controlled Decay as Preservation",
            "The Dangers of Bacteria in the Kitchen",
            "Modern Science Rejects Traditional Cooking",
            "How Cabbage Became a Vegetable"
          ],
          answer: 1,
          explain:
            "발효가 ‘방향이 잡힌 부패’라는 관점을 담은 ②가 제목."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "발효는 부패를 완전히 차단하는 과정이다.",
            "젖산균은 당을 소비하여 산을 만들고 pH를 낮춘다.",
            "김치는 위생상 위험한 식품으로 간주된다.",
            "냉장이 없던 시대에는 저장법이 존재하지 않았다.",
            "전통 요리와 현대 과학은 서로 반대된다."
          ],
          answer: 1,
          explain:
            "본문의 메커니즘 설명과 일치하는 것은 ②."
        }
      ]
    },

    // 지문 76 — 진화생물학: 이타성과 친족선택 (요지·빈칸) 2문항
    {
      source: "창작 지문 · 진화생물학",
      passage:
        "A ground squirrel that lets out an alarm call when a hawk appears draws attention to itself and risks being eaten. Why would natural selection preserve such apparently self-sacrificing behavior? The biologist W. D. Hamilton offered a surprisingly clean answer. Because relatives share many of the same genes, helping kin is, in evolutionary terms, helping copies of oneself. A call that saves several close relatives can more than offset the cost to the caller's own survival. Altruism toward strangers remains a puzzle, but altruism toward kin becomes ____________ once we remember that evolution cares about genes, not individuals.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "자연 선택은 언제나 개체 이기심만을 보존한다.",
            "친족에 대한 이타성은 유전자 공유로 진화적으로 설명된다.",
            "이타성은 인간 문화의 산물일 뿐이다.",
            "해밀턴은 이타성을 설명하지 못했다.",
            "경고음은 생존율을 반드시 낮춘다."
          ],
          answer: 1,
          explain:
            "친족 선택(kin selection) 설명이 요지."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "morally troubling",
            "evolutionarily intelligible",
            "statistically impossible",
            "ethically required",
            "biologically random"
          ],
          answer: 1,
          explain:
            "‘유전자 관점에서 이해 가능해진다’라는 결론이 들어가야 함."
        }
      ]
    },

    // 지문 77 — 수학사: 0과 무한 (주제·함축) 2문항
    {
      source: "창작 지문 · 수학사",
      passage:
        "For centuries European mathematicians resisted the idea that nothingness deserved a symbol. Greek geometry worked fine with lengths and areas; a number for ‘no quantity' seemed a philosophical embarrassment. The digit zero, developed in India and transmitted through the Arab world, changed everything. Once you can write absence, place value becomes possible, and arithmetic that once required elaborate tables grows astonishingly compact. A similar discomfort once attached to infinity, which mathematicians preferred to treat as a direction rather than a number. Modern set theory finally gave infinity a rigorous home. In both cases, a concept that had seemed offensive to common sense turned out to be indispensable machinery.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "수학은 직관에 의존해야 발전한다.",
            "0과 무한처럼 상식에 어긋나던 개념들이 수학의 필수 도구가 된 과정",
            "그리스 기하학이 모든 수학의 기초다.",
            "유럽 수학자들은 아라비아 숫자를 거부하지 않았다.",
            "집합론은 무한을 부정한다."
          ],
          answer: 1,
          explain:
            "상식에 반하던 0과 무한이 불가결한 도구가 되었다는 수학사가 주제."
        },
        {
          type: "mc5",
          q: "밑줄 친 indispensable machinery가 글에서 의미하는 바로 가장 적절한 것은?",
          choices: [
            "공장의 기계 설비",
            "수학적 작업에 없어서는 안 되는 장치",
            "종교적 상징",
            "물리학 실험 장비",
            "철학의 은유"
          ],
          answer: 1,
          explain:
            "수학을 돌아가게 하는 필수 장치를 뜻함."
        }
      ]
    },

    // 지문 78 — 음악인지: 리듬 지각 (제목·빈칸) 2문항
    {
      source: "창작 지문 · 음악인지",
      passage:
        "When we tap our feet to music, we are not simply copying what we hear. The brain actively predicts the next beat, preparing the motor system a fraction of a second before it arrives. This is why a drummer who plays exactly on the metronome can sound stiff; subtle deviations confirm, rather than break, the underlying pulse the listener is already imagining. Rhythm, in other words, lives not only in the sound waves but in ____________. Music that feels groovy exploits this, keeping the predicted pulse steady while coloring the surface with small delays and pushes.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Metronomes Are the Best Musicians",
            "Rhythm Lives in the Listener's Prediction",
            "Drummers Cause Hearing Damage",
            "Pop Music Rejects Timing",
            "How Tapping Ruins Concerts"
          ],
          answer: 1,
          explain:
            "청자의 예측에 리듬이 살아 있다는 핵심이 제목에 반영."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "the stiffness of the metronome",
            "the expectations of the listener's brain",
            "the volume of the drums",
            "the silence between notes only",
            "the wavelength of sound"
          ],
          answer: 1,
          explain:
            "리듬이 청자의 뇌 예측 속에 산다는 내용이므로 ②."
        }
      ]
    },

    // 지문 79 — 고생물학: 공룡 연구 (일치·어휘) 2문항
    {
      source: "창작 지문 · 고생물학",
      passage:
        "The dinosaurs of early textbooks were slow, swamp-dwelling reptiles, lizards inflated to absurd size. The dinosaurs of modern museums look very different: upright, often feathered, socially complex, and in many cases warm-blooded. What changed was not the fossils but our tools. Microscopic study of bone structure revealed growth rings closer to birds than to crocodiles. Spectacular Chinese finds preserved feathers in soft tissue. Computer modeling allowed paleontologists to test whether a given skeleton could actually stand, walk, or strike as older reconstructions imagined. The dinosaurs themselves did not evolve; our inferences did.",
      items: [
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "화석 자체가 바뀌어 공룡상이 달라졌다.",
            "뼈 성장선 분석은 공룡이 새에 가까운 생리를 가졌을 가능성을 시사한다.",
            "깃털 공룡은 중국에서 발견된 적이 없다.",
            "컴퓨터 모델링은 고생물학과 무관하다.",
            "공룡은 여전히 느린 파충류로 분류된다."
          ],
          answer: 1,
          explain:
            "성장선이 악어보다 새에 가깝다는 서술이 본문과 일치."
        },
        {
          type: "mc5",
          q: "밑줄 친 our inferences did가 뜻하는 바로 가장 적절한 것은?",
          choices: [
            "화석이 진화했다",
            "공룡의 유전자가 바뀌었다",
            "우리의 추론과 해석이 달라졌다",
            "박물관이 이동했다",
            "시대 구분이 없어졌다"
          ],
          answer: 2,
          explain:
            "바뀐 것은 공룡이 아니라 ‘우리의 추론’이라는 뜻."
        }
      ]
    },

    // 지문 80 — 인류학: 문화상대주의 비판 (주제·함축) 2문항
    {
      source: "창작 지문 · 인류학",
      passage:
        "Cultural relativism began as a corrective. For a long time, Western scholars judged unfamiliar societies by the yardstick of their own values and found, unsurprisingly, that those societies came up short. Anthropologists pushed back by insisting that practices be understood first in their own context. This was a genuine advance. Yet in its strongest form, relativism can shade into a refusal to evaluate anything at all. If every culture's norms are valid only from inside, then so are those that harm women, children, or dissenters. Recent debates try to hold both lessons at once: suspicion of imposed judgment, without giving up the possibility of informed critique.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "모든 문화는 완전히 동일하다.",
            "문화상대주의의 의의와 그 한계에 대한 비판적 검토",
            "서구 중심주의는 언제나 정당하다.",
            "인류학은 더 이상 문화 차이를 인정하지 않는다.",
            "윤리적 판단은 불가능하다."
          ],
          answer: 1,
          explain:
            "상대주의가 정정의 역할을 했지만 강한 형태에서는 평가 자체를 포기하게 된다는 비판이 주제."
        },
        {
          type: "mc5",
          q: "밑줄 친 informed critique가 뜻하는 바로 가장 적절한 것은?",
          choices: [
            "무조건적 비난",
            "충분한 이해를 바탕으로 한 비판",
            "감정적 혐오",
            "법적 처벌",
            "종교적 단죄"
          ],
          answer: 1,
          explain:
            "맥락 이해를 바탕으로 하는 비판이라는 뜻."
        }
      ]
    },

    // 지문 81 — 인지언어학: 은유 이론 (제목·빈칸) 2문항
    {
      source: "창작 지문 · 인지언어학",
      passage:
        "When we say that an argument has been demolished or that a theory stands on shaky ground, we are not ornamenting plain speech. Cognitive linguists argue that metaphor is how abstract thought is built in the first place. Time, for example, is typically imagined as motion along a line: deadlines approach, the past lies behind us, a bright future stretches ahead. Even mathematical reasoning borrows spatial intuitions. Metaphor, on this view, is not decoration but ____________, the scaffolding that lets the mind handle concepts too abstract to grasp directly.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Metaphor as the Architecture of Thought",
            "Why Literal Language Is Always Better",
            "The Decline of Poetry",
            "Time Travel in Modern Physics",
            "Mathematics Without Intuition"
          ],
          answer: 0,
          explain:
            "은유가 추상적 사고의 구조를 만든다는 관점 → ①."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "a useless ornament",
            "cognitive infrastructure",
            "pure fiction",
            "grammatical error",
            "ancient superstition"
          ],
          answer: 1,
          explain:
            "‘개념을 다루는 발판’과 호응하는 말은 ‘인지적 기반시설’."
        }
      ]
    },

    // 지문 82 — 공중보건: 백신의 역사 (요지·일치) 2문항
    {
      source: "창작 지문 · 공중보건",
      passage:
        "In the eighteenth century, milkmaids who had contracted a mild disease from cows were mysteriously spared when smallpox swept through a village. Edward Jenner, a country doctor, took the observation seriously and inoculated a boy with material from a cowpox blister. The child later proved resistant to smallpox itself. The principle behind this experiment, training the immune system with a tamed version of a threat, has since become the foundation of modern vaccination. Smallpox has been eradicated, and diseases that once killed children routinely are now rare in countries with strong immunization programs. None of this was inevitable; each step required careful science and public trust built over generations.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "백신 개발은 우연의 산물일 뿐이다.",
            "관찰·실험과 사회적 신뢰의 축적이 근대 백신 체계를 만들었다.",
            "천연두는 여전히 가장 치명적인 질병이다.",
            "예방 접종은 시골 의사들에게만 의미가 있다.",
            "공중보건은 과학과 무관하다."
          ],
          answer: 1,
          explain:
            "과학과 공적 신뢰의 축적이 백신 성공의 조건이라는 것이 요지."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "제너는 젖소에서 천연두를 직접 채취했다.",
            "백신의 원리는 길들여진 위협으로 면역계를 훈련하는 것이다.",
            "천연두는 아직 박멸되지 않았다.",
            "예방접종은 성인에게만 필요하다.",
            "공공 신뢰는 백신과 무관하다."
          ],
          answer: 1,
          explain:
            "본문의 핵심 원리 설명과 일치하는 것은 ②."
        }
      ]
    },

    // 지문 83 — 공중보건: 역학(epidemiology) (주제·빈칸) 2문항
    {
      source: "창작 지문 · 공중보건",
      passage:
        "During a cholera outbreak in 1854, the physician John Snow did something unusual. Rather than ask patients about diet or moral habits, he mapped the deaths on the streets of a London neighborhood. A single water pump sat at the center of the cluster. When the handle of that pump was removed, new cases fell sharply. Snow had no microscope strong enough to see the organism, but he had shown that a disease could be traced by the pattern of its victims. This approach, which has been refined into the discipline of epidemiology, rests on a simple but powerful idea: we can learn what makes people sick by watching ____________.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "존 스노의 감염 지도 작성과 역학의 탄생",
            "빅토리아 시대 도덕 개혁 운동",
            "현미경 기술의 역사",
            "런던 도시 계획의 기원",
            "물 펌프 제작 매뉴얼"
          ],
          answer: 0,
          explain:
            "사망 지도와 펌프 손잡이 제거 이야기는 역학의 시작을 설명하는 대표 사례."
        },
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "how governments legislate",
            "where the sick are and are not",
            "which medicines cost the most",
            "who writes the most papers",
            "how weather forecasts change"
          ],
          answer: 1,
          explain:
            "‘아픈 사람과 그렇지 않은 사람의 분포’가 역학의 출발점이다."
        }
      ]
    },

    // 지문 84 — 글의 순서 (도시설계)
    {
      source: "창작 지문 · 도시설계 (순서)",
      passage:
        "Designing a bike lane requires more than paint.\n\n(A) Once those volumes are known, engineers can decide whether a painted line is enough or whether a physical barrier is needed to protect riders from turning cars.\n(B) The first question planners must answer is how many riders will use the lane at peak hours, since an overbuilt lane wastes road space while an underbuilt one invites conflict.\n(C) Finally, signal timing is adjusted so that cyclists and cars move through intersections in separate phases, a small change that prevents a large share of collisions.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 순서로 가장 적절한 것은?",
          choices: [
            "(A)-(B)-(C)",
            "(A)-(C)-(B)",
            "(B)-(A)-(C)",
            "(B)-(C)-(A)",
            "(C)-(B)-(A)"
          ],
          answer: 2,
          explain:
            "첫 단계(이용량 조사, B) → 보호시설 여부 결정(A) → 신호체계 조정(C) 순서."
        }
      ]
    },

    // 지문 85 — 글의 순서 (신경과학)
    {
      source: "창작 지문 · 신경과학 (순서)",
      passage:
        "Sleep looks passive from the outside, but the brain is doing heavy lifting.\n\n(A) During the slow waves of deep sleep, the brain replays the day's events at high speed, strengthening the connections that mattered most.\n(B) Then, in REM sleep, loose networks light up and novel combinations are tested, a state many researchers link to creative recombination.\n(C) By morning, yesterday's experiences have been filed, pruned, and occasionally reassembled into insights that simply were not available the night before.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 순서로 가장 적절한 것은?",
          choices: [
            "(A)-(B)-(C)",
            "(A)-(C)-(B)",
            "(B)-(A)-(C)",
            "(B)-(C)-(A)",
            "(C)-(B)-(A)"
          ],
          answer: 0,
          explain:
            "깊은 수면 재생(A) → REM 창의적 재조합(B) → 아침의 통찰(C) 순."
        }
      ]
    },

    // 지문 86 — 문장 위치 (진화생물학)
    {
      source: "창작 지문 · 진화 (문장 위치)",
      passage:
        "Darwin was puzzled by the peacock's tail. ( ① ) As a handicap to flight and camouflage, it seemed to contradict his theory. ( ② ) Why would such a costly ornament survive generations of predation? ( ③ ) The answer he eventually reached was that mates, not predators, were the judges. ( ④ ) Peahens consistently preferred the most elaborate tails, rewarding their bearers with more offspring, and so the ornament grew. ( ⑤ )\n\n※ 주어진 문장: Sexual selection, as he called it, was a distinct engine of evolution alongside ordinary survival.",
      items: [
        {
          type: "mc5",
          q: "위 글의 흐름으로 보아 주어진 문장이 들어가기에 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "‘성 선택’을 명명하는 결론 문장은 암컷 선호 메커니즘 설명(④) 뒤인 ⑤에 위치해야 글을 마무리한다."
        }
      ]
    },

    // 지문 87 — 문장 위치 (행동경제)
    {
      source: "창작 지문 · 행동경제 (문장 위치)",
      passage:
        "People often judge probability by how easily an example comes to mind. ( ① ) Vivid stories of plane crashes make flight feel more dangerous than statistics suggest. ( ② ) Drivers, whose daily trips pass uneventfully, rarely imagine themselves in the accidents that fill the news. ( ③ ) The resulting risk estimates are less a reflection of the world than of the media we consume. ( ④ ) Correcting the bias requires not ignoring emotion but asking, deliberately, what the numbers actually show. ( ⑤ )\n\n※ 주어진 문장: Psychologists call this shortcut the availability heuristic.",
      items: [
        {
          type: "mc5",
          q: "위 글의 흐름으로 보아 주어진 문장이 들어가기에 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 0,
          explain:
            "‘가용성 휴리스틱’이라 명명하는 문장은 현상을 처음 소개한 직후인 ①에 들어가야 자연스럽다."
        }
      ]
    },

    // 지문 88 — 무관한 문장 (디지털 윤리)
    {
      source: "창작 지문 · 디지털 윤리 (무관 문장)",
      passage:
        "Privacy is often framed as a personal preference, but its social function is larger. ① Without areas of life that remain unobserved, people lose room to experiment with opinions before committing to them. ② Democracies in particular depend on citizens who can form views outside the gaze of employers or the state. ③ A recent survey found that smartphones have become the most common type of personal device. ④ When surveillance becomes routine, self-censorship quietly follows, and the diversity of thought a society can sustain begins to narrow. ⑤ Protecting privacy is therefore not a matter of hiding; it is a matter of keeping space for the thinking that democracy requires.",
      items: [
        {
          type: "mc5",
          q: "다음 중 글의 흐름에 무관한 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "스마트폰 보급 통계(③)는 프라이버시의 민주적 기능 논의와 직접 관련이 없다."
        }
      ]
    },

    // 지문 89 — 요약문 완성 (식품과학)
    {
      source: "창작 지문 · 식품과학 (요약)",
      passage:
        "A well-made sourdough bread depends less on the baker's strength than on the microscopic community living in the dough. Wild yeasts and lactic acid bacteria, drawn from flour and air, take weeks to establish themselves. Once stable, they produce slow rises, complex aromas, and acids that extend shelf life without preservatives. Bakers who try to rush the process with commercial yeast can imitate the shape of sourdough but rarely its depth. Patience, in this case, is not a virtue added to the recipe; it is the recipe.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nThe quality of sourdough depends on a microbial (A)________ that cannot be (B)________ by commercial shortcuts.",
          choices: [
            "(A) community — (B) replaced",
            "(A) enemy — (B) welcomed",
            "(A) community — (B) forbidden",
            "(A) product — (B) sold",
            "(A) machine — (B) broken"
          ],
          answer: 0,
          explain:
            "미생물 공동체를 상업적 효모로 대체할 수 없다는 요지이므로 (A) community, (B) replaced."
        }
      ]
    },

    // 지문 90 — 요약문 완성 (과학철학)
    {
      source: "창작 지문 · 과학철학 (요약)",
      passage:
        "Science sometimes advances not by adding new facts but by abandoning old assumptions. When Galileo insisted that heavy and light balls fall at the same rate, what he removed was not ignorance but a piece of common sense so obvious that no one had thought to doubt it. The new picture of motion became possible only when that comfortable assumption lost its grip.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nScientific progress can begin with the (A)________ of familiar assumptions rather than the (B)________ of new data.",
          choices: [
            "(A) removal — (B) accumulation",
            "(A) removal — (B) loss",
            "(A) protection — (B) accumulation",
            "(A) invention — (B) removal",
            "(A) protection — (B) memory"
          ],
          answer: 0,
          explain:
            "익숙한 가정을 ‘제거’하는 데서 출발하며, 새 자료의 ‘축적’보다 앞선다는 요지."
        }
      ]
    },

    // 지문 91 — 심경/분위기 (일상)
    {
      source: "창작 지문 · 일상 (심경)",
      passage:
        "Min-jun reread the message on his phone for the third time. The internship he had prepared for all summer had just been canceled, a single line apologizing for the inconvenience. He set the phone face down on the desk and stared at the wall. His chest felt unusually still, as though something had been switched off rather than broken. Then, without deciding to, he opened his laptop and began to draft a new plan, not yet hopeful, not yet sure of anything, but moving.",
      items: [
        {
          type: "mc5",
          q: "윗글에 나타난 Min-jun의 심경 변화로 가장 적절한 것은?",
          choices: [
            "excited → embarrassed",
            "grateful → irritated",
            "numb → quietly resolved",
            "jealous → confident",
            "amused → terrified"
          ],
          answer: 2,
          explain:
            "‘스위치가 꺼진 듯한 정적’ 뒤에 ‘그럼에도 움직이기 시작함’이 이어지므로 ③."
        }
      ]
    },

    // 지문 92 — 심경/분위기 (일상)
    {
      source: "창작 지문 · 일상 (분위기)",
      passage:
        "The morning market had not yet filled with people. Fishmongers were just unfolding their awnings, and the smell of hot broth drifted out of a corner shop. A tired cat stretched in a patch of sun. Somewhere a child laughed, then was scolded without real anger. Nothing special was happening, and that was precisely what made the street feel, for a moment, like the center of everything.",
      items: [
        {
          type: "mc5",
          q: "윗글의 분위기로 가장 적절한 것은?",
          choices: [
            "tense and suspicious",
            "calm and quietly warm",
            "chaotic and violent",
            "gloomy and threatening",
            "festive and loud"
          ],
          answer: 1,
          explain:
            "아침 시장의 소소한 장면들이 조용하고 따뜻한 정서를 만든다."
        }
      ]
    },

    // 지문 93 — 장문 독해 (신경가소성 확장) 3문항
    {
      source: "창작 지문 · 장문 (신경과학)",
      passage:
        "The idea that the adult brain is plastic has quietly transformed several fields at once. Stroke rehabilitation, once a patient wait for spontaneous recovery, has become a matter of active retraining; therapists ask intact regions of cortex to take on new duties while the injured tissue is bypassed. Musicians, athletes, and even taxi drivers show measurable differences in the regions most used by their work, suggesting that sustained practice reshapes structure as well as function. Yet plasticity has limits that are easy to forget. A young child who learns two languages at once hears their sounds differently from an adult who studies them later, and no amount of drilling entirely erases that gap. The mind that rebuilds itself is still the mind it has been. Optimism about neuroplasticity, then, should be tempered by patience: the brain can change, but it changes along the grain of what it already is. Practical programs that respect this, matching difficulty to stage and giving sleep its proper role, tend to outperform programs that promise radical transformation overnight.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Overnight Brain Transformation",
            "Plastic but Patient: The Limits of a Changing Brain",
            "Why Adults Cannot Learn",
            "The End of Neuroscience",
            "Sleep Is a Waste of Time"
          ],
          answer: 1,
          explain:
            "가소성은 있으나 ‘자기 결을 따라서만’ 변한다는 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "뇌는 변하지 않는다.",
            "뇌는 변하지만 자신이 쌓아온 결을 따라서만 변한다.",
            "뇌 훈련은 결과와 무관하다.",
            "어떤 재활도 실제로 효과가 없다.",
            "수면은 가소성과 관련이 없다."
          ],
          answer: 1,
          explain:
            "낙관을 인내로 가다듬어야 한다는 글의 논지."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "재활은 손상되지 않은 영역에 새 역할을 맡기는 접근을 포함한다.",
            "이중 언어를 어릴 때 배우는 것과 성인이 배우는 것은 차이가 있다.",
            "지속적 연습은 뇌 구조에 영향을 줄 수 있다.",
            "수면은 재활 프로그램과 관련이 없다.",
            "가소성에 대한 낙관은 인내로 균형 잡혀야 한다."
          ],
          answer: 3,
          explain:
            "본문은 수면에 ‘적절한 역할’을 부여하는 프로그램이 더 낫다고 말함 → ④는 반대."
        }
      ]
    },

    // 지문 94 — 장문 독해 (기후정책 확장) 3문항
    {
      source: "창작 지문 · 장문 (기후정책)",
      passage:
        "Climate policy tends to be framed as a choice between costly action and comfortable delay. The framing is misleading. Delay is itself a decision, and in many sectors it is now the more expensive one. Capital invested today in a coal plant is expected to earn returns for decades; as carbon rules tighten, those returns disappear, leaving stranded assets and angry investors. By contrast, an equivalent sum placed in wind, solar, storage, or transmission increasingly yields stable cash flow and growing demand. The risk, in other words, has switched sides. The political difficulty is that winners and losers are not the same people. A coal town whose main employer closes feels the loss immediately; the households whose electricity bill falls a few dollars a month notice little. Serious climate policy is therefore inseparable from a serious transition policy, one that invests in the communities asked to absorb the costs of change. Treating the two as separate problems has been a recipe for backlash.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Delay Is the Cheapest Option",
            "Climate Action Needs a Transition Plan for Its Losers",
            "The End of Renewable Energy",
            "Coal's Unstoppable Comeback",
            "How to Avoid Any Change at All"
          ],
          answer: 1,
          explain:
            "행동은 이미 더 싼 쪽이 되었고, 승자·패자가 다르므로 전환 정책이 동반되어야 한다는 주장이 제목."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "기후 대응은 지연이 저비용이다.",
            "기후 정책은 지역 공동체의 전환 지원과 함께 설계되어야 한다.",
            "패자를 돌보는 것은 비효율적이다.",
            "화석연료 투자는 여전히 안전하다.",
            "재생에너지는 수익을 내지 못한다."
          ],
          answer: 1,
          explain:
            "기후 정책과 전환 정책은 분리할 수 없다는 핵심."
        },
        {
          type: "mc5",
          q: "밑줄 친 stranded assets가 글에서 의미하는 바로 가장 적절한 것은?",
          choices: [
            "미래 수익이 기대되는 자산",
            "규제 변화로 쓸모가 사라진 자본 설비",
            "해외로 옮겨진 자산",
            "보험에 가입된 자산",
            "개인 저축"
          ],
          answer: 1,
          explain:
            "탄소 규제 강화로 가치가 사라지는 자산을 의미."
        }
      ]
    },

    // 지문 95 — 장문 독해 (디지털 윤리 확장) 3문항
    {
      source: "창작 지문 · 장문 (디지털 윤리)",
      passage:
        "A recommendation algorithm does not know what is true. It learns what tends to hold attention and serves more of the same. Early on, that looks like helpful personalization: the user watches videos about cooking, and more cooking videos arrive. Over time, however, the system discovers that strong emotion, especially outrage, keeps eyes on the screen longer than calm explanations. Neutral material, however accurate, quietly loses visibility. Users rarely notice the drift; their feed feels sharper, more urgent, maybe even more honest. Researchers who study such platforms find that the drift is systematic, not accidental, though it is almost never the result of a single designer's decision. It is the emergent outcome of many small optimizations, each one sensible on its own. Fixing the problem therefore cannot be a matter of catching one bad actor. It requires changing the objectives that the system is asked to optimize, and being honest about what a healthy information environment should look like.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "The Joys of Personalized Feeds",
            "How Small Optimizations Bend an Information System",
            "Algorithms Always Tell the Truth",
            "Outrage Makes You Smarter",
            "Why Platforms Hire Philosophers"
          ],
          answer: 1,
          explain:
            "작은 최적화들이 쌓여 시스템을 휘어지게 한다는 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "플랫폼 문제는 한 명의 악의적 설계자 탓이다.",
            "추천 시스템의 편향은 목표 설정 자체를 다시 설계해야 개선된다.",
            "개인화는 언제나 유익하다.",
            "감정은 정보 환경과 무관하다.",
            "중립적 설명은 언제나 더 많이 노출된다."
          ],
          answer: 1,
          explain:
            "해결은 단일 행위자 처벌이 아니라 목표 함수 재설계에 있다는 논지."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "알고리즘은 진실을 판별한다.",
            "중립적 자료는 정확하더라도 노출이 줄어드는 경향이 있다.",
            "사용자는 편향 이동을 즉각 감지한다.",
            "편향은 우연적이다.",
            "건강한 정보 환경은 논의할 필요가 없다."
          ],
          answer: 1,
          explain:
            "본문과 일치하는 것은 ②."
        }
      ]
    },

    // 지문 96 — 어법 (신경과학)
    {
      source: "창작 지문 · 어법",
      passage:
        "The adult brain, once ① believed to be fixed, is now understood to remain adaptable throughout life. Neurons that are repeatedly activated together ② strengthen their connections, while those rarely used are gradually pruned. This process, which ③ called neuroplasticity, underlies everything from language learning to motor recovery after injury. It does not mean, however, that change is unlimited; the brain reshapes itself ④ within constraints set by development and age. Still, programs that combine deliberate practice with adequate rest ⑤ tend to outperform programs that push without recovery.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "③은 관계대명사 which 뒤의 수동태이므로 ‘which is called’가 되어야 한다."
        }
      ]
    },

    // 지문 97 — 어법 (행동경제)
    {
      source: "창작 지문 · 어법",
      passage:
        "Many policies assume that giving people more information ① will lead to better decisions. Research on choice architecture suggests otherwise. When options are numerous and time is short, individuals ② often default to whatever is placed first. A menu that lists healthy dishes at the top sells more of them, even though the list ③ contains the same items as a menu in the opposite order. What matters is not only what choices exist but ④ how they are arranged. Policymakers who ignore this effect risk designing systems that look fair on paper but ⑤ works poorly in practice.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "주어 systems(복수)와 호응해야 하므로 ‘work’가 맞다."
        }
      ]
    },

    // 지문 98 — 어휘 선택 (기후)
    {
      source: "창작 지문 · 어휘",
      passage:
        "As electric vehicles become more common, the pressure on mineral supply chains ① intensifies. Lithium, cobalt, and nickel are extracted from a small number of countries, and their prices can ② stabilize wildly with shifting demand. Automakers are therefore investing in recycling systems that recover materials from old batteries, a process sometimes called urban mining. If widely adopted, such systems could ③ reduce the need for new extraction, lower costs, and ease the geopolitical ④ anxiety surrounding battery supply. The technology is not yet fully ⑤ mature, but the direction is clear.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 1,
          explain:
            "가격이 ‘크게 변동한다’는 뜻이 되어야 하므로 ② stabilize → fluctuate 등이 맞다."
        }
      ]
    },

    // 지문 99 — 어휘 선택 (음악인지)
    {
      source: "창작 지문 · 어휘",
      passage:
        "Listening to unfamiliar music can feel ① uncomfortable because the brain keeps predicting what should come next and being proven ② wrong. With repeated exposure, however, the same listener begins to anticipate the style's grammar, and the surprises turn into pleasant ③ confirmations. The experience of ‘getting' a new genre is largely the experience of one's prediction system being ④ retrained. This is why critics who dismiss a style on a single hearing are often ⑤ forgiving: they have not given their own brain the time it needs.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain:
            "‘관대한(forgiving)’이 아니라 ‘성급한(premature/hasty)’ 등의 부정적 평가어가 맞다."
        }
      ]
    },

    // 지문 100 — 빈칸 추론 (공중보건)
    {
      source: "창작 지문 · 빈칸",
      passage:
        "Public health campaigns that tell people to ‘just wash your hands' often produce only modest changes. Real improvements tend to arrive when the environment itself makes the healthy option the easy one: a visible soap dispenser at a classroom entrance, a wash station placed where everyone walks by. In this sense, health is less a matter of individual willpower than of ____________.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "medical expertise",
            "environmental design",
            "private insurance",
            "genetic inheritance",
            "advertising budgets"
          ],
          answer: 1,
          explain:
            "‘환경 자체가 건강한 선택을 쉽게 만든다’는 내용이므로 ②."
        }
      ]
    },

    // 지문 101 — 빈칸 추론 (고생물학)
    {
      source: "창작 지문 · 빈칸",
      passage:
        "When paleontologists reconstruct a dinosaur, they are working backward from a sparse set of bones to a living animal. Much of what looks like confidence in museum displays actually depends on comparison with modern relatives, computer modeling, and educated guesswork. The fossils alone are necessary but not ____________; only a combination of evidence produces a picture worth trusting.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "scientific",
            "sufficient",
            "visible",
            "ancient",
            "regulated"
          ],
          answer: 1,
          explain:
            "‘필요하지만 충분하지 않다’가 들어가야 논리적이다."
        }
      ]
    },

    // 지문 102 — 빈칸 추론 (인류학)
    {
      source: "창작 지문 · 빈칸",
      passage:
        "A society's values are often clearest not in the statements it repeats but in the behaviors it ____________. If certain jokes consistently cause offense, if certain questions cannot be asked in public, if certain people are routinely interrupted, the pattern reveals a belief system that may never be written down.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "advertises",
            "quietly polices",
            "completely ignores",
            "randomly rewards",
            "loudly celebrates"
          ],
          answer: 1,
          explain:
            "명시되지 않는 규범은 ‘조용히 단속되는 행동’에서 드러난다."
        }
      ]
    },

    // 지문 103 — 빈칸 추론 (인지언어학)
    {
      source: "창작 지문 · 빈칸",
      passage:
        "When we describe time with spatial words, we do more than borrow convenient images; we commit to a way of thinking. If the future lies ahead and the past lies behind, then progress becomes a kind of walking, and delay feels like being stuck. Change the metaphor, and ____________.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "the clocks will stop",
            "reasoning about time shifts with it",
            "language disappears",
            "history ends",
            "mathematics collapses"
          ],
          answer: 1,
          explain:
            "은유가 바뀌면 시간에 대한 사유도 함께 바뀐다는 논점."
        }
      ]
    },

    // 지문 104 — 빈칸 추론 (스포츠심리)
    {
      source: "창작 지문 · 빈칸",
      passage:
        "Athletes often describe slumps as ‘thinking too much.' Under pressure, movements that normally flow become awkward because the mind reaches in to monitor each step. The cure is rarely more analysis; it is usually ____________, the deliberate return of attention to simple external cues rather than internal commentary.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "stricter self-criticism",
            "a simpler focus outside the self",
            "a louder crowd",
            "more caffeine",
            "less practice"
          ],
          answer: 1,
          explain:
            "내부 논평 대신 외부 단서에 주의를 돌리는 것이 회복법."
        }
      ]
    },

    // 지문 105 — 요지 (수학사)
    {
      source: "창작 지문 · 수학사",
      passage:
        "Adding a symbol for zero looks like a small change, but it quietly reorganized mathematics. Positional notation became possible, long multiplication stopped requiring an abacus, and algorithms we still use in elementary school grew out of the new compactness. Ideas that seem obvious once adopted often required centuries of resistance before they arrived.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "0의 도입 같은 ‘작은 변화’가 실은 수학 체계를 재편성했다.",
            "0은 여전히 수로 인정되지 않는다.",
            "주판은 현대 수학의 기초이다.",
            "자릿값은 불필요하다.",
            "알고리즘은 최근에야 발명되었다."
          ],
          answer: 0,
          explain:
            "작아 보이지만 체계 전체를 바꾼 변화라는 요지."
        }
      ]
    },

    // 지문 106 — 요지 (도시설계)
    {
      source: "창작 지문 · 도시설계",
      passage:
        "Cities that invest in small parks, wide sidewalks, and frequent benches discover that their residents walk more without being told to, meet neighbors without scheduling it, and complain less about noise. These returns rarely show up in short-term budgets, but they accumulate in the long run as lower health costs and stronger civic trust.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "짧은 예산 주기에서는 공공 디자인 투자가 언제나 손해다.",
            "걷기 좋은 공공 디자인은 장기적으로 건강·시민 신뢰의 이득을 누적한다.",
            "작은 공원은 범죄의 원인이다.",
            "벤치는 도시 미관을 해친다.",
            "이웃 간 교류는 도시에서 불가능하다."
          ],
          answer: 1,
          explain:
            "장기적 편익 누적이 요지."
        }
      ]
    },

    // 지문 107 — 요지 (진화생물학)
    {
      source: "창작 지문 · 진화",
      passage:
        "Group selection was long treated as a naive mistake, a lingering echo of older, moralizing biology. More recent work has softened the verdict. Under certain conditions, especially when groups can be distinguished cleanly and when their members interact repeatedly, traits that benefit the group at a small cost to the individual can indeed spread. The debate is less about whether the effect exists than about how often it dominates.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "집단 선택은 완전히 폐기된 개념이다.",
            "집단 선택은 일정 조건에서 작동할 수 있으며, 논쟁은 그 ‘빈도’에 있다.",
            "도덕 진화론은 생물학과 무관하다.",
            "집단은 유전자와 관련이 없다.",
            "개체 선택은 거짓이다."
          ],
          answer: 1,
          explain:
            "‘작동 여부’가 아니라 ‘얼마나 자주 지배적인가’로 논쟁이 옮겨갔다는 핵심."
        }
      ]
    },

    // 지문 108 — 요지 (공중보건)
    {
      source: "창작 지문 · 공중보건",
      passage:
        "Vaccination programs depend on two things most people never think about: a steady supply chain that keeps doses cold, and a social infrastructure of trust that makes them worth taking. Either can fail quietly. Reviving a collapsed vaccination rate is far harder than maintaining a high one, because the trust lost in a single bad rollout takes years to rebuild.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "백신은 기술만 완비되면 자동으로 성공한다.",
            "백신 성공에는 공급망과 ‘신뢰의 인프라’ 유지가 필수적이다.",
            "한번 무너진 접종률은 쉽게 회복된다.",
            "사회적 신뢰는 백신과 무관하다.",
            "콜드체인은 중요하지 않다."
          ],
          answer: 1,
          explain:
            "신뢰와 공급망 모두 조용히 무너질 수 있으며, 회복이 훨씬 어렵다는 요지."
        }
      ]
    },

    // 지문 109 — 주제 (식품과학)
    {
      source: "창작 지문 · 식품과학",
      passage:
        "Traditional Korean soybean pastes depend on a carefully managed community of molds and bacteria that break complex proteins into amino acids while producing acids that discourage harmful microbes. Factories that skip these steps can approximate the taste but rarely the aroma that long aging produces. The lesson is not nostalgia; it is a practical reminder that some processes cannot be shortened without loss.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "공장 생산이 발효 식품의 질을 완전히 대체할 수 있다.",
            "전통 발효는 축약할 수 없는 시간·미생물 공동체의 산물이다.",
            "된장은 사실 발효 식품이 아니다.",
            "냉장 기술이 발효를 대체했다.",
            "향은 발효와 관련이 없다."
          ],
          answer: 1,
          explain:
            "축약할 수 없는 과정이라는 실용적 결론이 주제."
        }
      ]
    },

    // 지문 110 — 주제 (스포츠심리)
    {
      source: "창작 지문 · 스포츠심리",
      passage:
        "In long endurance events, pacing matters as much as fitness. Athletes who start too fast exhaust fuel stores that cannot be replenished at racing speed; those who start too cautiously leave time on the course that can never be recovered. The winners are usually not the strongest on paper but those who read the gap between effort and feedback most accurately.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "장거리 경기에서 체력 자체가 모든 것을 결정한다.",
            "장거리 경기는 페이스 조절과 자기 감각의 정확성이 승부를 좌우한다.",
            "빠른 출발만이 유일한 전략이다.",
            "페이스는 엘리트 선수에게만 중요하다.",
            "피드백은 훈련과 무관하다."
          ],
          answer: 1,
          explain:
            "노력과 피드백 간격을 정확히 읽는 자가 이긴다는 주제."
        }
      ]
    },

    // 지문 111 — 목적 (공지/편지)
    {
      source: "창작 지문 · 목적",
      passage:
        "Dear Residents,\n\nWe are writing to inform you that the pedestrian crossing at the west gate will be repainted and equipped with a raised platform starting next Monday. During the two-week construction period, please use the temporary crossing marked in yellow near the north gate. We apologize for any inconvenience and appreciate your patience as we make the area safer for children and older residents.\n\nSincerely,\nNeighborhood Council",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "새 상점 개업을 홍보하려고",
            "보행자 횡단보도 공사와 임시 통행로를 안내하려고",
            "주민 회비 납부를 촉구하려고",
            "주차장 폐쇄를 항의하려고",
            "정전 사고 복구를 보고하려고"
          ],
          answer: 1,
          explain:
            "공사 안내와 임시 횡단보도 사용 요청이 편지의 목적."
        }
      ]
    },

    // 지문 112 — 목적 (공지)
    {
      source: "창작 지문 · 목적",
      passage:
        "The public library will launch a weekend science reading circle for middle school students starting in May. Participants will meet every Saturday at 10 a.m. to discuss short articles on topics ranging from climate to neuroscience. No prior knowledge is required, only curiosity. Registration is free but limited to twenty students; please sign up at the front desk by April 30.",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "과학 경시대회 시상식을 안내하려고",
            "도서관의 주말 과학 독서 모임 참가자를 모집하려고",
            "사서 자원봉사자를 모집하려고",
            "새 과학 도서 기증을 요청하려고",
            "도서관 휴관을 공지하려고"
          ],
          answer: 1,
          explain:
            "참가 대상·일정·등록 방법이 명시된 모집 공지."
        }
      ]
    },

    // 지문 113 — 지칭 추론 (일상)
    {
      source: "창작 지문 · 지칭 추론",
      passage:
        "Ji-woo watched his grandfather slowly fold the old paper map before handing it over. “When I was your age,” the older man said, smiling, “this was the only way to find a road.” Ji-woo studied ① him for a moment, then looked at the phone in his own hand. ② He knew that the device would never show him everything ③ his grandfather had already learned from those folded lines. Still, ④ he thanked ⑤ him quietly and tucked the map carefully into his bag.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 ①~⑤ 중 가리키는 대상이 다른 하나는?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 1,
          explain:
            "①, ③, ⑤는 할아버지, ②와 ④는 지우. 다른 하나인 ②가 답."
        }
      ]
    },

    // 지문 114 — 지칭 추론 (일상)
    {
      source: "창작 지문 · 지칭 추론",
      passage:
        "The new teacher handed Su-bin a folder and asked ① her to photocopy it. Su-bin was annoyed at first; she had not signed up to be an assistant. But on the way to the copier ② she glanced inside and noticed handwritten notes on every page. The teacher had prepared individual comments for each student. Su-bin's opinion of ③ her shifted. By the time ④ she returned the copies, ⑤ she was already thinking about which comment she most wanted to read.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 ①~⑤ 중 가리키는 대상이 다른 하나는?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "①②④⑤는 모두 수빈, ③만 교사. 따라서 ③."
        }
      ]
    },

    // 지문 115 — 무관한 문장 (진화생물학)
    {
      source: "창작 지문 · 무관 문장",
      passage:
        "Cooperative hunting in wolves is often described as strategic. ① Pack members distribute themselves around prey, closing off escape routes before any single wolf moves in. ② Young wolves appear to learn these positions by watching adults repeatedly. ③ Wolves have been successfully kept as pets in several European countries recently. ④ The success of a hunt depends more on timing and position than on raw strength. ⑤ Packs that coordinate well bring down prey far larger than any individual wolf could manage alone.",
      items: [
        {
          type: "mc5",
          q: "다음 중 글의 흐름과 무관한 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "애완견화 관련 진술(③)은 협동 사냥 설명과 무관."
        }
      ]
    },

    // 지문 116 — 함축 의미 (디지털 윤리)
    {
      source: "창작 지문 · 함축",
      passage:
        "When every interaction is quietly logged, forgetting becomes a right that must be defended. Without some form of digital forgetting, a single mistake at seventeen can follow a person into every job interview at forty. A society that cannot forget cannot forgive, and a society that cannot forgive cannot leave room for ____________.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: [
            "data mining",
            "personal growth",
            "faster servers",
            "stronger passwords",
            "longer memories"
          ],
          answer: 1,
          explain:
            "용서·망각이 남겨야 하는 공간은 ‘개인의 성장’이다."
        }
      ]
    },

    // 지문 117 — 주제 (행동경제)
    {
      source: "창작 지문 · 행동경제",
      passage:
        "Studies of pension enrollment consistently find that whether a plan is opt-in or opt-out shapes participation more than financial literacy ever does. Most workers accept whatever default the employer sets, not because they have weighed the options, but because changing the default requires a moment of attention they never have to spare. Thoughtful defaults are therefore not a trick; they are a recognition of how limited attention actually is.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "연금 교육이 참여율을 거의 전적으로 결정한다.",
            "기본값 설정이 제한된 주의력 속에서 실제 참여를 좌우한다.",
            "기본값을 자주 바꾸면 참여가 늘어난다.",
            "회사는 기본값을 설정해서는 안 된다.",
            "금융 문해력은 행동과 무관하다."
          ],
          answer: 1,
          explain:
            "기본값과 주의력 한계의 관계가 주제."
        }
      ]
    },

    // 지문 118 — 주제 (인지언어학)
    {
      source: "창작 지문 · 인지언어학",
      passage:
        "Business talk is full of war metaphors: markets are battlefields, competitors attack, products defend their position. Changing the image to ecology, where firms inhabit shared environments and adaptations spread through pressure, leads to different questions, such as what sustains the system as a whole. The metaphors we bring to planning quietly set the options we are able to see.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "기업 언어의 전쟁 은유는 가장 정확한 묘사다.",
            "기업 활동을 바라보는 은유가 전략적 상상력의 범위를 규정한다.",
            "생태 은유는 비즈니스에 부적합하다.",
            "은유는 광고에만 쓰인다.",
            "은유는 언어의 장식일 뿐이다."
          ],
          answer: 1,
          explain:
            "은유가 보이는 선택지를 규정한다는 인지언어학적 주제."
        }
      ]
    },

    // 지문 119 — 요약문 완성 (스포츠심리)
    {
      source: "창작 지문 · 요약",
      passage:
        "In a study of competitive pianists, performers reported their best concerts not after hours of last-minute drilling but after short, focused sessions followed by rest. Detailed self-monitoring during the performance correlated with more mistakes; looser attention tied to musical shape correlated with fewer. The lesson is consistent across sports and performance research: at the moment of execution, inner commentary works against the body that has already been trained.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nAt the moment of performance, (A)________ attention and (B)________ rest tend to outperform last-minute drilling and strict self-monitoring.",
          choices: [
            "(A) looser — (B) adequate",
            "(A) sharper — (B) skipped",
            "(A) narrower — (B) absent",
            "(A) tighter — (B) minimal",
            "(A) divided — (B) denied"
          ],
          answer: 0,
          explain:
            "‘느슨한 주의’와 ‘충분한 휴식’이 결합될 때 수행이 더 낫다는 요약."
        }
      ]
    },

    // 지문 120 — 요약문 완성 (인류학)
    {
      source: "창작 지문 · 요약",
      passage:
        "Cross-cultural work on mourning has shown that the outward signs of grief vary dramatically, from loud collective wailing in some communities to almost complete public silence in others. Yet the inner experience reported in interviews shows far more overlap than the surface suggests. The forms are culturally learned; the ache they carry is not.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nThe (A)________ of grief is shaped by culture, while the (B)________ experience it expresses tends to be shared across cultures.",
          choices: [
            "(A) form — (B) inner",
            "(A) cost — (B) economic",
            "(A) duration — (B) legal",
            "(A) silence — (B) outward",
            "(A) audience — (B) private"
          ],
          answer: 0,
          explain:
            "‘표현 형식은 문화가, 내적 경험은 공유됨’이라는 요약."
        }
      ]
    },

    // 지문 121 — 목적 (교육)
    {
      source: "창작 지문 · 목적",
      passage:
        "To the school community,\n\nFrom the start of next semester, the school will introduce a ten-minute silent reading block at the beginning of every day. Students may choose any book they like, including graphic novels and translated works. Attendance is part of homeroom, and no quizzes or reports will be assigned on the reading. The goal is simply to build a quiet habit of attention that the rest of the day can draw on.",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "학부모 회의를 소집하려고",
            "아침 10분 자율 독서 제도 도입을 안내하려고",
            "교과서 구입을 요청하려고",
            "시험 일정을 변경하려고",
            "급식 메뉴를 공개하려고"
          ],
          answer: 1,
          explain:
            "조용한 독서 시간 도입 안내가 편지의 목적."
        }
      ]
    },

    // 지문 122 — 심경 (일상)
    {
      source: "창작 지문 · 심경",
      passage:
        "Ha-eun had prepared for the final presentation all week, rehearsing in front of mirrors and friends. When her name was called, she walked to the front and found that her throat, oddly, did not tighten. Her slides advanced on cue; her voice reached the back of the room. Halfway through she heard herself make a small joke that had not been rehearsed, and the audience laughed. She realized, with a small shock, that she was enjoying this.",
      items: [
        {
          type: "mc5",
          q: "윗글에 나타난 Ha-eun의 심경 변화로 가장 적절한 것은?",
          choices: [
            "angry → ashamed",
            "bored → exhausted",
            "nervous → unexpectedly delighted",
            "frightened → resentful",
            "proud → confused"
          ],
          answer: 2,
          explain:
            "준비된 긴장에서 뜻밖의 즐거움으로 바뀌는 흐름."
        }
      ]
    },

    // 지문 123 — 주제 (고생물학)
    {
      source: "창작 지문 · 고생물학",
      passage:
        "Many dinosaur reconstructions in textbooks older than thirty years show animals with smooth, dragging tails and reptilian postures. New evidence from foot-trackways and skeletal mechanics suggests that most lived with tails held off the ground and body weight balanced horizontally. The revised picture is not a cosmetic update; it implies different muscles, different energy budgets, and different ecological roles.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "공룡 복원은 한 번 완성되면 수정되지 않는다.",
            "자세·꼬리 위치의 재해석은 공룡의 근육·에너지·생태적 역할 재설정을 동반한다.",
            "공룡은 현대 파충류와 완전히 동일하다.",
            "발자국 화석은 쓸모가 없다.",
            "공룡 연구는 이제 끝났다."
          ],
          answer: 1,
          explain:
            "자세 재해석이 생태 재해석으로 연결된다는 주제."
        }
      ]
    },

    // 지문 124 — 장문 2문항 (도시설계)
    {
      source: "창작 지문 · 장문 (도시설계)",
      passage:
        "Great streets are not accidents. They are the product of decisions about width, shade, benches, frequency of doorways, and what happens at eye level. When shops replace blank walls, pedestrians slow down and look; when benches appear at comfortable intervals, people linger; when trees provide shade, even a hot afternoon feels walkable. These details are usually invisible to people who pass through, yet their absence is precisely what makes a street feel ‘dead.' Planning documents that focus only on cars and zoning miss this texture entirely. A serious design culture treats the pedestrian experience as the main customer, because every other function of the street eventually passes through that layer.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Wide Roads Make Great Streets",
            "The Invisible Details That Make Streets Alive",
            "Parking as Urban Art",
            "Zoning Is Everything",
            "Pedestrians Should Stay Inside"
          ],
          answer: 1,
          explain:
            "사소하지만 부재 시 치명적인 디테일이 살아있는 거리를 만든다는 주장."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "나무 그늘은 거리 환경과 무관하다.",
            "벤치·문 밀도·그늘 같은 요소가 보행 경험을 좌우한다.",
            "도시 계획은 자동차만 고려하면 충분하다.",
            "보행자는 도로의 부수적 사용자이다.",
            "빈 벽면은 거리 활력을 높인다."
          ],
          answer: 1,
          explain:
            "세부 디테일이 보행 경험과 거리 활력을 결정한다는 서술과 일치."
        }
      ]
    },

    // 지문 125 — 장문 2문항 (신경가소성과 언어)
    {
      source: "창작 지문 · 장문 (인지)",
      passage:
        "Languages learned in childhood settle differently from those learned later. Brain scans show that early languages tend to share a single region, while languages added in adolescence or adulthood often recruit adjacent but distinct tissue. Behavior reflects the difference; most adult learners retain an accent no amount of practice fully erases. This is not a failure but a signature of plasticity operating within developmental constraints. Effective adult language programs accept the ceiling rather than pretend it does not exist, and focus instead on the enormous gains still available in vocabulary, rhythm, and confidence.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Why Adults Should Stop Learning Languages",
            "Adult Language Learning Within Real Limits",
            "Childhood Is the Only Time for Grammar",
            "Accents Prove Laziness",
            "The Myth of the Native Speaker"
          ],
          answer: 1,
          explain:
            "성인 학습의 한계를 인정하되 가능한 영역을 키우자는 주장."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "성인은 외국어를 전혀 익힐 수 없다.",
            "성인 언어 학습은 한계를 인정하며 가능한 영역에 집중할 때 효과적이다.",
            "억양 완벽 구현이 학습 성공의 유일한 기준이다.",
            "아이의 언어 학습은 성인의 그것과 동일하다.",
            "뇌 영상은 언어 학습과 무관하다."
          ],
          answer: 1,
          explain:
            "발달적 제약 안에서 유효한 영역에 힘을 쏟자는 요지."
        }
      ]
    },

    // ═════════════════════════════════════════════════
    // ───── 신규 추가 2차 (+100 문항) ─────
    // ═════════════════════════════════════════════════

    // 지문 126 — 단독 빈칸 (식품과학)
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nPickling extends shelf life by shifting a food into a pH so low that most spoilage microbes cannot ____________.",
      choices: ["hide", "survive", "migrate", "freeze", "multiply into color"],
      answer: 1,
      explain: "낮은 pH에서 미생물은 ‘생존(survive)’할 수 없음."
    },
    // 지문 127
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nGroup selection remains controversial, but most biologists agree it can operate when groups are clearly ____________ and their members interact repeatedly.",
      choices: ["indistinguishable", "disbanded", "bounded", "anonymous", "forgotten"],
      answer: 2,
      explain: "‘경계가 뚜렷한(bounded)’ 집단에서 작동 가능."
    },
    // 지문 128
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThe history of zero shows that ideas now considered obvious can require centuries of ____________ before they are finally accepted.",
      choices: ["celebration", "resistance", "publicity", "automation", "taxation"],
      answer: 1,
      explain: "‘저항(resistance)’을 거쳐 수용된다는 수학사 논지."
    },
    // 지문 129
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nRhythm feels natural when listeners' predictions about the next beat are consistently ____________ by subtle variations in timing.",
      choices: ["erased", "confirmed", "mocked", "forbidden", "duplicated"],
      answer: 1,
      explain: "예측이 ‘확인(confirmed)’될 때 리듬이 자연스럽게 느껴진다."
    },
    // 지문 130
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nCulturally relativist arguments become problematic when they are used to ____________ practices that inflict avoidable harm on children.",
      choices: ["explain", "excuse", "describe", "translate", "record"],
      answer: 1,
      explain: "‘정당화·면책(excuse)’하는 용도로 사용될 때 문제."
    },
    // 지문 131
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA falsifiable theory earns trust by ____________ risky predictions that could, in principle, turn out wrong.",
      choices: ["hiding", "making", "erasing", "ignoring", "selling"],
      answer: 1,
      explain: "위험한 예측을 ‘만들어 제시(making)’해야 반증 가능."
    },
    // 지문 132
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nIn flow, attention narrows so tightly on the task that the usual running commentary of self-evaluation quietly ____________.",
      choices: ["expands", "fades", "triples", "hardens", "loops"],
      answer: 1,
      explain: "자기 평가가 ‘사라진다(fades)’."
    },
    // 지문 133
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nPolicymakers who ignore the power of defaults often design systems that look fair on paper but ____________ in practice.",
      choices: ["thrive", "falter", "celebrate", "shine", "simplify"],
      answer: 1,
      explain: "실제로는 ‘잘 작동하지 않는다(falter)’."
    },
    // 지문 134
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nFor sprawling cities, lowering peak summer temperatures by even two degrees can ____________ lives in the most vulnerable neighborhoods.",
      choices: ["waste", "save", "forbid", "sell", "hide"],
      answer: 1,
      explain: "취약 지역의 생명을 ‘구한다(save)’."
    },
    // 지문 135
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nMetaphors used for time shape reasoning about time; change the metaphor, and the ____________ shift with it.",
      choices: ["clocks", "inferences", "libraries", "stars", "weather"],
      answer: 1,
      explain: "은유가 바뀌면 ‘추론(inferences)’도 함께 바뀐다."
    },
    // 지문 136
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSince bias in data tends to reappear in the model, careful teams try to ____________ their training sets before deploying any system.",
      choices: ["shrink", "audit", "celebrate", "sell", "repeat"],
      answer: 1,
      explain: "‘감사(audit)’하여 편향을 점검."
    },
    // 지문 137
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nVaccine hesitancy is rarely solved by scolding; it is usually addressed by ____________ the kind of trust that made the previous rollouts succeed.",
      choices: ["rebuilding", "dismissing", "ignoring", "selling", "mocking"],
      answer: 0,
      explain: "무너진 신뢰를 ‘다시 쌓는(rebuilding)’ 작업."
    },
    // 지문 138
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nEndurance races are typically won not by the strongest runner but by the one who best ____________ effort against the feedback from the body.",
      choices: ["abandons", "matches", "disguises", "denies", "insults"],
      answer: 1,
      explain: "몸의 신호에 노력을 ‘맞추는(matches)’ 선수가 이긴다."
    },
    // 지문 139
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nFor pedestrians, the quality of a street is determined less by its width than by what is happening ____________ them.",
      choices: ["far above", "right beside", "under the ground", "in another district", "on the radio"],
      answer: 1,
      explain: "눈높이(바로 옆) 활동이 보행 경험을 좌우."
    },
    // 지문 140
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nPaleontologists now treat fossils as ____________ evidence that must be combined with modeling and comparative anatomy to yield a trustworthy picture.",
      choices: ["decisive", "partial", "uniform", "useless", "imaginary"],
      answer: 1,
      explain: "화석만으로는 ‘부분적(partial)’ 증거."
    },
    // 지문 141
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA good privacy law does not forbid data use outright; it ensures that data use remains ____________ and accountable to those it describes.",
      choices: ["secret", "transparent", "invisible", "permanent", "automatic"],
      answer: 1,
      explain: "‘투명하고(transparent)’ 책임성 있는 사용이 핵심."
    },
    // 지문 142
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nIf reconsolidation makes every recall a rewrite, then witnesses may sincerely believe details that ____________ happened.",
      choices: ["definitely", "never", "repeatedly", "loudly", "publicly"],
      answer: 1,
      explain: "‘결코 일어나지 않은(never)’ 세부도 진심으로 기억할 수 있음."
    },
    // 지문 143
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSubsidies that simply lower the price of fossil fuels can blunt the ____________ that carbon pricing is designed to create.",
      choices: ["signal", "noise", "wind", "menu", "holiday"],
      answer: 0,
      explain: "탄소 가격이 만드는 ‘신호(signal)’를 둔하게 만든다."
    },
    // 지문 144
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThird places are easy to enter and easy to leave, and they are populated by faces that are familiar but not ____________.",
      choices: ["hidden", "intimate", "famous", "ancient", "dangerous"],
      answer: 1,
      explain: "‘친밀한(intimate)’ 관계가 아니어야 한다는 올든버그의 묘사."
    },
    // 지문 145
    {
      type: "mc5",
      q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA recommendation system optimized only for engagement will gradually ____________ content that demands patience, however accurate it may be.",
      choices: ["elevate", "hide", "pay", "translate", "simplify"],
      answer: 1,
      explain: "참여도만 추구하면 차분한 양질 콘텐츠는 ‘숨겨진다(hide)’."
    },

    // 지문 146 — 순서 (공중보건)
    {
      source: "창작 지문 · 공중보건 (순서)",
      passage:
        "A new vaccine does not move from laboratory to clinic overnight.\n\n(A) Small safety trials in healthy volunteers come first, verifying that the dose produces no obvious harm.\n(B) If those pass, larger efficacy trials are run across varied populations to measure whether the vaccine actually prevents disease.\n(C) Only after regulatory review of all results does mass production and distribution begin, and even then, monitoring continues to catch rare effects that smaller studies could have missed.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 순서로 가장 적절한 것은?",
          choices: [
            "(A)-(B)-(C)",
            "(A)-(C)-(B)",
            "(B)-(A)-(C)",
            "(B)-(C)-(A)",
            "(C)-(B)-(A)"
          ],
          answer: 0,
          explain:
            "소규모 안전시험(A) → 대규모 효과시험(B) → 승인 후 유통·감시(C)."
        }
      ]
    },

    // 지문 147 — 순서 (스포츠심리)
    {
      source: "창작 지문 · 스포츠심리 (순서)",
      passage:
        "Athletes rarely enter flow on demand, but conditions can be stacked in its favor.\n\n(A) First, the task must be calibrated just above current skill, so that it demands full attention without becoming crushing.\n(B) Next, the environment must offer clear, immediate feedback, so adjustment feels continuous rather than delayed.\n(C) Finally, distractions and self-evaluative commentary must be allowed to fade, leaving the performer alone with the task itself.",
      items: [
        {
          type: "mc5",
          q: "주어진 글 다음에 이어질 순서로 가장 적절한 것은?",
          choices: [
            "(A)-(B)-(C)",
            "(A)-(C)-(B)",
            "(B)-(A)-(C)",
            "(B)-(C)-(A)",
            "(C)-(B)-(A)"
          ],
          answer: 0,
          explain:
            "난이도 보정(A) → 즉각 피드백(B) → 자기 평가 제거(C) 순."
        }
      ]
    },

    // 지문 148 — 문장 위치 (인지언어학)
    {
      source: "창작 지문 · 인지언어학 (문장 위치)",
      passage:
        "We do not merely speak in metaphors; we also reason with them. ( ① ) Saying an argument is ‘on shaky ground' is not decoration. ( ② ) It invites us to look for support, to test whether the foundation holds, to notice cracks. ( ③ ) None of those questions is forced on us by the bare content of the claim. ( ④ ) Change the metaphor to ‘your argument is still in the oven,' and entirely different questions become natural, about readiness, heat, timing. ( ⑤ )\n\n※ 주어진 문장: The metaphor itself quietly supplies the shape of the inference.",
      items: [
        {
          type: "mc5",
          q: "위 글의 흐름으로 보아 주어진 문장이 들어가기에 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain:
            "‘주장의 바른 내용만으로는 그 질문이 강제되지 않는다’ 뒤에 ‘은유가 추론의 모양을 제공한다’가 이어져야 ③이 가장 자연스럽다."
        }
      ]
    },

    // 지문 149 — 문장 위치 (식품과학)
    {
      source: "창작 지문 · 식품과학 (문장 위치)",
      passage:
        "Not all microbial transformations of food are equally safe. ( ① ) A kitchen that welcomes lactic acid bacteria in its cabbage is also vulnerable to the occasional invader. ( ② ) Botulism, for instance, thrives in low-oxygen environments where acidity has not yet dropped far enough. ( ③ ) Good practice therefore relies on reliable starters, clean containers, and measured salt levels. ( ④ ) These precautions do not replace the living process; they protect it. ( ⑤ )\n\n※ 주어진 문장: The line between preservation and spoilage is narrower than casual cooks sometimes assume.",
      items: [
        {
          type: "mc5",
          q: "위 글의 흐름으로 보아 주어진 문장이 들어가기에 가장 적절한 곳은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 0,
          explain:
            "첫 문장 뒤에 ‘보존과 부패의 경계가 좁다’는 일반론이 들어가야 이하 예시가 따라온다."
        }
      ]
    },

    // 지문 150 — 무관한 문장 (고생물학)
    {
      source: "창작 지문 · 고생물학 (무관)",
      passage:
        "Fossils rarely tell a story by themselves. ① A single bone, however striking, requires comparison with living relatives and careful reconstruction before it can speak. ② Paleontologists combine microscopic sections, computer modeling, and trackway evidence to test each hypothesis. ③ Museum gift shops sell plastic dinosaur models in many sizes and colors. ④ When these methods agree, a reconstruction can earn tentative trust; when they disagree, the story is revised. ⑤ Confidence in the picture grows in proportion to the convergence of independent lines of evidence.",
      items: [
        {
          type: "mc5",
          q: "다음 중 글의 흐름과 무관한 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain: "기념품 판매(③)는 고생물학 추론 방법론과 무관."
        }
      ]
    },

    // 지문 151 — 무관한 문장 (기후정책)
    {
      source: "창작 지문 · 기후정책 (무관)",
      passage:
        "A just transition policy recognizes that the costs of climate action are not distributed evenly. ① Communities whose main employer is a coal plant face sudden income shocks that markets alone cannot cushion. ② Retraining programs, pension bridges, and infrastructure investment are standard tools of transition policy. ③ Polar bears have become a famous symbol of climate campaigns in many countries. ④ Without such tools, even economically sound climate measures tend to produce political backlash strong enough to undo them. ⑤ The lesson is that serious climate policy requires serious attention to the people most exposed to its costs.",
      items: [
        {
          type: "mc5",
          q: "다음 중 글의 흐름과 무관한 문장은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain: "북극곰 상징(③)은 전환 정책 논의와 무관."
        }
      ]
    },

    // 지문 152 — 어법 (공중보건)
    {
      source: "창작 지문 · 어법",
      passage:
        "Public health depends on two invisible structures. Supply chains ① must keep vaccines cold through long journeys, while social trust ② need to be renewed through every public interaction. When either fails, outcomes deteriorate far faster than the visible numbers ③ suggest. Studies that track immunization rates ④ find that a single poorly handled rollout can depress confidence for years. Rebuilding trust, therefore, is not a luxury; it is ⑤ part of the medicine itself.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 1,
          explain: "주어 social trust는 단수이므로 ② need → needs."
        }
      ]
    },

    // 지문 153 — 어법 (음악)
    {
      source: "창작 지문 · 어법",
      passage:
        "A drummer's timing ① is read by the listener's brain as an ongoing prediction. If the beat arrives exactly when expected, the music ② feels stiff; if it drifts too far, the pulse breaks. Groove sits in the narrow zone where small deviations ③ confirm rather than undermine the pulse. Studies of skilled ensembles ④ shows consistent patterns of micro-timing across genres. Learning to feel this zone ⑤ takes years of careful listening.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain: "Studies는 복수이므로 ④ shows → show."
        }
      ]
    },

    // 지문 154 — 어휘 (디지털 윤리)
    {
      source: "창작 지문 · 어휘",
      passage:
        "Algorithmic systems can ① amplify small patterns in training data into large differences in outcome. If a recruiting tool learns that previous hires ② favor certain schools, it will recommend candidates from those schools more strongly, regardless of ability. Teams who treat fairness as an optional ③ extra discover later that bias has been baked in. Reliable systems require ④ random engineering choices at every stage, not a final coat of paint. Seen from the outside, such work may look slow, but the long-term costs of ignoring it are ⑤ severe.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain: "‘random(무작위)’ 대신 ‘deliberate/careful(의도적·신중한)’가 맞다."
        }
      ]
    },

    // 지문 155 — 요지 (신경과학)
    {
      source: "창작 지문 · 신경과학",
      passage:
        "The idea that memory is like a faithful tape recorder persists in popular talk, but research has been replacing it for decades. Each recall is also a reconstruction, shaped by mood, expectation, and subsequent questions. Treating an eyewitness's sincerity as proof of accuracy, therefore, mistakes the nature of the system.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "기억은 완벽한 녹음에 가깝다.",
            "기억은 인출 시 재구성되므로 목격자의 ‘진심’이 곧 정확성은 아니다.",
            "목격자 증언은 모두 거짓이다.",
            "감정은 기억에 영향을 주지 않는다.",
            "질문 기법은 기억과 무관하다."
          ],
          answer: 1,
          explain: "진심과 정확성을 분리해야 한다는 신경과학적 요지."
        }
      ]
    },

    // 지문 156 — 요지 (행동경제)
    {
      source: "창작 지문 · 행동경제",
      passage:
        "A sensible public system assumes that citizens are busy and distracted, not that they are foolish. It therefore designs defaults that work well when nothing is done, reserves complexity for moments when attention is actually available, and measures whether the quiet architecture is pushing outcomes in the right direction.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "시민은 언제나 충분히 집중한다.",
            "공공 제도는 주의력 한계를 전제하고 기본값을 현명하게 설계해야 한다.",
            "복잡한 제도가 더 공정하다.",
            "측정은 불필요하다.",
            "시민의 어리석음이 전제되어야 한다."
          ],
          answer: 1,
          explain: "주의력 한계를 인정하는 행정 설계가 요지."
        }
      ]
    },

    // 지문 157 — 요지 (과학철학)
    {
      source: "창작 지문 · 과학철학",
      passage:
        "Science gains confidence less by accumulating confirmations than by surviving attempts at refutation. A theory that has passed many serious tests is trusted not because all evidence aligns but because the evidence that could have broken it has, so far, not appeared.",
      items: [
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "과학은 확증의 축적이 본질이다.",
            "과학의 신뢰는 반증 시도를 견뎌낸 결과로부터 온다.",
            "실험은 항상 이론을 증명한다.",
            "이론은 반박될 수 없어야 한다.",
            "과학자 수가 많을수록 진리에 가깝다."
          ],
          answer: 1,
          explain: "반증 시도를 견딘 결과가 신뢰의 근거."
        }
      ]
    },

    // 지문 158 — 주제 (진화생물학)
    {
      source: "창작 지문 · 진화",
      passage:
        "Evolution does not aim for survival of individuals. Genes that increase their chance of being copied, even at some cost to the organism carrying them, will spread. This is why traits that look self-sacrificing can persist, provided the right relatives are nearby to benefit.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "진화는 개체 중심으로만 작동한다.",
            "진화의 단위는 유전자이며 친족 이타성은 그 결과로 설명된다.",
            "자연 선택은 도덕성을 보장한다.",
            "친족은 진화와 무관하다.",
            "자기희생은 언제나 진화적으로 불리하다."
          ],
          answer: 1,
          explain: "유전자 수준 선택과 친족 이타성의 관계가 주제."
        }
      ]
    },

    // 지문 159 — 주제 (인류학)
    {
      source: "창작 지문 · 인류학",
      passage:
        "Cross-cultural researchers have learned to distinguish the local grammar of a custom from the human need it addresses. A funeral rite may look nothing like another, yet both may serve the same purpose of binding survivors through a shared script. Comparing surfaces without tracing functions leads to confusion; comparing functions across different surfaces produces insight.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "표면만 비교해도 문화 이해가 충분하다.",
            "관습의 ‘기능’ 수준에서 비교해야 문화 간 통찰이 생긴다.",
            "모든 장례 의식은 동일하다.",
            "의식은 인간 생존에 무용하다.",
            "공통점은 존재하지 않는다."
          ],
          answer: 1,
          explain: "형식 차이와 기능 공통성을 구분하는 인류학적 관점."
        }
      ]
    },

    // 지문 160 — 요약문 (도시설계)
    {
      source: "창작 지문 · 요약",
      passage:
        "Residents of walkable neighborhoods report higher life satisfaction, partly because small daily errands involve chance encounters that repeated isolation does not provide. Street life, in this sense, is not an ornament but a quiet source of social nourishment.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nWalkable streets act as (A)________ infrastructure that (B)________ daily social contact.",
          choices: [
            "(A) hidden — (B) provides",
            "(A) costly — (B) blocks",
            "(A) luxury — (B) replaces",
            "(A) private — (B) limits",
            "(A) temporary — (B) denies"
          ],
          answer: 0,
          explain: "보행 환경이 ‘눈에 띄지 않는 인프라’로서 접촉을 제공한다."
        }
      ]
    },

    // 지문 161 — 요약문 (신경과학)
    {
      source: "창작 지문 · 요약",
      passage:
        "Learning that lasts is rarely the product of marathon cramming sessions. Spaced practice, interleaving, and adequate sleep repeatedly outperform concentrated effort, even when total time is held constant. The hippocampus appears to need separation between encoding and consolidation to do its work.",
      items: [
        {
          type: "mc5",
          q: "다음은 윗글의 요약문이다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?\n\nDurable learning depends less on (A)________ cramming than on (B)________ across sessions and sleep.",
          choices: [
            "(A) marathon — (B) spacing",
            "(A) brief — (B) crowding",
            "(A) early — (B) noise",
            "(A) silent — (B) stress",
            "(A) deep — (B) repetition"
          ],
          answer: 0,
          explain: "장시간 몰아서 하기보다 ‘간격 두기’가 효과적."
        }
      ]
    },

    // 지문 162 — 심경 (일상)
    {
      source: "창작 지문 · 심경",
      passage:
        "Yeon-woo stepped onto the stage expecting her usual cold dread, but this time it did not arrive. The lights were hot, the audience a soft blur. She felt, instead, a small lift in her chest, as though she had already been doing this a long time. She did not know yet whether the piece would go well, but she was no longer afraid of finding out.",
      items: [
        {
          type: "mc5",
          q: "윗글에 나타난 Yeon-woo의 심경으로 가장 적절한 것은?",
          choices: [
            "dreadful",
            "quietly confident",
            "envious",
            "ashamed",
            "resentful"
          ],
          answer: 1,
          explain: "‘두려움이 사라지고 조용한 자신감이 자리 잡음’."
        }
      ]
    },

    // 지문 163 — 심경 (일상)
    {
      source: "창작 지문 · 분위기",
      passage:
        "By the time the last bus pulled up, the rain had thinned to a mist. A few passengers boarded quietly; no one spoke. The streetlights softened as the windows fogged. The driver, recognizing a regular, nodded once without smiling, and that small signal felt like enough.",
      items: [
        {
          type: "mc5",
          q: "윗글의 분위기로 가장 적절한 것은?",
          choices: [
            "tense and hostile",
            "quiet and unexpectedly warm",
            "chaotic and loud",
            "festive and busy",
            "ominous and threatening"
          ],
          answer: 1,
          explain: "조용한 장면 속에 따뜻한 교감이 있는 분위기."
        }
      ]
    },

    // 지문 164 — 목적 (건강)
    {
      source: "창작 지문 · 목적",
      passage:
        "Dear Staff,\n\nStarting next week, hand sanitizer dispensers will be installed at every classroom entrance and in each faculty office. We ask that teachers encourage but not require use of the dispensers, and that student health officers refill them as needed. This is a small measure, but consistent placement makes healthy habits easier to maintain without nagging.\n\nBest,\nSchool Nurse Office",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "새 과학 실험실 개관 공지",
            "손 소독제 배치 계획과 사용 권장 안내",
            "학생 징계 규정 변경 통지",
            "비상 대피 훈련 일정 알림",
            "기부금 모금 촉구"
          ],
          answer: 1,
          explain: "손 소독제 설치 안내가 글의 목적."
        }
      ]
    },

    // 지문 165 — 목적 (공공)
    {
      source: "창작 지문 · 목적",
      passage:
        "Notice from the District Transport Office\n\nThe number 42 bus route will be temporarily extended to serve the new community health center, starting the first Monday of next month. Two additional stops will be added, and service frequency in the evening will be increased from every thirty minutes to every twenty. We welcome feedback from residents after the first month of operation.",
      items: [
        {
          type: "mc5",
          q: "윗글의 목적으로 가장 적절한 것은?",
          choices: [
            "버스 노선 폐지를 알리려고",
            "42번 버스 노선 임시 연장 및 운행 간격 조정을 안내하려고",
            "새 병원 개원 축하 행사를 홍보하려고",
            "교통카드 할인 정책을 소개하려고",
            "버스 요금 인상을 통지하려고"
          ],
          answer: 1,
          explain: "노선 연장과 운행 간격 조정 안내가 목적."
        }
      ]
    },

    // 지문 166 — 주제 (수학사)
    {
      source: "창작 지문 · 수학사",
      passage:
        "The European transition to Arabic numerals was not simply a convenience; it restructured commercial life. Merchants who once kept accounts with Roman numerals and an abacus could now calculate interest, proportions, and currency conversions with pen and paper. The new notation, along with double-entry bookkeeping, made larger and more distant ventures auditable and therefore financeable.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "로마 숫자는 계산이 더 편리하다.",
            "아라비아 숫자 도입은 상업적 금융 구조의 확장을 가능하게 했다.",
            "주판은 유럽에 전파된 적이 없다.",
            "복식부기는 수학과 무관하다.",
            "회계는 계산과 관련이 없다."
          ],
          answer: 1,
          explain: "표기법 변화가 상업·금융 구조를 확장했다는 주제."
        }
      ]
    },

    // 지문 167 — 주제 (음악인지)
    {
      source: "창작 지문 · 음악인지",
      passage:
        "When we feel that a song has ‘groove,' our brain is not merely tracking the notes; it is comparing incoming sound with its own predictions. A performance that plays exactly on the grid satisfies expectation perfectly, which paradoxically makes the pulse feel dead. Small, controlled deviations keep the prediction apparatus engaged, and the listener calls the result alive.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "완벽히 정박만 찍는 연주가 최고의 그루브를 만든다.",
            "그루브는 청자의 예측과 미세한 타이밍 편차의 상호작용에서 생긴다.",
            "그루브는 악기의 음색에만 달려 있다.",
            "예측은 음악 감상과 무관하다.",
            "전자음악은 그루브를 가질 수 없다."
          ],
          answer: 1,
          explain: "예측과 작은 편차의 상호작용이 그루브를 만든다."
        }
      ]
    },

    // 지문 168 — 주제 (공중보건)
    {
      source: "창작 지문 · 공중보건",
      passage:
        "Every year, the seasonal flu vaccine is redesigned around the strains most likely to circulate. The forecast is imperfect, and some seasons the match is weaker than hoped. Still, even partial protection reduces hospitalization rates enough to justify the effort, and the infrastructure maintained year after year is what allows a rapid response when a more dangerous pathogen appears.",
      items: [
        {
          type: "mc5",
          q: "윗글의 주제로 가장 적절한 것은?",
          choices: [
            "독감 백신은 매년 동일한 주사로 족하다.",
            "불완전한 독감 백신도 입원 감소와 위기 대비 인프라 유지에 기여한다.",
            "예측이 틀리면 접종은 해롭다.",
            "더 위험한 병원체는 존재하지 않는다.",
            "접종 인프라는 긴급 대응과 무관하다."
          ],
          answer: 1,
          explain: "부분적 효과와 인프라 유지라는 이중 논거가 주제."
        }
      ]
    },

    // 지문 169 — 함축 (진화생물학)
    {
      source: "창작 지문 · 함축",
      passage:
        "A peacock's tail is often called a ‘costly signal.' The phrase is precise. Because producing and carrying such an ornament is expensive, only healthy birds can afford one, which is exactly what makes the signal believable to potential mates.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 costly signal이 의미하는 바로 가장 적절한 것은?",
          choices: [
            "비용 때문에 폐기되는 기능",
            "감당 능력이 있는 개체만 낼 수 있어 신뢰성이 생기는 신호",
            "단순한 장식",
            "인간이 만든 가짜 신호",
            "아무나 흉내 낼 수 있는 특징"
          ],
          answer: 1,
          explain: "비용을 감당 가능한 자만 낼 수 있어 신뢰성이 생긴다는 개념."
        }
      ]
    },

    // 지문 170 — 함축 (디지털 윤리)
    {
      source: "창작 지문 · 함축",
      passage:
        "A platform that promises to remember everything you have ever said may sound attractive. In practice, it quietly tells you that nothing you said is allowed to be ____________.",
      items: [
        {
          type: "mc5",
          q: "빈칸에 들어갈 말로 가장 적절한 것은?",
          choices: ["shared", "remembered", "outgrown", "encrypted", "measured"],
          answer: 2,
          explain: "완전 기억 시스템은 ‘잊혀져 성장할 권리’를 빼앗는다."
        }
      ]
    },

    // 지문 171 — 장문 2문항 (식품과학 확장)
    {
      source: "창작 지문 · 장문 (식품과학)",
      passage:
        "Industrial fermentation scaled traditional processes up without always understanding what made the originals work. Kimchi prepared in small earthen jars ripened under fairly stable temperatures, because the thick walls moderated changes. Moved to steel tanks in refrigerated rooms, the same recipe often tasted flatter; the shift in vessel had quietly altered the microbial ecology. Modern producers have since learned that replicating traditional flavor requires more than the right ingredients. Temperature curves, oxygen gradients, and even the surface material of the vessel affect which microbes thrive and when. The result is a kind of quiet humility: commercial scale is possible, but only when the living system is respected rather than overridden.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Steel Tanks Are Always Better",
            "Respecting the Living System Behind Fermented Flavor",
            "The End of Traditional Food",
            "Kimchi Is Not a Fermented Food",
            "Refrigeration Destroys All Bacteria"
          ],
          answer: 1,
          explain: "살아있는 미생물 생태를 존중해야 대규모 생산에서도 전통의 맛이 재현된다는 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "용기 재질은 발효 결과에 영향을 주지 않는다.",
            "전통 옹기의 두꺼운 벽은 온도 변동을 완화했다.",
            "산업적 발효는 전통 맛을 완벽히 재현해 왔다.",
            "온도 곡선은 미생물과 무관하다.",
            "상업적 대량 생산은 불가능하다."
          ],
          answer: 1,
          explain: "옹기 벽이 온도를 완충한다는 서술과 일치."
        }
      ]
    },

    // 지문 172 — 장문 2문항 (수학사 확장)
    {
      source: "창작 지문 · 장문 (수학사)",
      passage:
        "Infinity began as a forbidden topic. Medieval mathematicians treated it as a direction, something quantities could tend toward, rather than a number. The discomfort was not irrational. Naive reasoning with infinite sets produces paradoxes, such as the claim that a line segment contains the same number of points as a longer one. In the nineteenth century, Georg Cantor met these paradoxes head on by redefining what ‘same number' should mean for infinite collections. His answer, based on pairing elements one to one, felt outrageous at first and divided the mathematical community. A century later, his framework has become standard. What looked like a confusing dead end had, in fact, been a door no one had yet learned how to open.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Infinity Is Still Forbidden in Math",
            "Cantor and the Door That Opened on Infinity",
            "Why Medieval Math Was Perfect",
            "The End of Paradoxes",
            "Counting on Your Fingers"
          ],
          answer: 1,
          explain: "칸토어가 무한을 다룰 문을 열었다는 수학사적 주제."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "무한은 여전히 수학에서 금기 주제이다.",
            "칸토어의 일대일 대응 개념으로 무한의 엄밀한 비교가 가능해졌다.",
            "역설은 언제나 이론의 실패를 뜻한다.",
            "중세 수학은 현대 수학보다 완전하다.",
            "수학은 직관만으로 충분하다."
          ],
          answer: 1,
          explain: "일대일 대응으로 무한을 비교 가능하게 만든 것이 핵심."
        }
      ]
    },

    // 지문 173 — 장문 3문항 (공중보건 확장)
    {
      source: "창작 지문 · 장문 (공중보건)",
      passage:
        "Public health campaigns fail in predictable ways. They tend to blame individuals, rely on one-time messaging, and ignore the environments that shape behavior. Effective programs look different. They assume that people are busy and forgetful, not stubborn or ignorant, and they design surroundings that make the desired action the path of least resistance. A community that wants more hand washing installs soap dispensers at every entrance and keeps them full; a city that wants lower smoking rates removes cigarettes from point-of-sale displays. Nothing is forbidden, yet behavior shifts. The deeper lesson is that habits are less a property of character than of context. If we want durable change, we must build contexts worth inhabiting rather than scold the people who live in the ones they already have.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Scolding Harder for Better Health",
            "Building Contexts, Not Blaming Individuals",
            "Why Campaigns Must Be Loud",
            "The End of Public Health",
            "How to Ban Everything"
          ],
          answer: 1,
          explain: "개인 탓하기 대신 환경 설계가 핵심이라는 제목."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "공중보건은 개인의 의지력 문제이다.",
            "지속 가능한 건강 행동은 환경 설계에서 시작된다.",
            "금지 조치가 유일한 해결책이다.",
            "일회성 메시지가 가장 효과적이다.",
            "사람들은 모두 완고하다."
          ],
          answer: 1,
          explain: "환경을 바꿔야 지속 가능한 변화가 온다는 요지."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하지 않는 것은?",
          choices: [
            "실패한 캠페인은 흔히 개인을 탓한다.",
            "효과적 프로그램은 사람들의 분주함을 전제로 설계된다.",
            "환경 변화만으로 흡연율이 떨어진 사례가 있다.",
            "습관은 주로 개인의 성격적 결함에서 비롯된다.",
            "아무것도 금지하지 않고도 행동은 바뀔 수 있다."
          ],
          answer: 3,
          explain: "습관은 ‘성격’이 아니라 ‘맥락’의 산물이라는 서술과 반대되는 것은 ④."
        }
      ]
    },

    // 지문 174 — 장문 3문항 (행동경제 확장)
    {
      source: "창작 지문 · 장문 (행동경제)",
      passage:
        "Behavioral economics began as a critique of textbook assumptions. The classical consumer was patient, consistent, and fully informed. The actual consumer, as researchers documented, is impatient, inconsistent, and easily nudged. Early findings were treated as curiosities, footnotes to be tidied away when better data arrived. Over two decades, however, the footnotes outgrew the text. Experiments showed that reordering the items on a menu, changing the default choice on a form, or adjusting the wording of a letter could produce effects comparable to cash incentives many times larger. Public agencies began to hire behavioral teams, and private firms rushed to catch up. The discipline's critics warn that what works in a lab may not survive the real world, and that nudges can be used against the people they claim to help. Both warnings are fair. But the underlying picture, of humans as finite beings navigating systems designed by others, is not going to go away.",
      items: [
        {
          type: "mc5",
          q: "윗글의 제목으로 가장 적절한 것은?",
          choices: [
            "Classical Economics Was Always Right",
            "From Footnote to Mainstream: The Rise of Behavioral Economics",
            "Why Nudges Never Work",
            "Experiments in a Lab Are Useless",
            "Paying Cash Is the Only Lever"
          ],
          answer: 1,
          explain: "‘각주에서 본문으로’ 성장한 행동경제학을 잘 담은 제목."
        },
        {
          type: "mc5",
          q: "윗글의 요지로 가장 적절한 것은?",
          choices: [
            "행동경제학은 결국 실패했다.",
            "행동경제학은 인간을 유한한 존재로 보는 관점을 주류로 편입시켰다.",
            "넛지는 부도덕하므로 금지되어야 한다.",
            "고전 경제학의 가정은 완벽하다.",
            "실험은 현실과 완전히 단절된다."
          ],
          answer: 1,
          explain: "유한한 인간 관점의 주류 편입이 핵심."
        },
        {
          type: "mc5",
          q: "윗글의 내용과 일치하는 것은?",
          choices: [
            "넛지는 언제나 현금 인센티브보다 약하다.",
            "메뉴 순서·기본값·표현 변경이 큰 현금 인센티브에 준하는 효과를 낼 수 있다.",
            "공공 기관은 행동경제학을 거부해 왔다.",
            "비판자들은 모두 거짓말을 한다.",
            "사람은 완전히 합리적이다."
          ],
          answer: 1,
          explain: "본문과 일치하는 것은 ②."
        }
      ]
    },

    // 지문 175 — 어법 (진화)
    {
      source: "창작 지문 · 어법",
      passage:
        "A peacock's elaborate tail ① seems to contradict natural selection, since it ② makes the bird easier to spot and harder to fly. Darwin's answer was that evolution ③ shaped the tail through a distinct process, in which mates rather than predators ④ was the judges. Peahens consistently preferred the most dramatic tails, and so the ornament grew across generations. The process is now standard textbook material, yet in the 1860s it ⑤ struck many as fanciful.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain: "주어 mates는 복수이므로 ④ was → were."
        }
      ]
    },

    // 지문 176 — 어법 (행동경제)
    {
      source: "창작 지문 · 어법",
      passage:
        "Most people, when ① faced with a complicated form, ② default to whatever option is already selected. The behavior is not laziness; it is the rational response of someone whose attention ③ are in short supply. Public agencies that understand this ④ design forms whose defaults match the outcome most people would choose if they had time to read. Such quiet reforms ⑤ save more time and money than dramatic announcements usually do.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 2,
          explain: "주어 attention(단수)에 맞춰 ③ are → is."
        }
      ]
    },

    // 지문 177 — 어휘 (도시설계)
    {
      source: "창작 지문 · 어휘",
      passage:
        "Dense neighborhoods can be noisy, but they also ① support small businesses that sparse suburbs cannot. A bakery needs enough foot traffic to ② survive; a corner cafe needs regulars who live close enough to walk. When zoning rules push housing far from shops, daily errands ③ shrink to whatever the car can reach. Over time, communities lose the informal ④ isolation that used to bind them. Reversing this trend does not require grand projects, only patient adjustments to ⑤ codes that currently forbid mixing homes and small commerce.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 3,
          explain: "공동체를 묶는 것은 ‘고립’이 아니라 ‘교류(contact/encounter)’. ④가 부적절."
        }
      ]
    },

    // 지문 178 — 단독 주제 (스포츠심리)
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nAn athlete's routine is rarely magic. It is usually a carefully chosen sequence of small cues that shift attention from self-evaluation to the task. Once the routine becomes automatic, the mind has less opportunity to wander into performance anxiety.",
      choices: [
        "Why superstitions improve results",
        "Routines as attention management tools",
        "The role of audiences in sports",
        "Diet plans for competitive athletes",
        "History of sports medicine"
      ],
      answer: 1,
      explain: "루틴이 주의력 관리 도구라는 주제."
    },
    // 지문 179
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nWhen a habit is supported by the environment, willpower is rarely tested. When the same habit has to be rebuilt every day with willpower alone, failure is predictable.",
      choices: [
        "의지력은 만능이다.",
        "지속 가능한 습관은 환경 설계에 기댄다.",
        "환경은 행동과 무관하다.",
        "의지력은 존재하지 않는다.",
        "실패는 피할 수 있다."
      ],
      answer: 1,
      explain: "환경이 습관을 지탱한다는 요지."
    },
    // 지문 180
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nA single dissenter can free an entire group to admit what its members privately suspect. In conformity experiments, the presence of one confederate giving the correct answer dramatically reduces the pull of an obviously wrong majority.",
      choices: [
        "다수결은 언제나 옳다.",
        "한 명의 이견자가 집단적 동조의 힘을 크게 약화시킨다.",
        "반대자는 집단에 해롭다.",
        "동조는 항상 개인에게 이익이다.",
        "침묵이 최고의 전략이다."
      ],
      answer: 1,
      explain: "단 한 명의 이견자의 해방 효과가 주제."
    },
    // 지문 181
    {
      type: "mc5",
      q: "다음 글의 함축 의미로 적절한 것은?\n\nIf every moment is logged, forgetting becomes political. The power to erase a record is also the power to let a person outgrow a younger self.",
      choices: [
        "망각은 나약함이다",
        "잊힐 권리는 개인의 성장과 결부된다",
        "기록은 사라질 수 없다",
        "정치와 기록은 무관하다",
        "기억은 늘 정확하다"
      ],
      answer: 1,
      explain: "잊힐 권리와 자기 성장의 관계."
    },
    // 지문 182
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nA metaphor imported from ecology invites planners to ask what conditions keep an entire system healthy, while a metaphor borrowed from war encourages them to target competitors. The frame often decides which moves seem obvious.",
      choices: [
        "은유는 사고를 제한하지 않는다.",
        "선택한 은유가 전략적 시야의 범위를 결정한다.",
        "전쟁 은유가 가장 정확하다.",
        "생태 은유는 실용성이 없다.",
        "은유는 언어 장식일 뿐이다."
      ],
      answer: 1,
      explain: "은유 프레임이 선택 공간을 규정한다는 주제."
    },
    // 지문 183
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nClinical trials do not end when a drug is approved. Rare side effects often appear only once millions of patients have been exposed, which is why post-market surveillance is part of every serious drug regime.",
      choices: [
        "승인 후에는 감시가 불필요하다.",
        "시판 후 감시는 희귀 부작용 탐지의 핵심이다.",
        "희귀 부작용은 존재하지 않는다.",
        "임상시험만으로 충분하다.",
        "감시는 환자의 권리를 침해한다."
      ],
      answer: 1,
      explain: "시판 후 감시의 필요성이 요지."
    },
    // 지문 184
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nGood benches, wide shade, and frequent doorways are not luxuries but quiet infrastructure for public life. Remove them, and the street still works as a road but no longer functions as a place.",
      choices: [
        "벤치는 도시 예산의 낭비이다.",
        "작은 거리 요소들은 공공 생활의 조용한 인프라이다.",
        "그늘은 시각적 장식일 뿐이다.",
        "도로와 장소는 동일하다.",
        "보행자는 중요하지 않다."
      ],
      answer: 1,
      explain: "공공 생활의 인프라 역할이 주제."
    },
    // 지문 185
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nA scientist who treats every result as confirmation of her favorite theory has stopped being a scientist. Real inquiry requires imagining what pattern of data would change her mind, and taking that possibility seriously.",
      choices: [
        "확증은 과학의 전부이다.",
        "마음을 바꿀 수 있는 증거를 상정해야 진짜 탐구가 된다.",
        "과학자는 절대 마음을 바꾸지 않는다.",
        "감정은 과학에 해롭지 않다.",
        "반례는 무시해야 한다."
      ],
      answer: 1,
      explain: "반증 가능성의 태도가 요지."
    },
    // 지문 186
    {
      type: "mc5",
      q: "다음 글의 제목으로 가장 적절한 것은?\n\nWhen the price of solar modules fell below the cost of running existing coal plants, the argument shifted. Clean energy is no longer pitched mainly as a moral duty; in many markets, it is the cheapest available electron.",
      choices: [
        "Solar as a Moral Duty",
        "Clean Energy as the Cheapest Electron",
        "Why Coal Will Win",
        "The End of Markets",
        "Subsidies Forever"
      ],
      answer: 1,
      explain: "재생에너지가 ‘가장 싼 전자’로 전환되었다는 제목."
    },
    // 지문 187
    {
      type: "mc5",
      q: "다음 글의 제목으로 가장 적절한 것은?\n\nThe mind handles abstract ideas by borrowing shapes from concrete experience. Time moves forward, arguments collapse, debts weigh down. Without such borrowings, most of our thinking would have no surface to slide on.",
      choices: [
        "Language Is Useless",
        "Concrete Shapes Behind Abstract Thought",
        "Why Poetry Is Banned",
        "The Collapse of Grammar",
        "Mathematics Without Numbers"
      ],
      answer: 1,
      explain: "추상 사고가 구체 경험을 빌려온다는 인지언어학적 제목."
    },
    // 지문 188
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nResilience is rarely visible when things are going well. It shows only when pressure arrives and the system either bends without breaking or does not.",
      choices: [
        "회복탄력성은 평상시에 잘 보인다.",
        "회복탄력성은 압력 상황에서 비로소 드러난다.",
        "회복탄력성은 허상이다.",
        "위기는 언제나 파괴적이다.",
        "시스템은 모두 동일하게 반응한다."
      ],
      answer: 1,
      explain: "압력 하에서 드러나는 시스템 특성이 요지."
    },
    // 지문 189
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nReconsolidation implies that therapy for traumatic memory may work by reopening the memory and allowing it to be restored with different emotional tags. The mechanism that makes memory plastic is also what makes healing possible.",
      choices: [
        "재응고화는 치료와 무관하다.",
        "재응고화 메커니즘은 외상 기억 치료의 이론적 근거가 된다.",
        "기억은 변형될 수 없다.",
        "감정 태그는 고정된다.",
        "치료는 기억을 지운다."
      ],
      answer: 1,
      explain: "재응고화의 치료적 함의가 주제."
    },
    // 지문 190
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nAltruism toward kin is a clean evolutionary puzzle with a clean evolutionary answer. Altruism toward strangers is a messier story, tied to reputation, cooperation across repeated encounters, and the specific history of human groups.",
      choices: [
        "친족 이타성과 낯선 이에 대한 이타성은 설명이 동일하다.",
        "낯선 이에 대한 이타성은 친족의 경우보다 복잡한 설명을 요구한다.",
        "이타성은 존재하지 않는다.",
        "평판은 협력과 무관하다.",
        "인류사는 진화와 무관하다."
      ],
      answer: 1,
      explain: "두 이타성의 설명 복잡도 차이가 요지."
    },
    // 지문 191
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nEpidemiology treats patterns of illness in populations as information. Even without knowing the microscopic cause, the geography of cases can reveal where intervention will matter.",
      choices: [
        "원인을 모르면 대응할 수 없다.",
        "질병의 지리적 분포만으로도 효과적 개입 지점이 드러난다.",
        "역학은 개인 치료에 쓰인다.",
        "지도는 임상과 무관하다.",
        "개입은 언제나 전국 단위여야 한다."
      ],
      answer: 1,
      explain: "지리적 패턴이 개입 지점 파악의 근거가 된다는 주제."
    },
    // 지문 192
    {
      type: "mc5",
      q: "다음 글의 함축 의미로 적절한 것은?\n\nWhen everyone in a cafeteria quietly picks the first dish on the menu, the designer of that menu has as much influence on the public diet as any dietitian.",
      choices: [
        "메뉴 배치는 식단에 영향을 주지 않는다",
        "선택 설계자는 영양사만큼 식단에 영향을 미친다",
        "영양사는 불필요하다",
        "사람들은 메뉴를 다 읽는다",
        "첫 번째 음식은 언제나 최악이다"
      ],
      answer: 1,
      explain: "선택 설계의 힘이 드러나는 함축."
    },
    // 지문 193
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nThird places are not luxuries for the idle. They are the informal stage on which loose ties form, gossip passes, and the small trust that holds a neighborhood together is exchanged.",
      choices: [
        "제3의 장소는 한가한 자의 사치이다.",
        "제3의 장소는 느슨한 유대와 신뢰 형성의 무대이다.",
        "제3의 장소는 없어도 된다.",
        "제3의 장소는 사적 공간이다.",
        "사교는 효율과 무관하다."
      ],
      answer: 1,
      explain: "느슨한 유대·신뢰 형성의 무대라는 주제."
    },
    // 지문 194
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nReal street life cannot be simulated by architectural renderings alone. Renderings show buildings; they rarely show the patient, decades-long layering of small businesses, habits, and rituals that make a street feel like one.",
      choices: [
        "조감도가 거리의 모든 것을 담는다.",
        "거리의 생명력은 수십 년에 걸친 작은 층위들이 쌓여 생긴다.",
        "건물은 거리의 본질이다.",
        "작은 상점은 도시와 무관하다.",
        "습관은 공간과 무관하다."
      ],
      answer: 1,
      explain: "누적적 층위가 거리 생명력의 조건이라는 요지."
    },
    // 지문 195
    {
      type: "mc5",
      q: "다음 글의 제목으로 가장 적절한 것은?\n\nRethinking transportation as a service rather than a product changes every downstream decision. Vehicles are sized to trips, not to driveways, and success is measured by whether people arrived, not by how many cars were sold.",
      choices: [
        "Mobility as a Service, Not a Product",
        "Why Driveways Matter Most",
        "Cars Are the Final Answer",
        "Parking Lots as Art",
        "The End of Roads"
      ],
      answer: 0,
      explain: "교통을 서비스로 재정의한다는 제목."
    },
    // 지문 196
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nLaboratory findings in behavioral economics do not automatically transfer to public policy, but they often reveal defaults and framings worth testing in the field. The lab provides hypotheses; the field provides verdicts.",
      choices: [
        "실험실 결과는 정책에 그대로 적용된다.",
        "실험실은 가설을, 현장은 판결을 제공한다는 역할 분담.",
        "현장 실험은 불필요하다.",
        "가설은 곧 결론이다.",
        "실험실은 정책과 무관하다."
      ],
      answer: 1,
      explain: "실험실-현장의 상호 보완적 역할이 주제."
    },
    // 지문 197
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nA vaccine program is only as strong as its weakest link, and that link is almost never the biology. It is the cold chain, the scheduling, and the public's accumulated confidence in the institutions that deliver it.",
      choices: [
        "백신은 오로지 생물학적 성능으로 결정된다.",
        "백신 프로그램의 약한 고리는 대개 시스템과 신뢰에 있다.",
        "콜드체인은 중요하지 않다.",
        "기관에 대한 신뢰는 불필요하다.",
        "스케줄링은 보건과 무관하다."
      ],
      answer: 1,
      explain: "시스템과 신뢰가 프로그램의 결정적 고리라는 요지."
    },
    // 지문 198
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nThe phrase ‘work-life balance' implies that the two are separate containers. Many researchers now prefer ‘work-life integration,' which captures the messier reality of people whose roles, hours, and identities spill across a single day.",
      choices: [
        "일과 삶의 분리가 가장 중요하다.",
        "일·삶을 분리된 용기가 아닌 통합된 흐름으로 보는 관점이 부상한다.",
        "일과 삶은 완전히 동일하다.",
        "역할과 시간은 변하지 않는다.",
        "하루는 엄격히 분할된다."
      ],
      answer: 1,
      explain: "‘통합’ 관점의 부상을 설명하는 주제."
    },
    // 지문 199
    {
      type: "mc5",
      q: "다음 글의 함축 의미로 적절한 것은?\n\nWhen a system is tuned only for short-term clicks, patience becomes a luxury the interface cannot afford.",
      choices: [
        "속도는 언제나 이득이다",
        "단기 지표 최적화는 인내심이 필요한 콘텐츠를 배제한다",
        "인내심은 미덕이 아니다",
        "인터페이스는 인내와 무관하다",
        "장기 전략은 불가능하다"
      ],
      answer: 1,
      explain: "단기 최적화가 인내 기반 가치를 배제한다는 함축."
    },
    // 지문 200
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nAn experiment whose results could never possibly contradict the theory it tests is not really a test. Asking what would count as refutation sharpens thinking as much as asking what would count as proof.",
      choices: [
        "증명만이 과학의 목적이다.",
        "‘무엇이 반증으로 인정될 것인가'를 묻는 것도 필수적 사유다.",
        "실험은 이론과 무관하다.",
        "반증은 과학에 해롭다.",
        "이론은 수정될 수 없다."
      ],
      answer: 1,
      explain: "반증 조건을 묻는 것의 인식론적 가치가 주제."
    },
    // 지문 201
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nFossils are only half the story; the other half is inference. Every reconstruction is a hypothesis held together by comparison, modeling, and a willingness to revise when new evidence breaks an earlier pose.",
      choices: [
        "화석만으로 공룡상이 완성된다.",
        "복원은 비교·모델링·수정 의지가 함께하는 가설적 작업이다.",
        "복원은 고정되어야 한다.",
        "모델링은 고생물학과 무관하다.",
        "수정은 연구의 약점이다."
      ],
      answer: 1,
      explain: "복원의 가설적 성격과 수정의 중요성이 요지."
    },
    // 지문 202
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nTraditional food systems carry information that recipes alone cannot encode. Which vessel, which season, which room temperature, which starter: details passed through practice rather than print.",
      choices: [
        "전통 요리 정보는 레시피에 모두 담긴다.",
        "전통 식문화의 많은 정보는 문자 밖의 실천으로 전수된다.",
        "실천 지식은 쓸모가 없다.",
        "계절은 요리와 무관하다.",
        "발효는 배울 수 없다."
      ],
      answer: 1,
      explain: "실천을 통한 지식 전수의 주제."
    },
    // 지문 203
    {
      type: "mc5",
      q: "다음 글의 요지로 가장 적절한 것은?\n\nAn honest climate policy admits who wins and who loses in the short run, and designs transition support for the losers. Moral grandstanding without such support tends to collapse under political backlash.",
      choices: [
        "도덕적 선언만으로 정책이 성공한다.",
        "전환 피해자에 대한 설계된 지원이 있어야 기후 정책이 지속된다.",
        "승자와 패자는 존재하지 않는다.",
        "정치적 반발은 무시해도 된다.",
        "지원은 불필요하다."
      ],
      answer: 1,
      explain: "정직한 전환 설계의 필요성이 요지."
    },
    // 지문 204
    {
      type: "mc5",
      q: "다음 글의 주제로 가장 적절한 것은?\n\nAccents that remain after years of adult language study are not failures; they are signatures of a learning system still in operation. Erasing them entirely is rarely the right goal.",
      choices: [
        "성인 외국어 학습에서 억양 제거가 유일한 성공 기준이다.",
        "성인의 외국어 억양은 학습 시스템의 흔적이며 제거가 반드시 목표는 아니다.",
        "억양은 성격을 반영한다.",
        "발음 훈련은 무의미하다.",
        "성인은 언어를 배울 수 없다."
      ],
      answer: 1,
      explain: "억양 잔존의 해석 전환이 주제."
    },
    // 지문 205
    {
      type: "mc5",
      q: "다음 글의 함축 의미로 적절한 것은?\n\nIf privacy is the space in which thinking ripens, a society without that space will eventually run out of thinkers.",
      choices: [
        "프라이버시는 사치이다",
        "프라이버시는 숙고하는 시민의 조건이다",
        "사상가는 환경과 무관하다",
        "감시는 사고를 촉진한다",
        "공개성은 사고에 해롭다"
      ],
      answer: 1,
      explain: "프라이버시와 숙고의 관계에 대한 함축."
    },
    // 지문 206 — 어법
    {
      source: "창작 지문 · 어법",
      passage:
        "A default option ① shapes participation more than most disclosures ② do. Workers whose employers ③ auto-enroll them in a retirement plan tend to stay enrolled, while workers who ④ must opt in often never find the time. The architecture of choice, in other words, ⑤ are doing quiet work behind every form that asks for a signature.",
      items: [
        {
          type: "mc5",
          q: "밑줄 친 부분 중 어법상 틀린 것은?",
          choices: ["①", "②", "③", "④", "⑤"],
          answer: 4,
          explain: "주어 ‘The architecture of choice'는 단수이므로 ⑤ are → is."
        }
      ]
    },

    // 지문 207~225 — 마무리 단독 문제 (빈칸/요지/함축/제목 등)
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nWe trust a scientific theory not because it has never been challenged, but because it has so far ____________ serious challenge.", choices: ["avoided", "survived", "forbidden", "sold", "copied"], answer: 1, explain: "심각한 검증을 ‘견뎌낸(survived)’ 이론만 잠정 신뢰." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nEconomists describe the pain of losing $50 as roughly ____________ the pleasure of gaining the same amount.", choices: ["half", "equal to", "twice", "random compared to", "none of"], answer: 2, explain: "손실 회피: 손실의 심리적 무게가 이득의 약 2배." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nGood urban design treats pedestrians as ____________ because every other mode of movement eventually passes through walking.", choices: ["obstacles", "the primary users", "luxury consumers", "tourists only", "unpaid workers"], answer: 1, explain: "보행자가 ‘주된 사용자'로 취급되어야 한다는 핵심." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nAn algorithm's fairness is a property of the whole system, not of the code alone. The data it learns from, the context it is deployed in, and the people who monitor it all shape whether its decisions turn out fair.", choices: ["공정성은 코드로만 결정된다.", "공정성은 데이터·맥락·감독까지 포함한 시스템 전체의 속성이다.", "감독은 필요 없다.", "데이터는 중립적이다.", "배포 맥락은 중요하지 않다."], answer: 1, explain: "시스템 전체의 속성이라는 공정성 관점." },
    { type: "mc5", q: "다음 글의 제목으로 가장 적절한 것은?\n\nWhen a healthy option is placed where tired hands will find it first, habits shift without lectures. The work is quiet, but over a year the difference is visible in data.", choices: ["The Loud Power of Lectures", "Quiet Defaults That Add Up", "Why Discipline Fails Everyone", "Hands Are Always Tired", "Data Cannot Measure Habits"], answer: 1, explain: "조용한 기본값이 누적 효과를 낸다는 제목." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nWarm-blooded behavior and bird-like growth patterns, once controversial for dinosaurs, are now standard assumptions in most reconstructions.", choices: ["공룡 연구는 변하지 않는다.", "공룡에 대한 표준 가정이 크게 바뀌었다.", "체온 조절은 연구 대상이 아니다.", "뼈 성장선은 신뢰할 수 없다.", "새는 공룡과 무관하다."], answer: 1, explain: "표준 가정의 전환이 주제." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA city that replaces wide parking lots with small parks and shaded paths quietly rewrites its citizens' ____________.", choices: ["passports", "daily rhythms", "licenses", "ZIP codes", "phone numbers"], answer: 1, explain: "도시 공간이 시민의 일상 리듬을 재작성한다." },
    { type: "mc5", q: "다음 글의 함축 의미로 적절한 것은?\n\nA memory that revises itself on each recall is also a memory that can, in principle, be edited in a clinic.", choices: ["기억은 고정되어 있다", "재응고화는 치료적 편집의 가능성을 연다", "치료는 기억과 무관하다", "임상은 기억에 개입할 수 없다", "편집은 불법이다"], answer: 1, explain: "재응고화의 임상적 함의." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nIf a climate policy produces no visible losers, it is probably producing no change either. The question is not how to avoid loss but how to share its burden fairly.", choices: ["아무도 손실을 보지 않는 정책이 최선이다.", "의미 있는 기후 정책은 손실을 공정하게 분담하는 문제이다.", "손실은 언제나 피할 수 있다.", "공정성은 정책과 무관하다.", "가시적 손실은 언제나 실패의 신호이다."], answer: 1, explain: "손실의 공정한 분담이 쟁점이라는 요지." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThe surprising finding of Asch's conformity studies was that a single ally can ____________ the pressure of a unanimous majority.", choices: ["intensify", "mirror", "neutralize", "ignore", "forbid"], answer: 2, explain: "한 명의 지원자가 다수의 압력을 ‘중화(neutralize)’시킴." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nOne hallmark of a mature field is that its own tools are continuously turned back on themselves. Statistics audits statistics; education studies the teaching of educators; and science has its own history of scientific missteps to learn from.", choices: ["성숙한 학문은 자기 성찰을 제도화한다.", "학문은 자기 점검을 회피해야 한다.", "오류는 학문에 해롭다.", "방법론은 한번 정해지면 변하지 않는다.", "과학사는 쓸모가 없다."], answer: 0, explain: "자기 도구로 자기를 점검하는 성숙성이 주제." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nRegulations often fail not because their wording is weak but because the practices they target have quietly migrated to unregulated corners. Effective rule-making must trace the flow of behavior, not just describe its old shape.", choices: ["규제는 문구만 정교하면 충분하다.", "행동의 ‘흐름'을 추적하지 못하는 규제는 실패한다.", "규제는 원래 실패한다.", "오래된 규제가 언제나 더 낫다.", "규제 대상은 변하지 않는다."], answer: 1, explain: "행동 이동 경로 추적의 중요성이 요지." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA society that rewards dissent can hear news it needs. A society that silences dissent will keep hearing only the news it ____________.", choices: ["needs", "wants", "fears", "owns", "borrows"], answer: 1, explain: "‘듣고 싶은 뉴스(wants)’만 듣게 된다." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSkilled listeners describe groove as the feeling of being just slightly ____________ by a player who still keeps the pulse intact.", choices: ["bored", "surprised", "abandoned", "insulted", "overwhelmed"], answer: 1, explain: "살짝 ‘놀라게(surprised)’ 하지만 박을 유지." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nCarbon pricing is often criticized as regressive, but the revenue it generates can be rebated to households in a way that leaves most low-income families better off than before.", choices: ["탄소 가격제는 본질적으로 역진적이어서 도입할 수 없다.", "리베이트 설계로 탄소 가격제의 역진성은 완화될 수 있다.", "저소득 가구는 언제나 손해를 본다.", "세수는 환급해서는 안 된다.", "탄소 가격은 무의미하다."], answer: 1, explain: "리베이트 설계가 역진성을 누그러뜨린다는 주제." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nAthletes speak of being ‘in the zone' when the difficulty of the task and their ability to meet it are almost ____________.", choices: ["opposite", "unequal", "mismatched", "matched", "unrelated"], answer: 3, explain: "몰입은 난이도와 실력이 ‘맞아떨어질(matched)’ 때 발생." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nInfant studies show that babies already prefer helpful puppets over hindering ones long before any moral teaching takes place. Ethics, in other words, begins earlier than our theories often assume.", choices: ["도덕은 성인 교육의 산물이다.", "윤리적 선호는 교육 이전부터 관찰되는 심리적 토대를 가진다.", "영아는 도덕과 무관하다.", "실험은 영아에게 시행될 수 없다.", "이론은 언제나 관찰에 앞선다."], answer: 1, explain: "조기 도덕 선호가 드러난다는 요지." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nGenuine curiosity, unlike showy questions, is rarely in a hurry to reach an answer; it is content to ____________ the problem longer than most people would.", choices: ["ignore", "sit with", "forbid", "sell", "copy"], answer: 1, explain: "문제와 함께 오래 ‘머무는(sit with)’ 태도." },
    { type: "mc5", q: "다음 글의 제목으로 가장 적절한 것은?\n\nIf we treat the brain as a living construction site, then learning is the work of carpenters arriving at the right moment with the right tools. Sleep is the night shift that finishes what daylight could not.", choices: ["The Brain Is a Finished Building", "Learning and Sleep: Daytime and Night-Shift Carpenters", "Dreams Are Useless", "Construction Has No Schedule", "Rest Is Overrated"], answer: 1, explain: "뇌 건설 현장 비유에서 학습과 수면의 역할." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nPaleontology, for all its imagination, is bound by the geometry of bones. A reconstruction that cannot actually stand or walk must be rejected, no matter how striking it looks in a drawing.", choices: ["고생물학은 상상만으로 완성된다.", "복원은 해부학적·역학적 가능성의 제약 안에서만 성립한다.", "그림이 증거를 대체한다.", "뼈는 해석과 무관하다.", "걷기 여부는 중요하지 않다."], answer: 1, explain: "해부·역학 제약이 상상의 한계를 정한다는 주제." },

    // ═════════════════════════════════════════════════
    // 확장 세트 A — 장문 독해 3문항 그룹 (3세트)
    // ═════════════════════════════════════════════════

    // 지문 A1 — 인지 부하 이론 (장문, 3문항)
    {
      source: "창작 지문 · cognitive load theory",
      passage:
        "Cognitive load theory treats the working memory as a narrow doorway through which every piece of new information must pass. When the doorway is crowded with unrelated instructions, decorative images, and redundant explanations, only a fraction of the intended material reaches the long-term store where durable learning lives. Instructional designers therefore distinguish three kinds of load. Intrinsic load reflects the inherent complexity of the content itself and cannot be lowered without stripping meaning away. Extraneous load is produced by the way material is presented—by how it is sequenced, formatted, and explained—and it can almost always be reduced through better design. Germane load, in contrast, describes the productive effort the learner spends constructing mental schemas, and it is the kind of load a careful teacher actively invites. The practical upshot is striking: two lessons may carry identical content yet produce very different amounts of learning, simply because one of them has been designed to keep the doorway clear.",
      items: [
        { type: "mc5", q: "윗글의 제목으로 가장 적절한 것은?", choices: ["A History of Memory Research", "Why Schools Need More Decoration", "Three Loads at the Doorway of Learning", "The End of Working Memory", "Against All Instructional Design"], answer: 2, explain: "작업 기억의 ‘좁은 문’과 세 가지 부하 개념이 중심이므로 ③이 적절." },
        { type: "mc5", q: "윗글의 내용과 일치하는 것은?", choices: ["내재적 부하는 설계로 쉽게 줄일 수 있다.", "외재적 부하는 주로 설계의 문제이다.", "유관 부하는 학습을 방해한다.", "세 부하는 서로 동일하다.", "작업 기억은 용량이 무한하다."], answer: 1, explain: "extraneous load는 제시 방식의 문제이며 설계로 줄일 수 있다." },
        { type: "mc5", q: "밑줄 친 the doorway가 의미하는 바로 가장 적절한 것은?", choices: ["장기 기억의 출구", "교사의 입", "작업 기억의 제한된 처리 용량", "교실의 문", "시험장의 입구"], answer: 2, explain: "working memory의 제한된 용량을 좁은 문에 비유한 것." }
      ]
    },

    // 지문 A2 — 다크 투어리즘 (장문, 3문항)
    {
      source: "창작 지문 · dark tourism",
      passage:
        "Sites linked to death, atrocity, or catastrophe have always drawn visitors, but the deliberate packaging of such places into tourist itineraries is a more recent phenomenon. Researchers use the phrase dark tourism to describe visits to former battlefields, prisons, and disaster zones, and the category has grown rapidly in the last two decades. Supporters argue that these journeys serve a civic purpose: they transmit difficult memories across generations, force comfortable audiences to confront what they would rather forget, and channel revenue toward preservation. Critics respond that the same sites can be flattened into photo opportunities, where survivors' grief becomes a scenic backdrop and moral reflection is displaced by consumption. The difference between the two outcomes, most scholars now agree, lies less in the site itself than in the design of the visit—whether guides invite slow questions or rush guests toward the gift shop, whether signage centers the victims or the visitor's own feelings.",
      items: [
        { type: "mc5", q: "윗글의 요지로 가장 적절한 것은?", choices: ["다크 투어리즘은 본질적으로 비윤리적이다.", "다크 투어리즘의 가치는 방문 설계 방식에 달려 있다.", "재난 현장은 관광화해서는 안 된다.", "관광은 기억과 무관하다.", "관광객 수가 많을수록 교육 효과가 커진다."], answer: 1, explain: "결과의 차이는 현장 자체가 아니라 ‘방문의 설계’에 달려 있다는 것이 요지." },
        { type: "mc5", q: "윗글에서 비판자들이 제기하는 문제는?", choices: ["입장료가 너무 비싸다.", "현장이 보존되지 않는다.", "추모가 소비와 사진 촬영으로 대체될 수 있다.", "방문객 수가 부족하다.", "교사들이 관심이 없다."], answer: 2, explain: "비판자들은 추모 대신 소비·포토스팟화가 되는 문제를 지적한다." },
        { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThe essay suggests that whether dark tourism educates or trivializes depends mainly on ____________.", choices: ["the weather", "the design of the visit", "ticket price", "the distance from capital cities", "the age of the site"], answer: 1, explain: "마지막 문장이 방문의 설계가 핵심이라고 명시한다." }
      ]
    },

    // 지문 A3 — 순환 경제 (장문, 3문항)
    {
      source: "창작 지문 · circular economy",
      passage:
        "The linear economy—extract, manufacture, discard—treats the earth as both an infinite mine and an infinite landfill. A circular economy, by contrast, tries to close the loop: materials are designed from the start so that they can be repaired, reused, or returned to biological cycles without losing value. The shift sounds simple, but it rearranges nearly every link of the supply chain. Products must be engineered for disassembly. Business models that once rewarded shipping more units now reward keeping existing units alive. Cities must build reverse logistics so that worn items can travel back as smoothly as new ones flowed out. Crucially, a circular transition cannot be achieved by consumer choice alone, because individuals cannot redesign a washing machine or rewrite a procurement contract. Genuine progress requires coordinated pressure from designers, regulators, investors, and repair workers—a quieter kind of industrial revolution whose success is measured in what does not end up as waste.",
      items: [
        { type: "mc5", q: "윗글의 주제로 가장 적절한 것은?", choices: ["선형 경제의 이점", "순환 경제의 구조적 전환 요건", "재활용 쓰레기의 종류", "광산 개발의 기술적 발전", "소비자 선택의 전능함"], answer: 1, explain: "순환 경제가 공급망 전반을 재설계해야 한다는 구조적 전환이 주제." },
        { type: "mc5", q: "윗글의 내용과 일치하지 않는 것은?", choices: ["순환 경제는 설계·수리·회수를 전제로 한다.", "소비자 개인의 선택만으로도 실현이 가능하다.", "역물류 체계가 필요하다.", "사업 모델이 바뀌어야 한다.", "성공은 ‘폐기되지 않은 것'으로 측정된다."], answer: 1, explain: "개인 선택만으로는 불가능하고 다자 간 조율이 필요하다고 밝힌다." },
        { type: "mc5", q: "밑줄 친 a quieter kind of industrial revolution의 의미로 가장 적절한 것은?", choices: ["조용한 소비자 캠페인", "폐기물을 줄이는 조용하지만 구조적인 산업 전환", "기계 소음 규제", "공장 폐쇄 운동", "광고 없는 마케팅"], answer: 1, explain: "요란하지 않지만 공급망 전체를 재구성하는 전환을 가리킨다." }
      ]
    },

    // ═════════════════════════════════════════════════
    // 확장 세트 B — 빈칸 추론 (추상 개념, 8문항 이상)
    // ═════════════════════════════════════════════════

    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nIn post-colonial literature, the act of writing in the colonizer's language is rarely a simple surrender; more often it is a way of ____________ that language from within.", choices: ["abandoning", "worshipping", "rewriting", "hiding", "translating"], answer: 2, explain: "지배자의 언어를 ‘내부로부터 다시 쓰는' 행위라는 문맥." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nMeta-learning is less about memorizing facts than about learning how one's own ____________ actually work.", choices: ["teachers", "parents", "learning processes", "classmates", "textbooks"], answer: 2, explain: "메타 학습은 자기 자신의 학습 과정을 이해하는 일." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nBiomimicry treats nature not as a warehouse of materials but as a vast ____________ that has been debugged by billions of years of selection.", choices: ["library of design", "empty storage", "unfinished draft", "silent audience", "blank page"], answer: 0, explain: "자연을 ‘디자인의 도서관'으로 보는 관점." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThe placebo effect reminds us that a treatment's power is never carried by the pill alone; it is also carried by the ____________ in which the pill is given.", choices: ["chemistry", "weather", "story", "color", "weight"], answer: 2, explain: "약을 둘러싼 ‘이야기(맥락)'가 효과의 일부를 전달한다." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA blockchain's promise of trustless exchange does not remove trust from the system; it merely ____________ it from people to protocols.", choices: ["deletes", "relocates", "duplicates", "forbids", "multiplies"], answer: 1, explain: "신뢰는 사라지는 것이 아니라 사람에서 프로토콜로 ‘이동'한다." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nDebates about gene therapy often collapse when we forget that editing a genome is not the same as ____________ a destiny.", choices: ["writing", "erasing", "selling", "dictating", "reading"], answer: 3, explain: "유전자 편집은 운명을 ‘지시/결정'하는 것과 다르다." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSleep research now treats the brain's nightly consolidation as a form of silent ____________, without which the day's learning would slowly dissolve.", choices: ["entertainment", "editing", "tourism", "payment", "advertising"], answer: 1, explain: "수면은 조용한 ‘편집' 작업이라는 비유." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSocial proof explains why, when in doubt, people often look not inward to their own reasoning but ____________ to what others are already doing.", choices: ["backward", "outward", "forward", "downward", "inward"], answer: 1, explain: "타인의 행동을 ‘바깥으로' 살피는 경향." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nKurzweil-style futurism assumes that exponential curves in technology will keep bending upward, but critics note that curves in the real world eventually ____________.", choices: ["disappear", "flatten", "reverse colors", "become musical", "change language"], answer: 1, explain: "지수 곡선도 현실에서는 결국 ‘평탄해진다'는 비판." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nArchaeology of everyday life is less interested in palaces than in the ____________ of broken cups, worn doorsteps, and discarded tools.", choices: ["royalty", "mundane traces", "legal records", "grand epics", "empty skies"], answer: 1, explain: "일상의 고고학은 ‘평범한 흔적'에 주목." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA history of cartography shows that maps are not transparent windows on the world; they are arguments drawn in ____________.", choices: ["silence", "lines and labels", "music", "weather", "numbers only"], answer: 1, explain: "지도는 ‘선과 이름'으로 그려진 주장." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nIn philosophy of time, the present is sometimes described less as a point than as a ____________ in which memory and anticipation briefly overlap.", choices: ["wall", "door", "window", "bridge", "tunnel"], answer: 3, explain: "현재는 기억과 예기가 만나는 ‘다리'로 비유." },

    // ═════════════════════════════════════════════════
    // 확장 세트 C — 어법 (분사·관계사·병렬·수 일치·도치, 8문항 이상)
    // ═════════════════════════════════════════════════

    // 어법 그룹 C1 — 분사
    {
      source: "창작 지문 · 어법 분사",
      passage:
        "Standing at the edge of the river, ① exhausted from the long walk, the hikers noticed a narrow path ② winding into the woods. The path, ③ covering with fallen leaves, seemed to promise shelter. One hiker, ④ hoping to reach a cabin before dark, urged the group forward. The others, ⑤ too tired to argue, followed.",
      items: [
        { type: "mc5", q: "밑줄 친 부분 중 어법상 틀린 것은?", choices: ["①", "②", "③", "④", "⑤"], answer: 2, explain: "길이 잎에 ‘덮인' 수동 관계이므로 ③ covering → covered." }
      ]
    },
    // 어법 그룹 C2 — 관계사
    {
      source: "창작 지문 · 어법 관계사",
      passage:
        "The scientist ① whose paper caused the stir ② has moved to a small college ③ where students rarely publish. The journal, ④ which editor resigned last spring, now accepts submissions from graduate students ⑤ who lack institutional support.",
      items: [
        { type: "mc5", q: "밑줄 친 부분 중 어법상 틀린 것은?", choices: ["①", "②", "③", "④", "⑤"], answer: 3, explain: "‘journal의 편집자'는 소유 관계이므로 ④ which → whose." }
      ]
    },
    // 어법 그룹 C3 — 병렬
    {
      source: "창작 지문 · 어법 병렬",
      passage:
        "A good mentor listens patiently, ① asks sharp questions, and ② offering feedback that is honest but kind. Mentees who ③ show up prepared, ④ take notes, and ⑤ act on advice grow far faster than those who do none of these.",
      items: [
        { type: "mc5", q: "밑줄 친 부분 중 어법상 틀린 것은?", choices: ["①", "②", "③", "④", "⑤"], answer: 1, explain: "병렬 구조(listens, asks, offers)이므로 ② offering → offers." }
      ]
    },
    // 어법 그룹 C4 — 수 일치
    {
      source: "창작 지문 · 어법 수 일치",
      passage:
        "The number of teenagers ① reporting poor sleep ② have risen sharply in the past decade. A number of researchers ③ believe that late-night screens ④ contribute to the trend, though the exact mechanism ⑤ is still debated.",
      items: [
        { type: "mc5", q: "밑줄 친 부분 중 어법상 틀린 것은?", choices: ["①", "②", "③", "④", "⑤"], answer: 1, explain: "‘The number of ~'는 단수이므로 ② have → has." }
      ]
    },
    // 어법 그룹 C5 — 도치
    {
      source: "창작 지문 · 어법 도치",
      passage:
        "Not until the streetlights came on ① the children realized how late it was. Rarely ② do they wander so far from home. ③ Seldom has a summer afternoon felt so long. ④ Little did they know that their parents ⑤ were already walking toward them.",
      items: [
        { type: "mc5", q: "밑줄 친 부분 중 어법상 틀린 것은?", choices: ["①", "②", "③", "④", "⑤"], answer: 0, explain: "부정어 도치가 필요하므로 ① → did the children realize." }
      ]
    },
    // 어법 단독
    { type: "mc5", q: "어법상 올바른 문장을 고르시오.", choices: ["Every one of the answers were wrong.", "Each of the answers were wrong.", "Every one of the answers was wrong.", "Every of the answers were wrong.", "Each of the answers are wrong."], answer: 2, explain: "‘Every one of ~' 주어는 단수." },
    { type: "mc5", q: "어법상 올바른 문장을 고르시오.", choices: ["She is one of the few people who knows the code.", "She is one of the few people who know the code.", "She is one of the few people whom knows the code.", "She is one of the few people which know the code.", "She is one of the few people whose knows the code."], answer: 1, explain: "선행사는 복수 people, 관계절은 who know." },
    { type: "mc5", q: "어법상 올바른 문장을 고르시오.", choices: ["If I had left earlier, I would catch the bus.", "If I have left earlier, I would have caught the bus.", "If I had left earlier, I would have caught the bus.", "If I left earlier, I would have caught the bus.", "If I leave earlier, I would caught the bus."], answer: 2, explain: "혼합 없는 과거 가정: had p.p. / would have p.p." },

    // ═════════════════════════════════════════════════
    // 확장 세트 D — 어휘 (다의어·문맥 추론, 6문항 이상)
    // ═════════════════════════════════════════════════

    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nThe reporter pressed the minister for a clearer answer.", choices: ["flattened", "urged firmly", "printed", "ironed", "crushed"], answer: 1, explain: "‘press (for)'은 집요하게 ‘요구/추궁하다'." },
    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nThe proposal will fly only if the cost is transparent.", choices: ["succeed", "escape", "ride an airplane", "hover", "explode"], answer: 0, explain: "‘fly'의 구어적 의미: 성공/통하다." },
    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nShe has a keen eye for weak arguments.", choices: ["sharp perception", "glass eye", "cold eye", "painful eye", "colored eye"], answer: 0, explain: "‘keen eye'는 예리한 ‘통찰력/안목'." },
    { type: "mc5", q: "다음 문장에서 문맥상 어색한 단어는?\n\nThe editor rejected the piece not because the argument was weak but because its opening paragraph buried the main claim beneath a pile of unrelated {anecdotes, metaphors, statistics, rectangles, warnings}.", choices: ["anecdotes", "metaphors", "statistics", "rectangles", "warnings"], answer: 3, explain: "문장 구조상 추상·서술적 요소가 와야 하므로 ‘rectangles'가 문맥 밖." },
    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nThe coach's remarks struck a chord with the exhausted team.", choices: ["made noise", "resonated emotionally", "hurt them", "bored them", "confused them"], answer: 1, explain: "‘strike a chord'는 공감을 얻다." },
    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nThe policy was framed as a win for workers, yet the fine print told another story.", choices: ["painting", "narrow border of a picture", "the detailed, easily overlooked terms", "margin of a page", "legal font"], answer: 2, explain: "‘fine print'는 간과되기 쉬운 세부 조항." },
    { type: "mc5", q: "다음 문장의 밑줄 친 단어의 의미로 가장 적절한 것은?\n\nAfter the scandal, the chairman finally came clean.", choices: ["bathed", "told the truth", "painted", "cleaned the office", "washed his car"], answer: 1, explain: "‘come clean'은 사실을 털어놓다." },

    // ═════════════════════════════════════════════════
    // 확장 세트 E — 글 순서, 문장 위치 (각 4문항)
    // ═════════════════════════════════════════════════

    // 글 순서 E1
    { type: "mc5", q: "다음 글의 흐름으로 자연스러운 순서를 고르시오.\n\n(A) However, the fastest routes on the map often bypass exactly the places where a city reveals itself most clearly.\n(B) A traveler arriving in a new city will often reach for a map.\n(C) Walking those slower streets, even once, changes how the whole city is later remembered.", choices: ["(A)-(B)-(C)", "(B)-(A)-(C)", "(B)-(C)-(A)", "(C)-(A)-(B)", "(A)-(C)-(B)"], answer: 1, explain: "도입(B) → 반전(However, A) → 결론(C)." },
    { type: "mc5", q: "다음 글의 흐름으로 자연스러운 순서를 고르시오.\n\n(A) The first result was unexpected; the slower group retained the vocabulary better after a week.\n(B) Two classes studied the same list of words.\n(C) One class reviewed quickly, the other worked slowly through each word.", choices: ["(B)-(A)-(C)", "(B)-(C)-(A)", "(A)-(B)-(C)", "(C)-(B)-(A)", "(A)-(C)-(B)"], answer: 1, explain: "도입(B) → 방법(C) → 결과(A)." },
    { type: "mc5", q: "다음 글의 흐름으로 자연스러운 순서를 고르시오.\n\n(A) What they found, however, was that most complaints concerned the tone of interactions rather than any single policy.\n(B) The committee was asked to review customer complaints.\n(C) This finding redirected attention from rule changes to staff training.", choices: ["(A)-(B)-(C)", "(B)-(A)-(C)", "(C)-(B)-(A)", "(B)-(C)-(A)", "(C)-(A)-(B)"], answer: 1, explain: "과제(B) → 발견(A) → 후속(C)." },
    { type: "mc5", q: "다음 글의 흐름으로 자연스러운 순서를 고르시오.\n\n(A) Only then did the library begin to function as a third place for the whole neighborhood.\n(B) For years the branch had been treated as little more than a warehouse of books.\n(C) A new director invited local groups to use the reading room for evening meetings.", choices: ["(B)-(A)-(C)", "(A)-(B)-(C)", "(B)-(C)-(A)", "(C)-(A)-(B)", "(A)-(C)-(B)"], answer: 2, explain: "과거(B) → 변화(C) → 결과(A)." },

    // 문장 위치 E2
    { type: "mc5", q: "다음 글에서 주어진 문장이 들어갈 가장 알맞은 곳은?\n\n<삽입 문장> But no matter how careful the camera, it cannot ask the witness a question.\n\nOral history, unlike documentary photography, survives on dialogue. ① A photograph can preserve a face forever. ② Its capacity to capture detail is unmatched. ③ A voice, by contrast, grows in the exchange between speaker and listener. ④ The historian's real craft lies in shaping that exchange. ⑤", choices: ["①", "②", "③", "④", "⑤"], answer: 2, explain: "‘카메라가 질문은 못 한다' 다음에 목소리(대화)의 대조 문장이 와야 하므로 ③." },
    { type: "mc5", q: "다음 글에서 주어진 문장이 들어갈 가장 알맞은 곳은?\n\n<삽입 문장> This hesitation is not weakness; it is the discipline the problem demands.\n\nGood editors read a draft twice before touching a word. ① The first reading is for the shape of the whole. ② The second is for the places where that shape fails. ③ Only after both passes do they begin to cut. ④ Writers unused to the habit often mistake the pause for indecision. ⑤", choices: ["①", "②", "③", "④", "⑤"], answer: 4, explain: "writer가 pause를 indecision으로 오해한다는 문장 뒤, 이는 규율이라는 반박이 와야 하므로 ⑤." },
    { type: "mc5", q: "다음 글에서 주어진 문장이 들어갈 가장 알맞은 곳은?\n\n<삽입 문장> The difference appeared most clearly in the third week, when the novices began to outperform their earlier selves.\n\nA training program can look identical on paper and still produce unequal outcomes. ① Two groups were given the same materials. ② Only one group was asked to explain each step aloud. ③ At first, the two groups progressed at similar rates. ④ By the end of the month, the explaining group was measurably ahead. ⑤", choices: ["①", "②", "③", "④", "⑤"], answer: 3, explain: "‘처음엔 비슷' → ‘3주차 차이' → ‘한 달 말엔 앞섬'의 흐름이므로 ④." },
    { type: "mc5", q: "다음 글에서 주어진 문장이 들어갈 가장 알맞은 곳은?\n\n<삽입 문장> Yet the deeper purpose of the ritual was never the meal itself.\n\nFamily dinners once structured the week. ① Members gathered at the same table at the same hour. ② The menu mattered less than the gathering. ③ Conversations that began with complaints about school often ended with unexpected disclosures. ④ Something like trust was rehearsed, one evening at a time. ⑤", choices: ["①", "②", "③", "④", "⑤"], answer: 1, explain: "‘meal 자체가 목적이 아니었다' 뒤에 메뉴보다 모임이 중요하다는 문장 연결이므로 ②." },

    // ═════════════════════════════════════════════════
    // 확장 세트 F — 무관한 문장, 요약문 (각 3문항)
    // ═════════════════════════════════════════════════

    // 무관한 문장 F1
    { type: "mc5", q: "다음 글에서 전체 흐름과 관계 없는 문장은?\n\nCircular economy thinking reshapes supply chains. ① Products are designed for disassembly. ② Reverse logistics moves worn goods back toward repair. ③ Business models shift from selling units to keeping units alive. ④ Coffee futures are traded on several global exchanges. ⑤ Success is measured in what does not end up as waste.", choices: ["①", "②", "③", "④", "⑤"], answer: 3, explain: "커피 선물 거래는 순환 경제 흐름과 무관." },
    { type: "mc5", q: "다음 글에서 전체 흐름과 관계 없는 문장은?\n\nPlacebo effects are shaped by context, not chemistry alone. ① The color of a pill affects its perceived strength. ② A warm clinician changes the outcome of the same prescription. ③ The price of a drug subtly alters reported relief. ④ Blue jeans became globally popular in the twentieth century. ⑤ Even knowing a pill is inert can reduce symptoms under certain framings.", choices: ["①", "②", "③", "④", "⑤"], answer: 3, explain: "청바지 유행은 위약 효과 논의와 무관." },
    { type: "mc5", q: "다음 글에서 전체 흐름과 관계 없는 문장은?\n\nSleep consolidates what daylight could not finish. ① Slow-wave stages stabilize newly learned facts. ② REM phases rework emotional memories. ③ A brief nap can restore afternoon performance. ④ The first commercial jet engine was developed in the 1930s. ⑤ Chronic sleep loss undoes much of the day's learning.", choices: ["①", "②", "③", "④", "⑤"], answer: 3, explain: "제트 엔진 역사는 수면 논의와 무관." },

    // 요약문 F2
    { type: "mc5", q: "다음 글의 내용을 한 문장으로 요약할 때 빈칸에 들어갈 말로 적절한 것은?\n\nA society that punishes whistleblowers eventually cuts itself off from the bad news it most needs; quiet rooms mistake silence for safety.\n\n<요약> Silencing dissent makes an organization feel safer but actually leaves it ____________ the information it needs most.", choices: ["overwhelmed by", "cut off from", "surrounded by", "amused by", "indifferent to"], answer: 1, explain: "비판을 막으면 필요한 정보로부터 ‘차단'된다." },
    { type: "mc5", q: "다음 글의 내용을 한 문장으로 요약할 때 빈칸에 들어갈 말로 적절한 것은?\n\nAlgorithmic fairness depends on data, deployment context, and human oversight, not on code alone.\n\n<요약> Fairness in algorithms is best seen as a property of the ____________ rather than of the code itself.", choices: ["programmer", "company logo", "whole system", "user interface", "advertising"], answer: 2, explain: "공정성은 ‘시스템 전체'의 속성." },
    { type: "mc5", q: "다음 글의 내용을 한 문장으로 요약할 때 빈칸에 들어갈 말로 적절한 것은?\n\nWalking a slower street in a new city changes how the whole city is later remembered.\n\n<요약> The way a city is remembered depends partly on whether a traveler chose ____________ over speed.", choices: ["maps", "slowness", "shopping", "photographs", "crowds"], answer: 1, explain: "‘느림'을 속도보다 택했는지가 핵심." },

    // ═════════════════════════════════════════════════
    // 확장 세트 G — 단독 문제 보강 (미래주의·생명윤리·고지도학·철학 등)
    // ═════════════════════════════════════════════════

    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nEarly maps were never mere records; they were also claims. A cartographer who drew a disputed coast as belonging to one empire made it easier for that claim to be taken for granted by the next generation.", choices: ["지도의 기술 발전", "지도는 중립적 기록이다", "지도는 주장과 권력의 도구로 기능한다", "지도는 예술과 무관하다", "국경은 자연적으로 정해진다"], answer: 2, explain: "지도의 수행성·권력성에 대한 주제." },
    { type: "mc5", q: "다음 글의 제목으로 가장 적절한 것은?\n\nDigital currencies replace trust in strangers with trust in code; yet code, too, must be written, maintained, and interpreted by fallible humans.", choices: ["Code Has No Humans", "The New Trust: From People to Fallible Code", "Blockchains Are Flawless", "Money Without Writers", "Trust Is Obsolete"], answer: 1, explain: "‘사람에서 오류 가능한 코드로' 신뢰 이전." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nGene therapy forces us to separate two questions that are easily confused: what is technically possible and what is ____________ in a just society.", choices: ["cheap", "permissible", "beautiful", "fast", "popular"], answer: 1, explain: "가능성과 ‘허용 가능성'의 구분." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nTime, for the philosopher, is not a river we float along but a grammar through which we tell ourselves where we have been and where we are going.", choices: ["시간은 강물과 같다.", "시간은 우리가 삶을 서술하는 ‘문법'에 가깝다.", "문법은 시간과 무관하다.", "시간은 미래만을 가리킨다.", "철학은 시간을 다루지 않는다."], answer: 1, explain: "시간을 ‘서술의 문법'으로 보는 관점." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nArchaeologists of the everyday argue that the life of a people is often better read in its worn doorsteps than in its ____________.", choices: ["broken cups", "royal tombs", "shopping lists", "school walls", "market floors"], answer: 1, explain: "일상 vs. 왕의 무덤(royal tombs)의 대비." },
    { type: "mc5", q: "다음 글의 제목으로 가장 적절한 것은?\n\nPost-colonial writers often bend English until it carries meanings it was never taught in a textbook.", choices: ["English, Unchanged", "Bending the Borrowed Tongue", "Textbook English Wins", "The End of Translation", "Grammar Over Meaning"], answer: 1, explain: "빌려온 언어를 ‘구부려' 쓰는 후기식민 문학." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA society obsessed with exponential forecasts sometimes forgets that not every curve ____________ forever.", choices: ["bends upward", "stays flat", "disappears", "sings", "hides"], answer: 0, explain: "모든 곡선이 ‘영원히 위로 꺾이지'는 않는다." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nBiomimicry is not about copying leaves or wings but about asking what problem the leaf or wing was solving, and whether ours is the same.", choices: ["자연의 형태를 그대로 복사해야 한다.", "생체 모방은 자연이 해결한 ‘문제'를 묻는 일이다.", "잎과 날개는 쓸모가 없다.", "문제는 해결될 수 없다.", "공학은 자연과 무관하다."], answer: 1, explain: "문제 해결의 관점에서 자연을 읽는다는 요지." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nCognitive load theory does not ask teachers to say less; it asks them to design so that every word, image, and pause earns its place in the learner's working memory.", choices: ["교사는 말을 더 많이 해야 한다.", "설명의 양이 아니라 설계가 작업 기억을 보호한다.", "그림은 학습에 방해가 된다.", "침묵은 학습을 해친다.", "작업 기억은 무한하다."], answer: 1, explain: "양이 아니라 설계가 핵심이라는 주제." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nThe ethics of a new technology, like the ethics of medicine, should probably be asked ____________ the tool is put into a hand that will use it every day.", choices: ["only long after", "never when", "before", "instead of when", "regardless of whether"], answer: 2, explain: "기술 윤리는 사용 ‘이전'에 물어야 한다." },
    { type: "mc5", q: "다음 글의 요지로 가장 적절한 것은?\n\nDark tourism can either transmit memory or flatten grief, and which of these happens depends far less on the site itself than on how the visit is designed.", choices: ["다크 투어리즘은 언제나 기억을 전수한다.", "현장보다 ‘방문의 설계'가 결과를 가른다.", "슬픔은 관광으로 해결된다.", "방문은 짧을수록 좋다.", "현장은 선택되지 않는다."], answer: 1, explain: "현장보다 설계가 관건." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nA city that buries archaeology under parking lots may save time this decade, but it risks losing the ____________ through which later generations could have read their own past.", choices: ["traffic", "menus", "traces", "billboards", "contracts"], answer: 2, explain: "후대가 과거를 읽을 ‘흔적'을 잃는다." },
    { type: "mc5", q: "다음 글의 제목으로 가장 적절한 것은?\n\nThe placebo effect, long dismissed as a nuisance in drug trials, is now studied as a window onto the context-sensitive machinery of healing.", choices: ["Placebos Are Useless", "From Nuisance to Window: Rethinking the Placebo", "Drugs Without Pills", "Healing Has No Context", "The End of Clinical Trials"], answer: 1, explain: "위약을 ‘성가심'에서 ‘창'으로 재평가." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nBlockchain advocates often speak of removing intermediaries, but a cooler look shows that the technology ____________ intermediaries rather than abolishing them.", choices: ["multiplies", "replaces and hides", "ignores", "fires", "paints"], answer: 1, explain: "중개자를 ‘대체·은폐'할 뿐 완전히 없애지 않는다." },
    { type: "mc5", q: "다음 글의 주제로 가장 적절한 것은?\n\nMeta-learning turns study itself into an object of study, asking not only what we know but how our knowing came about.", choices: ["학습은 객체화될 수 없다.", "메타 학습은 ‘앎의 과정'을 성찰 대상으로 삼는다.", "지식은 과정과 무관하다.", "교사만이 메타 학습을 한다.", "메타 학습은 시험 점수만을 다룬다."], answer: 1, explain: "‘앎의 과정'에 대한 학습." },
    { type: "mc5", q: "빈칸에 들어갈 말로 가장 적절한 것은?\n\nSocial proof can accelerate good behavior and bad behavior equally; the crowd is a ____________ , not a compass.", choices: ["telescope", "mirror", "microscope", "calendar", "clock"], answer: 1, explain: "군중은 ‘거울'일 뿐 나침반이 아니다." }

  ];
})();
