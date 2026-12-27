import type { CategoryBook } from "./types";

/**
 * 철학 대분류를 한 권역으로 묶어 reasoning에서 연다.
 * 기초는 domains의 분류 순서, 나머지는 category-reading-paths의 세 경로를 따른다.
 * 철학사 마지막 부는 18세기 말로 돌아가 유럽의 논쟁을 다시 읽는다.
 */
export const PHILOSOPHY_BOOK: CategoryBook = {
  category: "reasoning",
  title: "철학 목차",
  description:
    "‘내일 할게’라는 말은 언제 약속이 될까? 한마디에 담긴 주장을 가려내는 법을 익히고, 생활 속 사례와 여러 시대의 논쟁에 대입한다.",
  goals: [
    { goal: "그럴듯한 말에서 빈틈을 찾고 싶다", volume: "ph-foundations" },
    { goal: "생활 속 고민을 두고 여러 답을 견줘 보고 싶다", volume: "ph-debates" },
    { goal: "서로 다른 시대와 지역의 논쟁을 견줘 보고 싶다", volume: "ph-history" },
  ],
  volumes: [
    {
      id: "ph-foundations",
      title: "기초",
      question: "참인 말이라도 그 말을 믿고 행동해도 될까?",
      howToRead: [
        "카드를 받는 가게라면 전자제품을 팔까? 1장에서 이런 추론을 무너뜨리는 가게를 한 곳만 찾아보자.",
        "2장에서는 남에게 미칠 피해까지 따지고, 3장에서는 관찰만으로 어디까지 말할 수 있는지 살핀다.",
      ],
      guides: [
        {
          kind: "article",
          route: "reasoning/argument-and-counterexample",
          label: "카드 결제로 가게의 업종을 맞힐 수 있을까?",
        },
      ],
      parts: [
        {
          id: "ph-grounds",
          title: "판단의 근거",
          summary: "가게의 업종을 짐작할 때 쓰던 방법으로 행동의 이유와 과학적 설명까지 살핀다.",
          chapters: [
            {
              id: "ph-inference",
              title: "추론과 지식",
              summary: "반례를 찾아 추론을 시험한 뒤, 시계가 가리킨 시각이 우연히 맞았을 가능성을 따진다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "argument-and-counterexample",
                  "epistemology/knowledge-belief-and-luck",
                ],
              },
            },
            {
              id: "ph-power",
              title: "선택과 권력",
              summary: "도시락을 회수할 이유에서 한발 더 나아가 남의 영업까지 막아도 되는지 묻는다.",
              source: {
                kind: "list",
                main: [
                  "ethics/consequence-duty-and-character",
                  "political-philosophy/consent-liberty-and-legitimate-power",
                ],
              },
            },
            {
              id: "ph-explanation",
              title: "설명과 이해",
              summary: "우산 판매량으로 사고를 예측하거나 중국어 문제를 잘 풀면 무엇을 더 알 수 있을까?",
              source: {
                kind: "list",
                main: [
                  "philosophy-of-science/evidence-models-and-causal-explanation",
                  "mind-and-language/behavior-meaning-and-machine-understanding",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "ph-debates",
      title: "주제와 전통",
      question: "같은 일을 보고도 무엇을 기준으로 삼느냐에 따라 왜 답이 갈릴까?",
      howToRead: [
        "1부에서는 자전거 두 대 중 어느 쪽이 처음 타던 자전거인지 고른 뒤, 어떤 기준으로 골랐는지 되짚는다.",
        "2부로 넘어가면 곡물을 나누거나 물을 대는 자리에서 여러 전통이 무엇을 먼저 묻는지 비교한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "philosophy-topics/identity-through-change",
          label: "옛 부품을 모아 자전거를 한 대 더 만든다면?",
        },
      ],
      parts: [
        {
          id: "ph-topics",
          title: "생활 속 판단",
          summary: "무엇을 근거로 같은 물건이라 하고, 약속을 믿고, 시간을 들일 만한 일을 고르는지 묻는다.",
          chapters: [
            {
              id: "ph-identity",
              title: "같음과 책임",
              summary: "같은 자전거라고 부를 기준부터 찾고, 겉으로 같은 행동에도 책임이 달라지는 이유를 짚는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "philosophy-topics/identity-through-change",
                  "philosophy-topics/free-will-control-and-responsibility",
                ],
              },
            },
            {
              id: "ph-language",
              title: "말과 경험",
              summary: "상환 약속과 통증 호소를 듣고 상대의 말에서 어디까지 알 수 있는지 가려낸다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-topics/reference-context-and-speech-acts",
                  "philosophy-topics/consciousness-pain-and-other-minds",
                ],
              },
            },
            {
              id: "ph-value",
              title: "취향과 가치",
              summary: "공연을 좋아하는 이유를 말해 보고, 좋아하는 일에 시간을 쓸 만한지도 따져 본다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-topics/aesthetic-taste-judgment-and-context",
                  "philosophy-topics/meaning-in-life-attraction-worth-and-commitment",
                ],
              },
            },
          ],
        },
        {
          id: "ph-traditions",
          title: "행동과 결과",
          summary: "곡물 배분에서 다리 수리까지, 보이는 결과만으로 행위와 사람을 평가할 때 무엇이 빠질까?",
          chapters: [
            {
              id: "ph-ritual",
              title: "예와 무위",
              summary: "홍수 뒤 회의에서 발언 순서를 정하는 일과 물길에 맞춰 물을 나눠 보내는 일을 비교한다.",
              source: {
                kind: "list",
                main: [
                  "philosophical-traditions/confucian-ritual-role-and-humane-rule",
                  "philosophical-traditions/daoist-names-noncoercive-action-and-change",
                ],
              },
            },
            {
              id: "ph-attachment",
              title: "집착과 행동",
              summary: "모욕을 들은 순간과 수확을 앞둔 농부의 처지에서 집착을 놓으면 무엇을 달리 할 수 있을까?",
              source: {
                kind: "list",
                main: [
                  "philosophical-traditions/buddhist-aggregates-impermanence-and-not-self",
                  "philosophical-traditions/gita-action-results-and-release",
                ],
              },
            },
            {
              id: "ph-personhood",
              title: "결과와 판단",
              summary: "솜이 탄 횟수로 원인을 확정할 수 있는지, 일한 시간으로 한 사람을 평가해도 되는지 묻는다.",
              source: {
                kind: "list",
                main: [
                  "philosophical-traditions/islamic-causation-reason-and-revelation",
                  "philosophical-traditions/akan-personhood-community-and-agency",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "ph-history",
      title: "철학사",
      question: "시대와 지역이 달라지면 사람들은 같은 질문을 어떻게 고쳐 물었을까?",
      howToRead: [
        "1부와 2부에서는 여러 지역의 논쟁을 따라간다. 시기가 겹치는 대목에서는 어느 쪽이 먼저였는지보다 무엇을 놓고 다퉜는지에 주목한다.",
        "3부는 18세기 말 유럽으로 돌아간다. 자유를 둘러싼 논쟁에서 출발해 말과 행동의 관계까지 짚는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "philosophy-history/ancient-mediterranean-inquiry-virtue-and-control",
          label: "훈련 시간을 잘 나누면 승리까지 내 뜻대로 될까?",
        },
      ],
      parts: [
        {
          id: "ph-ancient",
          title: "물음과 전승",
          summary: "고대의 문답에서 출발해 여러 언어로 전해진 글의 뜻과 송명 유학이 묻는 행동의 근거를 살핀다.",
          chapters: [
            {
              id: "ph-judgment",
              title: "고대의 판단",
              summary: "지중해의 훈련과 중국의 통치, 인도의 시장 소식에서 선택을 뒷받침할 이유를 찾는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/ancient-mediterranean-inquiry-virtue-and-control",
                  "philosophy-history/warring-states-china-care-ritual-and-standards",
                  "philosophy-history/classical-india-pramana-self-and-liberation",
                ],
              },
            },
            {
              id: "ph-translation",
              title: "번역과 실천",
              summary: "중세의 번역과 이슬람 철학의 논쟁을 짚은 뒤 송명 유학에서 앎과 행동을 어떻게 잇는지 본다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/medieval-translation-reason-and-revelation",
                  "philosophy-history/islamic-philosophy-translation-illumination-and-being",
                  "philosophy-history/song-ming-confucianism-pattern-heartmind-and-action",
                ],
              },
            },
          ],
        },
        {
          id: "ph-modern",
          title: "근대와 그 이후",
          summary: "땅의 경계와 사람의 능력을 기록할 때 누구의 관찰을 믿었고 누구의 경험을 빠뜨렸을까?",
          chapters: [
            {
              id: "ph-land",
              title: "땅과 관찰",
              summary: "인도의 토지 표식과 아메리카의 지도를 읽고, 유럽에서 관찰과 인과를 둘러싸고 벌인 논쟁을 살핀다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/early-modern-india-new-nyaya-analysis-and-language",
                  "philosophy-history/indigenous-land-and-latin-american-liberation",
                  "philosophy-history/early-modern-europe-doubt-experience-and-causality",
                ],
              },
            },
            {
              id: "ph-perspective",
              title: "경험과 관점",
              summary: "승진율이나 시험 점수를 볼 때처럼 가로등 고장 신고를 읽을 때도 누구의 경험이 빠졌는지 묻는다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality",
                  "philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology",
                  "philosophy-history/colonial-modernity-race-and-decolonization",
                ],
              },
            },
          ],
        },
        {
          id: "ph-europe",
          title: "유럽의 논쟁",
          summary: "18세기 말로 돌아가 자유와 해석을 둘러싼 논쟁을 읽고, 20세기의 철학자들이 말을 어떻게 따졌는지 본다.",
          chapters: [
            {
              id: "ph-freedom",
              title: "자유와 해석",
              summary: "책상 사용 규칙과 하루 시간표에서 서로의 자유를 묻고, 짧은 메시지에서 처음 해석을 고쳐 본다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/german-idealism-self-consciousness-recognition-and-history",
                  "philosophy-history/existentialism-facticity-freedom-and-bad-faith",
                  "philosophy-history/hermeneutics-part-whole-prejudice-and-understanding",
                ],
              },
            },
            {
              id: "ph-critique",
              title: "확인과 비판",
              summary: "센서의 측정값과 회사의 약속을 검토한 뒤, 어떤 말이 실제 약속이 되는지 살핀다.",
              source: {
                kind: "list",
                main: [
                  "philosophy-history/logical-empiricism-observation-confirmation-and-theory-language",
                  "philosophy-history/critical-theory-immanent-critique-ideology-and-emancipation",
                  "philosophy-history/ordinary-language-use-context-and-speech-acts",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
