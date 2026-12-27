import { PHILOSOPHY_BOOK_FLOW_SHORT } from "./philosophy/book.shorts.ts";
import { PHILOSOPHY_FOUNDATIONS_FLOW_SHORT } from "./philosophy/volume-foundations.shorts.ts";
import { PHILOSOPHY_DEBATES_FLOW_SHORT } from "./philosophy/volume-debates.shorts.ts";
import { PHILOSOPHY_HISTORY_FLOW_SHORT } from "./philosophy/volume-history.shorts.ts";
import { PHILOSOPHY_GROUNDS_FLOW_SHORT } from "./philosophy/part-grounds.shorts.ts";
import { PHILOSOPHY_TOPICS_FLOW_SHORT } from "./philosophy/part-topics.shorts.ts";
import { PHILOSOPHY_TRADITIONS_FLOW_SHORT } from "./philosophy/part-traditions.shorts.ts";
import { PHILOSOPHY_ANCIENT_FLOW_SHORT } from "./philosophy/part-ancient.shorts.ts";
import { PHILOSOPHY_MODERN_FLOW_SHORT } from "./philosophy/part-modern.shorts.ts";
import { PHILOSOPHY_EUROPE_FLOW_SHORT } from "./philosophy/part-europe.shorts.ts";
import { PHILOSOPHY_INFERENCE_FLOW_SHORT } from "./philosophy/chapter-inference.shorts.ts";
import { PHILOSOPHY_POWER_FLOW_SHORT } from "./philosophy/chapter-power.shorts.ts";
import { PHILOSOPHY_EXPLANATION_FLOW_SHORT } from "./philosophy/chapter-explanation.shorts.ts";
import { PHILOSOPHY_IDENTITY_FLOW_SHORT } from "./philosophy/chapter-identity.shorts.ts";
import { PHILOSOPHY_LANGUAGE_FLOW_SHORT } from "./philosophy/chapter-language.shorts.ts";
import { PHILOSOPHY_VALUE_FLOW_SHORT } from "./philosophy/chapter-value.shorts.ts";
import { PHILOSOPHY_RITUAL_FLOW_SHORT } from "./philosophy/chapter-ritual.shorts.ts";
import { PHILOSOPHY_ATTACHMENT_FLOW_SHORT } from "./philosophy/chapter-attachment.shorts.ts";
import { PHILOSOPHY_PERSONHOOD_FLOW_SHORT } from "./philosophy/chapter-personhood.shorts.ts";
import { PHILOSOPHY_JUDGMENT_FLOW_SHORT } from "./philosophy/chapter-judgment.shorts.ts";
import { PHILOSOPHY_TRANSLATION_FLOW_SHORT } from "./philosophy/chapter-translation.shorts.ts";
import { PHILOSOPHY_LAND_FLOW_SHORT } from "./philosophy/chapter-land.shorts.ts";
import { PHILOSOPHY_PERSPECTIVE_FLOW_SHORT } from "./philosophy/chapter-perspective.shorts.ts";
import { PHILOSOPHY_FREEDOM_FLOW_SHORT } from "./philosophy/chapter-freedom.shorts.ts";
import { PHILOSOPHY_CRITIQUE_FLOW_SHORT } from "./philosophy/chapter-critique.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 철학 36편의 읽기 순서다. 지역·학파 사이의 직접적인 계승을 뜻하지 않는다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "reasoning",
    spec: PHILOSOPHY_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-foundations" },
      { target: "ph-debates" },
      { target: "ph-history" },
    ],
  },
  {
    layer: "volume",
    id: "ph-foundations",
    spec: PHILOSOPHY_FOUNDATIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-grounds" },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "ph-debates",
    spec: PHILOSOPHY_DEBATES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-topics" },
      { target: "ph-traditions" },
    ],
  },
  {
    layer: "volume",
    id: "ph-history",
    spec: PHILOSOPHY_HISTORY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-ancient" },
      { target: "ph-modern" },
      { target: "ph-europe" },
    ],
  },
  {
    layer: "part",
    id: "ph-grounds",
    spec: PHILOSOPHY_GROUNDS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-inference" },
      { target: "ph-power" },
      { target: "ph-explanation" },
    ],
  },
  {
    layer: "part",
    id: "ph-topics",
    spec: PHILOSOPHY_TOPICS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-identity" },
      { target: "ph-language" },
      { target: "ph-value" },
    ],
  },
  {
    layer: "part",
    id: "ph-traditions",
    spec: PHILOSOPHY_TRADITIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-ritual" },
      { target: "ph-attachment" },
      { target: "ph-personhood" },
    ],
  },
  {
    layer: "part",
    id: "ph-ancient",
    spec: PHILOSOPHY_ANCIENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-judgment" },
      { target: "ph-translation" },
    ],
  },
  {
    layer: "part",
    id: "ph-modern",
    spec: PHILOSOPHY_MODERN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-land" },
      { target: "ph-perspective" },
    ],
  },
  {
    layer: "part",
    id: "ph-europe",
    spec: PHILOSOPHY_EUROPE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ph-freedom" },
      { target: "ph-critique" },
    ],
  },
  {
    layer: "chapter",
    id: "ph-inference",
    spec: PHILOSOPHY_INFERENCE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "argument-and-counterexample", position: { input: "카드 결제 90곳", label: "반례 찾기", output: "다른 업종 50곳" } },
      { target: "epistemology/knowledge-belief-and-luck", position: { input: "멈춘 시계의 4시", label: "우연한 정답", output: "1분 뒤엔 오답" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-power",
    spec: PHILOSOPHY_POWER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ethics/consequence-duty-and-character", position: { input: "같은 기대 비용", label: "행동의 이유", output: "피해를 입을 사람" } },
      { target: "political-philosophy/consent-liberty-and-legitimate-power", position: { input: "찬성 60가구", label: "강제의 한계", output: "약국 예외와 방음" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-explanation",
    spec: PHILOSOPHY_EXPLANATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-of-science/evidence-models-and-causal-explanation", position: { input: "우산 판매와 사고", label: "원인 찾기", output: "비와 노면의 영향" } },
      { target: "mind-and-language/behavior-meaning-and-machine-understanding", position: { input: "중국어 90점", label: "뜻의 이해", output: "정답과 이해의 차이" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-identity",
    spec: PHILOSOPHY_IDENTITY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-topics/identity-through-change", position: { input: "자전거 A와 B", label: "같은 자전거", output: "사용 이력과 재료" } },
      { target: "philosophy-topics/free-will-control-and-responsibility", position: { input: "문을 연 세 사람", label: "선택의 자유", output: "스스로 고른 범위" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-language",
    spec: PHILOSOPHY_LANGUAGE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-topics/reference-context-and-speech-acts", position: { input: "갚겠다는 한마디", label: "말의 효력", output: "약속이 되는 조건" } },
      { target: "philosophy-topics/consciousness-pain-and-other-minds", position: { input: "통증 8점 호소", label: "타인의 통증", output: "느낌과 관찰의 차이" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-value",
    spec: PHILOSOPHY_VALUE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-topics/aesthetic-taste-judgment-and-context", position: { input: "첫 호감 60명", label: "공연의 가치", output: "달리 들리는 박자" } },
      { target: "philosophy-topics/meaning-in-life-attraction-worth-and-commitment", position: { input: "매주 쓸 3시간", label: "삶의 의미", output: "아이들에게 준 도움" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-ritual",
    spec: PHILOSOPHY_RITUAL_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophical-traditions/confucian-ritual-role-and-humane-rule", position: { input: "곡물 100자루", label: "곡물 나누기", output: "몫을 정한 절차" } },
      { target: "philosophical-traditions/daoist-names-noncoercive-action-and-change", position: { input: "물 100단위", label: "물길 다듬기", output: "뿌리까지 닿은 85" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-attachment",
    spec: PHILOSOPHY_ATTACHMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophical-traditions/buddhist-aggregates-impermanence-and-not-self", position: { input: "모욕을 들은 10초", label: "모욕과 반응", output: "반응을 고를 틈" } },
      { target: "philosophical-traditions/gita-action-results-and-release", position: { input: "수확 조건 100", label: "행위와 결실", output: "농부가 바꿀 몫 60" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-personhood",
    spec: PHILOSOPHY_PERSONHOOD_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophical-traditions/islamic-causation-reason-and-revelation", position: { input: "솜이 탄 10번", label: "인과의 필연성", output: "예측과 필연의 차이" } },
      { target: "philosophical-traditions/akan-personhood-community-and-agency", position: { input: "직접 수리 70시간", label: "기여와 인격", output: "빠진 돌봄과 비판" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-judgment",
    spec: PHILOSOPHY_JUDGMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/ancient-mediterranean-inquiry-virtue-and-control", position: { input: "선수의 10시간", label: "훈련과 승리", output: "승패와 별개인 준비" } },
      { target: "philosophy-history/warring-states-china-care-ritual-and-standards", position: { input: "예산 100의 배분", label: "통치의 기준", output: "구제와 방어의 득실" } },
      { target: "philosophy-history/classical-india-pramana-self-and-liberation", position: { input: "시장 소식 네 건", label: "앎의 경로", output: "중복된 출처 여부" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-translation",
    spec: PHILOSOPHY_TRANSLATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/medieval-translation-reason-and-revelation", position: { input: "네 언어의 기록", label: "번역과 논증", output: "새로 붙은 전제와 반론" } },
      { target: "philosophy-history/islamic-philosophy-translation-illumination-and-being", position: { input: "이븐 시나의 존재론", label: "빛과 존재", output: "빛으로 다시 본 앎" } },
      { target: "philosophy-history/song-ming-confucianism-pattern-heartmind-and-action", position: { input: "표본 10자루", label: "앎과 행동", output: "젖은 2자루 격리" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-land",
    spec: PHILOSOPHY_LAND_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/early-modern-india-new-nyaya-analysis-and-language", position: { input: "네 구획과 세 표식", label: "표식과 관계", output: "B의 경작권 5년" } },
      { target: "philosophy-history/indigenous-land-and-latin-american-liberation", position: { input: "빈 땅이라는 지도", label: "땅의 권리", output: "계절별 이용 기록" } },
      { target: "philosophy-history/early-modern-europe-doubt-experience-and-causality", position: { input: "당구공 충돌 10회", label: "인과와 경험", output: "다음 움직임의 예상" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-perspective",
    spec: PHILOSOPHY_PERSPECTIVE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality", position: { input: "승진율 차이", label: "승진과 돌봄", output: "심사 전 기회의 차이" } },
      { target: "philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology", position: { input: "가로등 7일 점등", label: "가로등 고장", output: "보행자가 겪은 어둠" } },
      { target: "philosophy-history/colonial-modernity-race-and-decolonization", position: { input: "같은 시험 100명", label: "시험과 시선", output: "교육과 언어의 격차" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-freedom",
    spec: PHILOSOPHY_FREEDOM_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/german-idealism-self-consciousness-recognition-and-history", position: { input: "책상 사용 60분", label: "상호 인정", output: "함께 세운 규칙" } },
      { target: "philosophy-history/existentialism-facticity-freedom-and-bad-faith", position: { input: "자유 시간 2시간", label: "선택과 제약", output: "협상과 이사 뒤 4시간" } },
      { target: "philosophy-history/hermeneutics-part-whole-prejudice-and-understanding", position: { input: "세 단어의 공지", label: "맥락 읽기", output: "문맥을 반영한 해석" } },
    ],
  },
  {
    layer: "chapter",
    id: "ph-critique",
    spec: PHILOSOPHY_CRITIQUE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "philosophy-history/logical-empiricism-observation-confirmation-and-theory-language", position: { input: "센서 시험 10회", label: "관찰과 법칙", output: "보정 오차와 재시험" } },
      { target: "philosophy-history/critical-theory-immanent-critique-ideology-and-emancipation", position: { input: "전 직원에게 지급", label: "약속과 배제", output: "계약직 4명 배제" } },
      { target: "philosophy-history/ordinary-language-use-context-and-speech-acts", position: { input: "내일 할게", label: "말로 하는 일", output: "상황에 따른 의무" } },
    ],
  },
];

export const PHILOSOPHY_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
