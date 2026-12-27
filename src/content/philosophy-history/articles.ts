import type { Article } from "../types";

export const philosophyHistoryArticles: Article[] = [
  {
    slug: "ancient-mediterranean-inquiry-virtue-and-control",
    title: "좋은 삶을 누가 판단하는가: 고대 지중해의 문답·덕·통제",
    subcategory: "philosophy-history-ancient-mediterranean",
    sections: [
      { id: "overview", title: "1. 좋은 삶, 정답 목록보다 자기 이유를 검사하는 일" },
      { id: "black-box", title: "2. 질문·성품·공동체·통제, 네 갈래" },
      { id: "case", title: "3. 10시간의 계획과 경기 결과는 왜 따로 적을까" },
      { id: "picture", title: "4. 아테네의 문답에서 제국 시대의 생활 훈련까지" },
      { id: "need", title: "5. 이름만 외운 연표로는 안 보이는 논쟁의 이유" },
      { id: "names", title: "6. 문답 검사·덕의 습관·통제 구분" },
      { id: "mechanism", title: "7. 믿음을 묻고 행동을 고른 뒤 결과를 다시 읽는다" },
      { id: "source", title: "8. MIT 과정은 플라톤에서 뒤부아·보부아르까지 질문과 시대 변화를 함께 읽는다" },
      { id: "comparison", title: "9. 소크라테스에서 스토아까지, 고대 윤리는 하나의 덕 이론이 아니다" },
      { id: "limits", title: "10. 그리스 철학을 서양 전체의 시작이나 보편 이성의 단일 원천으로 삼지 않는다" },
    ],
    component: () => import("@/pages/articles/philosophy-history/ancient-mediterranean-inquiry-virtue-and-control"),
  },
  {
    slug: "warring-states-china-care-ritual-and-standards",
    title: "전쟁을 줄일 기준은 무엇인가: 전국시대 중국의 겸애·예·법",
    subcategory: "philosophy-history-warring-states",
    sections: [
      { id: "overview", title: "1. 예산 100을 둘러싼 전국시대의 논쟁" },
      { id: "black-box", title: "2. 같은 평화를 원해도 셈이 갈리는 이유" },
      { id: "case", title: "3. 군비 50과 의례 20을 줄이면 구제비는 얼마나 늘까" },
      { id: "picture", title: "4. 서로 비판하고 빌려 쓴 논쟁망" },
      { id: "need", title: "5. 겸애는 누구나 똑같이 좋아하라는 말일까?" },
      { id: "names", title: "6. 겸애, 의례 수양, 행정 표준" },
      { id: "mechanism", title: "7. 결과와 행동과 권력, 세 장부의 검사" },
      { id: "source", title: "8. Stanford 개관이 그리는 묵가의 폭" },
      { id: "comparison", title: "9. 법 하나로는 모자란 ‘법가’라는 이름" },
      { id: "limits", title: "10. 현대의 좌우와 법치로 곧장 옮길 수 없는 까닭" },
    ],
    component: () => import("@/pages/articles/philosophy-history/warring-states-china-care-ritual-and-standards"),
  },
  {
    slug: "classical-india-pramana-self-and-liberation",
    title: "무엇이 지식이 되는가: 고전 인도의 프라마나·자아·해탈 논쟁",
    subcategory: "philosophy-history-classical-india",
    sections: [
      { id: "overview", title: "1. ‘내일 시장이 열린다’, 무엇을 보고 믿을까" },
      { id: "black-box", title: "2. 인식 사건에서 삶의 목표까지, 네 가지 구분" },
      { id: "case", title: "3. 기록은 넷인데 통로도 넷일까" },
      { id: "picture", title: "4. 서로 비판하며 정교해진 학파들" },
      { id: "need", title: "5. 직접 봤다는 말로 검사가 끝나지 않는 이유" },
      { id: "names", title: "6. 프라마나, 그리고 네 통로와 두 통로" },
      { id: "mechanism", title: "7. 행동하기 전에 통로별 실패 찾기" },
      { id: "source", title: "8. Stanford 개관이 보는 거의 스무 세기의 논쟁" },
      { id: "comparison", title: "9. 디그나가와 다르마키르티가 바꾼 방향" },
      { id: "limits", title: "10. 여섯 정통 학파 목록이나 종교적 신비로 줄이지 않기" },
    ],
    component: () => import("@/pages/articles/philosophy-history/classical-india-pramana-self-and-liberation"),
  },
  {
    slug: "islamic-philosophy-translation-illumination-and-being",
    title: "번역은 끝이 아니라 새 논쟁의 시작이었다: 이슬람 철학의 존재·빛·종합",
    subcategory: "philosophy-history-islamic",
    sections: [
      { id: "overview", title: "1. 번역된 책 한 권에서 시작되는 새 질문" },
      { id: "black-box", title: "2. 번역·논증·직관·경전 해석, 네 가지 지식 작업" },
      { id: "case", title: "3. 8~10세기·11세기·12세기·17세기의 네 정거장" },
      { id: "picture", title: "4. 바그다드에서 라틴 서방과 이스파한까지 뻗은 갈래" },
      { id: "need", title: "5. 알가잘리 이후 철학은 끝났을까?" },
      { id: "names", title: "6. 번역·주석 사슬, 조명적 앎, 존재의 우위" },
      { id: "mechanism", title: "7. 한 개념은 어떻게 번역되고 반박되고 다시 종합될까?" },
      { id: "source", title: "8. 아랍어 철학이 바꾼 라틴 서방의 거의 모든 분야" },
      { id: "comparison", title: "9. 수흐라와르디와 물라 사드라가 다시 그린 논증과 직관의 경계" },
      { id: "limits", title: "10. 한 종교·한 언어·한 문명 블록이 아닌 이슬람 철학" },
    ],
    component: () => import("@/pages/articles/philosophy-history/islamic-philosophy-translation-illumination-and-being"),
  },
  {
    slug: "early-modern-europe-doubt-experience-and-causality",
    title: "확실성에서 경험의 조건까지: 근대 유럽의 의심·인과·마음",
    subcategory: "philosophy-history-early-modern",
    sections: [
      { id: "overview", title: "1. 당구공이 열 번 움직였어도 열한 번째 원인을 눈으로 본 것은 아니다" },
      { id: "black-box", title: "2. 의심·경험·습관·경험의 조건 나누기" },
      { id: "case", title: "3. 관찰 10회와 11번째 예측 사이의 빈칸" },
      { id: "picture", title: "4. 종교전쟁·인쇄·실험과 기계론이 바꾼 지식의 무대" },
      { id: "need", title: "5. 몸과 마음을 나누면 둘은 어떻게 작용할까" },
      { id: "names", title: "6. 방법적 의심·인과 습관·선험적 인과 범주라는 이름" },
      { id: "mechanism", title: "7. 같은 10회 기록에 던지는 데카르트·흄·칸트의 질문" },
      { id: "source", title: "8. 정전과 동시대 비판자를 함께 읽는 MIT 과정" },
      { id: "comparison", title: "9. 흄이 흔든 인과를 칸트가 그대로 되돌린 것은 아니다" },
      { id: "limits", title: "10. 합리론 대 경험론 두 편으로 근대 철학 전체를 나누지 않는다" },
    ],
    component: () => import("@/pages/articles/philosophy-history/early-modern-europe-doubt-experience-and-causality"),
  },
  {
    slug: "colonial-modernity-race-and-decolonization",
    title: "식민 질서는 사람의 자기 인식까지 바꾼다: 뒤부아·파농과 탈식민 철학",
    subcategory: "philosophy-history-colonial-modernity",
    sections: [
      { id: "overview", title: "1. 같은 지원서 100장, 기준을 누가 만들었느냐에 따라 다르게 읽힌다" },
      { id: "black-box", title: "2. 제도·타인의 시선·자기 이해·집단 행동" },
      { id: "case", title: "3. 100명 중 40명의 준비 조건을 지우면 같은 시험도 다른 비용을 숨긴다" },
      { id: "picture", title: "4. 노예제 폐지 뒤의 인종 질서와 식민 통치, 달라진 철학의 대상" },
      { id: "need", title: "5. 억압의 경험을 개인의 낮은 자존감으로 치료하면 제도가 남는다" },
      { id: "names", title: "6. 이중의식·식민 주체 형성·탈식민 실천, 세 이름" },
      { id: "mechanism", title: "7. 지원서에서 만들어진 시선이 다시 제도로 돌아가는 길" },
      { id: "source", title: "8. 뒤부아의 이중의식은 타고난 분열이 아니라 억압적 환경에서 생긴다" },
      { id: "comparison", title: "9. 파농이 보는 독립 뒤: 식민 폭력은 정치와 문화에 남는다" },
      { id: "limits", title: "10. 뒤부아와 파농은 모든 흑인·식민 경험의 한 목소리가 아니다" },
    ],
    component: () => import("@/pages/articles/philosophy-history/colonial-modernity-race-and-decolonization"),
  },
  {
    slug: "medieval-translation-reason-and-revelation",
    title: "중세의 책은 여러 방향으로 이동했다: 번역·문답·이성과 계시",
    subcategory: "philosophy-history-medieval",
    sections: [
      {
        id: "overview",
        title: "1. 네 언어의 책상에 놓인 같은 질문",
      },
      { id: "black-box", title: "2. 원문·번역·권위·논증, 네 층" },
      {
        id: "case",
        title: "3. 세 번 옮겨진 질문, 네 개의 기록",
      },
      {
        id: "picture",
        title:
          "4. 한 줄의 전달선이 아니라 서로 읽는 그물",
      },
      {
        id: "need",
        title:
          "5. 이성 대 계시, 두 진영이면 충분할까",
      },
      {
        id: "names",
        title: "6. 번역·주석망, 스콜라식 문답, 부정 신학",
      },
      {
        id: "mechanism",
        title: "7. ‘세계의 시작’을 둘러싼 질문·반론·답변·경계",
      },
      {
        id: "source",
        title:
          "8. 네 언어 전통과 되돌아간 번역",
      },
      {
        id: "comparison",
        title:
          "9. 마이모니데스: 율법과 철학, 남겨 둔 한계",
      },
      {
        id: "limits",
        title:
          "10. 라틴 기독교사도, 세 종교의 조화담도 아니다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/medieval-translation-reason-and-revelation"),
  },
  {
    slug: "song-ming-confucianism-pattern-heartmind-and-action",
    title: "안다는 것은 언제 행동이 되는가: 송명 유학의 이치·마음·지행합일",
    subcategory: "philosophy-history-song-ming",
    sections: [
      {
        id: "overview",
        title:
          "1. 곡물 100자루에서 썩은 자루를 찾는 일, 앎과 행동의 문제",
      },
      {
        id: "black-box",
        title: "2. 이치·구체적 기운·마음·실천, 네 층",
      },
      {
        id: "case",
        title: "3. 10자루의 표본과 100자루의 책임은 같은 숫자가 아니다",
      },
      {
        id: "picture",
        title: "4. 불교·도가와의 논쟁에서 과거시험의 정전까지",
      },
      {
        id: "need",
        title:
          "5. 격물, 바깥 사물 수집이나 마음속 직감 하나로는 모자란다",
      },
      {
        id: "names",
        title: "6. 이치와 기·격물궁리·지행합일이라는 이름",
      },
      {
        id: "mechanism",
        title: "7. 발견·욕망 검사·행동·되돌아보기, 한 바퀴",
      },
      {
        id: "source",
        title:
          "8. 개관 속의 주희와 왕양명, 한 전통 안의 경쟁자",
      },
      {
        id: "comparison",
        title: "9. 왕양명의 도덕적 앎, 행동을 일으키는 마음의 능력",
      },
      {
        id: "limits",
        title:
          "10. 성리학은 동아시아 전체의 고정 질서도 복종 윤리도 아니다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/song-ming-confucianism-pattern-heartmind-and-action"),
  },
  {
    slug: "early-modern-india-new-nyaya-analysis-and-language",
    title: "모호한 문장을 관계 지도로 바꾸다: 초기 근대 인도의 새 나이야",
    subcategory: "philosophy-history-new-nyaya",
    sections: [
      {
        id: "overview",
        title:
          "1. ‘연못 옆 나무의 땅’이라는 말은 경계를 하나도 확정하지 못한다",
      },
      { id: "black-box", title: "2. 대상·한정자·관계·인식 경로를 연다" },
      {
        id: "case",
        title: "3. 땅 네 구획과 표식 세 개를 관계 문장으로 다시 쓴다",
      },
      {
        id: "picture",
        title: "4. 강게샤에서 라구나타·가다다라까지 분석 언어가 정교해진다",
      },
      {
        id: "need",
        title: "5. 분석이라는 이름을 20세기 영미 철학의 전유물로 두지 않는다",
      },
      {
        id: "names",
        title: "6. 새 나이야·한정 관계·인식 사건 분석에 이름을 붙인다",
      },
      {
        id: "mechanism",
        title: "7. 후보를 좁히고 권리 종류를 붙인 뒤 증거 실패를 다시 찾는다",
      },
      {
        id: "source",
        title:
          "8. 초기 근대 인도 분석 철학은 네 세기 동안 여러 분야에 쓰였다",
      },
      {
        id: "comparison",
        title:
          "9. 분석은 쪼개기만이 아니라 숨은 관계와 전제를 드러내는 여러 방법이다",
      },
      {
        id: "limits",
        title:
          "10. 새 나이야를 인도 전체나 현대 기호논리의 옛 이름으로 만들지 않는다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/early-modern-india-new-nyaya-analysis-and-language"),
  },
  {
    slug: "modern-methods-pragmatism-analysis-and-phenomenology",
    title: "고장 난 가로등을 세 번 묻다: 프래그머티즘·분석·현상학",
    subcategory: "philosophy-history-modern-methods",
    sections: [
      {
        id: "overview",
        title:
          "1. 고장 난 가로등 하나를 세 가지로 묻는다",
      },
      { id: "black-box", title: "2. 결과·개념·경험·역사, 네 층" },
      {
        id: "case",
        title: "3. 민원 10건과 세 번의 개입",
      },
      {
        id: "picture",
        title:
          "4. 1870년대 프래그머티즘에서 여러 20세기 분석 방법으로",
      },
      {
        id: "need",
        title:
          "5. 분석 대 대륙이라는 두 상자가 가리는 것",
      },
      {
        id: "names",
        title: "6. 프래그머틱 격률·개념 분석·현상학적 기술",
      },
      {
        id: "mechanism",
        title:
          "7. 원인을 시험하고 기준을 고친 뒤, 빠진 경험은?",
      },
      {
        id: "source",
        title: "8. 프래그머티즘에서 앎과 행위",
      },
      {
        id: "comparison",
        title:
          "9. 똑같이 ‘분석’해도 무엇을 보존할까",
      },
      {
        id: "limits",
        title:
          "10. 세 방법은 서구 철학 전체도, 현대화의 잣대도 아니다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology"),
  },
  {
    slug: "feminist-philosophy-standpoint-care-and-intersectionality",
    title: "누구의 경험이 보편에서 빠졌는가: 입장·돌봄·교차성의 철학",
    subcategory: "philosophy-history-feminist",
    sections: [
      {
        id: "overview",
        title:
          "1. 승진율 두 개로는 보이지 않는 경험",
      },
      {
        id: "black-box",
        title: "2. 승진 결과 뒤에서 열어 볼 네 조건",
      },
      {
        id: "case",
        title: "3. 20%와 30%라는 평균 아래를 다시 열면",
      },
      {
        id: "picture",
        title:
          "4. 권리 요구에서 넓어진 철학의 범위",
      },
      {
        id: "need",
        title: "5. 주변 위치라고 저절로 더 참인 것은 아니다",
      },
      {
        id: "names",
        title: "6. 입장 인식론·돌봄 윤리·교차성, 세 이름",
      },
      {
        id: "mechanism",
        title:
          "7. 장부에 빠진 노동·교차 집단·결정 권한 넣기",
      },
      {
        id: "source",
        title:
          "8. 여성을 더하는 데서 멈추지 않는 철학",
      },
      {
        id: "comparison",
        title:
          "9. 단일 축의 법과 통계가 놓친 흑인 여성",
      },
      {
        id: "limits",
        title:
          "10. 서구 여성의 역사 하나도, 만능 틀도 아니다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality"),
  },
  {
    slug: "indigenous-land-and-latin-american-liberation",
    title:
      "빈 땅이라는 지도는 무엇을 지우는가: 원주민의 땅과 라틴아메리카 해방 철학",
    subcategory: "philosophy-history-indigenous-latin",
    sections: [
      {
        id: "overview",
        title:
          "1. 빈 땅이라 적힌 100헥타르는 정말 비어 있을까",
      },
      { id: "black-box", title: "2. 지도·관계·권한·지식, 네 층" },
      {
        id: "case",
        title: "3. 60·20·20을 더하면 깨지는 ‘빈 땅 100’",
      },
      {
        id: "picture",
        title:
          "4. 정복이 땅에 붙인 이름부터 해방 철학까지",
      },
      {
        id: "need",
        title:
          "5. ‘자연 친화적 지혜’라는 칭찬이 지우는 것",
      },
      {
        id: "names",
        title: "6. 땅에 근거한 규범, 식민적 지움, 해방 철학",
      },
      {
        id: "mechanism",
        title: "7. 개발 지도 위에 계절·법·동의 기록 겹치기",
      },
      {
        id: "source",
        title: "8. 계속되는 구조로서의 정착 식민주의",
      },
      {
        id: "comparison",
        title:
          "9. 보편을 말해 온 자리를 묻는 해방 철학",
      },
      {
        id: "limits",
        title:
          "10. 지역 이름이 같아도 하나의 사상은 아니다",
      },
    ],
    component: () =>
      import("@/pages/articles/philosophy-history/indigenous-land-and-latin-american-liberation"),
  },
  {
    slug: "german-idealism-self-consciousness-recognition-and-history",
    title: "독일 관념론이 물은 경험·행위·인정의 조건",
    subcategory: "philosophy-history-german-idealism",
    sections: [
      { id: "overview", title: "1. 책상 하나, 혼자 자유롭다는 말만으로는" },
      { id: "black-box", title: "2. 네 갈래 물음: 경험의 조건·자기 활동·자연·상호 인정" },
      { id: "case", title: "3. 60 대 0과 30 대 30은 무엇이 다를까" },
      { id: "picture", title: "4. 칸트 뒤 25년, 하나의 답으로 곧장 가지 않은 논쟁" },
      { id: "need", title: "5. ‘모든 것은 생각이다’로 줄이면 사라지는 것" },
      { id: "names", title: "6. 초월론적 조건·자기 활동·상호 인정이라는 이름" },
      { id: "mechanism", title: "7. 주장에서 충돌, 규칙 수정, 제도화까지" },
      { id: "source", title: "8. 마음을 수동적 그릇보다 활동으로 본 관념론" },
      { id: "comparison", title: "9. 피히테의 자유에는 왜 다른 주체의 부름이 필요할까" },
      { id: "limits", title: "10. 유럽의 역사를 자유의 완성으로 읽어도 될까" },
    ],
    component: () => import("@/pages/articles/philosophy-history/german-idealism-self-consciousness-recognition-and-history"),
  },
  {
    slug: "existentialism-facticity-freedom-and-bad-faith",
    title: "실존주의는 주어진 조건 안에서 선택하고 책임지는 삶을 묻는다",
    subcategory: "philosophy-history-existentialism",
    sections: [
      { id: "overview", title: "1. 하루 24시간 가운데 실제로 고를 수 있는 2시간" },
      { id: "black-box", title: "2. 주어진 조건·가능성·선택·타인의 자유를 나눠 보기" },
      { id: "case", title: "3. 고정된 22시간과 바꿀 수 있는 2시간은 같은 자유일까?" },
      { id: "picture", title: "4. 불안·부조리·전쟁과 억압은 같은 철학 한 줄이 아니다" },
      { id: "need", title: "5. 자유를 개인 탓으로 바꾸면 억압의 조건을 놓친다" },
      { id: "names", title: "6. 사실성·초월·나쁜 믿음이라는 이름" },
      { id: "mechanism", title: "7. 시간표 확인에서 책임까지 한 바퀴" },
      { id: "source", title: "8. 사실성과 초월 사이의 긴장" },
      { id: "comparison", title: "9. 보부아르: 자기 자유와 타인의 자유" },
      { id: "limits", title: "10. 실존주의는 우울한 개인주의도 자기계발 문구도 아니다" },
    ],
    component: () => import("@/pages/articles/philosophy-history/existentialism-facticity-freedom-and-bad-faith"),
  },
  {
    slug: "hermeneutics-part-whole-prejudice-and-understanding",
    title: "문장과 전체, 과거와 현재가 서로를 고치는 해석학",
    subcategory: "philosophy-history-hermeneutics",
    sections: [
      { id: "overview", title: "1. ‘내일 회의 그대로’, 세 단어만으로는 뜻이 정해지지 않는다" },
      { id: "black-box", title: "2. 문장, 대화 전체, 독자의 예상, 새 질문" },
      { id: "case", title: "3. 세 단어와 앞뒤 여섯 메시지를 두 번 읽기" },
      { id: "picture", title: "4. 저자의 마음 복원에서 역사적 대화까지" },
      { id: "need", title: "5. 선이해를 인정하면 아무 해석이나 맞는 걸까?" },
      { id: "names", title: "6. 해석학적 순환, 선이해, 지평 융합" },
      { id: "mechanism", title: "7. 첫 가정부터 재해석까지 적어 두기" },
      { id: "source", title: "8. 학술 개관에서 확인하는 해석학의 넓어진 범위" },
      { id: "comparison", title: "9. 지평이 융합하면 익숙한 것도 낯선 것도 바뀐다" },
      { id: "limits", title: "10. 대화를 말할수록 살펴야 할 침묵과 물질 조건" },
    ],
    component: () => import("@/pages/articles/philosophy-history/hermeneutics-part-whole-prejudice-and-understanding"),
  },
  {
    slug: "critical-theory-immanent-critique-ideology-and-emancipation",
    title: "비판이론은 사회의 약속과 실제 제도의 어긋남에서 시작한다",
    subcategory: "philosophy-history-critical-theory",
    sections: [
      { id: "overview", title: "1. 네 사람이 빠진 ‘모두의 보너스’" },
      { id: "black-box", title: "2. 약속·제도·생각·바꿀 힘, 네 갈래" },
      { id: "case", title: "3. 예산 100을 열 명과 여섯 명에게 나누면" },
      { id: "picture", title: "4. 프랑크푸르트학파는 한 세대의 한 이론이 아니다" },
      { id: "need", title: "5. 당연해 보이는 규칙도 제도의 결과일 수 있다" },
      { id: "names", title: "6. 내재적 비판·이데올로기 비판·도구적 이성" },
      { id: "mechanism", title: "7. 약속 확인에서 공동 수정까지" },
      { id: "source", title: "8. 사회 안의 약속과 모순에서 찾는 규범" },
      { id: "comparison", title: "9. 헤겔의 자유·소외·인정이 다시 쓰인 길" },
      { id: "limits", title: "10. 해방의 이론도 받아야 하는 검사" },
    ],
    component: () => import("@/pages/articles/philosophy-history/critical-theory-immanent-critique-ideology-and-emancipation"),
  },
  {
    slug: "logical-empiricism-observation-confirmation-and-theory-language",
    title: "논리경험주의의 물음: 문장은 어떤 관찰과 추론으로 시험되는가",
    subcategory: "philosophy-history-logical-empiricism",
    sections: [
      { id: "overview", title: "1. 센서 열 번 중 여덟 번이 맞아도 법칙은 끝난 게 아니다" },
      { id: "black-box", title: "2. 관찰 기록·시험할 주장·보조 가정·추론 규칙" },
      { id: "case", title: "3. 적중 8회와 실패 2회, 보정 전후" },
      { id: "picture", title: "4. 빈 학단 안의 갈림: 관찰 문장과 과학 통일" },
      { id: "need", title: "5. 다 검증할 수 없는 법칙도 과학은 쓴다" },
      { id: "names", title: "6. 관찰 문장·확인·이론 언어" },
      { id: "mechanism", title: "7. 문장을 쓰고 예측한 뒤, 어긋난 곳 찾기" },
      { id: "source", title: "8. 엄격한 검증주의 하나보다 넓었던 연구 운동" },
      { id: "comparison", title: "9. 20세기의 두 진단 도구, 형식언어와 일상언어" },
      { id: "limits", title: "10. 장비·언어·공동체의 규칙을 거친 관찰" },
    ],
    component: () => import("@/pages/articles/philosophy-history/logical-empiricism-observation-confirmation-and-theory-language"),
  },
  {
    slug: "ordinary-language-use-context-and-speech-acts",
    title: "일상언어철학은 단어 뜻보다 사람들이 그 말로 무엇을 하는지 본다",
    subcategory: "philosophy-history-ordinary-language",
    sections: [
      { id: "overview", title: "1. ‘내일 할게’라는 같은 말이 약속·예측·거절이 된다" },
      { id: "black-box", title: "2. 문장 내용, 말의 힘, 상황 조건, 뒤따른 효과" },
      { id: "case", title: "3. 같은 한 문장을 세 상황에 놓고 생긴 의무 세기" },
      { id: "picture", title: "4. Cambridge와 Oxford의 일상언어 작업은 서로 다른 문제를 다뤘다" },
      { id: "need", title: "5. 사전 뜻 하나로는 설명할 수 없는 의무와 실패" },
      { id: "names", title: "6. 쓰임과 문맥·발화행위·적정 조건이라는 이름" },
      { id: "mechanism", title: "7. 같은 문장의 내용·힘·조건·효과를 네 줄로 추적하기" },
      { id: "source", title: "8. Austin에게 일상언어는 철학의 마지막 판결보다 정밀한 첫 자료였다" },
      { id: "comparison", title: "9. 발화행위는 같은 내용을 약속·질문·명령으로 바꾼다" },
      { id: "limits", title: "10. 누가 말할 권리를 인정받는지도 언어 사용의 일부다" },
    ],
    component: () => import("@/pages/articles/philosophy-history/ordinary-language-use-context-and-speech-acts"),
  },
];
