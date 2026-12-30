// 장면 1 overview, 장면 2 bpe, 장면 3 wordpiece, 장면 4 sentencepiece, 장면 5 comparison
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/tokenizer(1권 1장 1.2절). 장 층(chapter:token-to-next-token)의 "토크나이저" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 bpe, 3 wordpiece, 4 sentencepiece, 5 comparison.
 * 무대 틀: 문장(속이 빈 분홍 원)은 위 층과 같은 자리(C0·R0)이고, 칸마다 역할 문구만 바뀐다.
 * 숫자는 모두 글에 있는 값이다: Ａ각! → [1,10,20,30,2](overview), EC 95 88(bpe), unhappiness(wordpiece), −8.52 · −6.21(sentencepiece).
 * 장 계약의 "오늘 날씨 어때?"는 글이 따라가지 않는 문자열이라, 글이 실제로 추적하는 짧은 문자열 하나로 바꿔 쓴다.
 */
const ZOOM = { path: ["1권", "1장", "토크나이저"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SENT = (role: string): ShortNode => N("req", "문장", role, C[0], R[0], "accent");

export const TOKENIZER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-tokenizer",
  tag: "1.2 토크나이저",
  question: "문장은 어떻게 토큰 번호가 될까?",
  scenes: [
    {
      label: "토큰 번호",
      title: "‘Ａ각!’을 세 조각으로 나눠 각각의 번호를 찾는다",
      subtitle: "1절 · 세 조각 앞뒤에 시작 번호 1과 끝 번호 2를 붙인다",
      diagram: {
        nodes: [SENT("Ａ각!"), N("norm", "NFKC 정규화", "Ａ → A, A각!", C[1], R[0]), N("ids", "토큰 번호", "1,10,20,30,2", C[1], R[1], "accent"), N("row", "임베딩 행", "차례로 5행 읽기", C[0], R[1], "store")],
        edges: [{ from: "req", to: "norm" }, { from: "norm", to: "ids" }, { from: "ids", to: "row" }],
        pulses: [{ from: "req", to: "norm", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ids", "row"],
      },
      takeaway: "모델은 **토큰 번호** 다섯 개로 **임베딩 행**을 찾는다",
      narration: "짧은 문장 ‘Ａ각!’에서 폭이 넓은 Ａ를 보통 폭의 A로 바꾼다. 이때 쓴 규칙이 NFKC 정규화다. 느낌표를 따로 떼고 어휘표에서 토큰 번호를 찾으면 이 예에서 ‘A’는 10, ‘각’은 20, ‘!’는 30이다. 맨 앞에 1을, 맨 뒤에 2를 붙이면 모델은 그 순서로 임베딩 행을 다섯 개 읽는다.",
      mentions: ["문장", "정규화", "토큰 번호", "임베딩 행"],
    },
    {
      label: "BPE",
      title: "‘안’의 세 바이트를 두 번에 걸쳐 합친다",
      subtitle: "2절 · 바이트 단위 BPE의 병합 순서",
      diagram: {
        nodes: [SENT("‘안’ 한 글자"), N("byte", "바이트", "EC 95 88", C[1], R[0], "accent"), N("merge", "첫 병합", "EC95 · 88", C[1], R[1], "store"), N("last", "둘째 병합", "EC9588", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "byte" }, { from: "byte", to: "merge" }, { from: "merge", to: "last" }],
        pulses: [{ from: "req", to: "byte", kind: "request" }],
        zoom: ZOOM,
        highlight: ["merge", "last"],
      },
      takeaway: "**첫 병합** 뒤에는 두 토큰, **둘째 병합** 뒤에는 한 토큰이 남는다",
      narration: "문장 속 ‘안’은 UTF-8로 쓰면 EC 95 88 세 바이트다. 이 예시의 병합표를 따라 첫 병합에서 EC와 95를 합친다. 둘째 병합에서 EC95와 88을 합쳐야 한 토큰이 된다. 두 번째 규칙이 없다면 두 토큰이 남는다.",
      mentions: ["문장", "바이트", "첫 병합", "둘째 병합", "EC 95 88"],
    },
    {
      label: "WordPiece",
      title: "WordPiece는 현재 위치에서 가장 긴 조각을 고른다",
      subtitle: "3절 · unhappiness의 맨 앞에서 un을 찾는다",
      diagram: {
        nodes: [SENT("unhappiness"), N("pick", "첫 조각", "un", C[1], R[0], "accent"), N("pieces", "이어지는 조각", "##happi·##ness", C[1], R[1], "accent"), N("unk", "[UNK]", "실패하면 단어 전체", C[0], R[1], "warn")],
        edges: [{ from: "req", to: "pick" }, { from: "pick", to: "pieces", label: "계속" }, { from: "pick", to: "unk", dashed: true }],
        pulses: [{ from: "req", to: "pick", kind: "request" }],
        zoom: ZOOM,
        highlight: ["pick", "pieces"],
      },
      takeaway: "끝까지 나누지 못하면 **단어 전체**가 **[UNK]**가 될 수 있다",
      narration: "이 어휘표에서 unhappiness의 맨 앞과 맞는 가장 긴 조각은 un이다. 첫 조각 뒤에 이어지는 조각은 ##happi와 ##ness다. ##는 단어 중간부터 시작한다는 표시다. 남은 글자에 맞는 조각이 없으면 기존 BERT 방식에서는 단어 전체를 [UNK]로 바꿀 수 있다.",
      mentions: ["첫 조각", "이어지는 조각", "[UNK]"],
    },
    {
      label: "Unigram",
      title: "Unigram은 여러 경로 중 점수가 큰 쪽을 고른다",
      subtitle: "4절 · SentencePiece는 도구이고 Unigram은 분할 모델이다",
      diagram: {
        nodes: [SENT("▁안녕"), N("two", "두 조각", "▁안+녕 −8.52", C[0], R[1]), N("one", "한 조각", "▁안녕 −6.21", C[1], R[0], "accent"), N("vit", "Viterbi", "▁안녕 선택", C[1], R[1], "store")],
        edges: [{ from: "req", to: "two" }, { from: "req", to: "one" }, { from: "two", to: "vit" }, { from: "one", to: "vit" }],
        pulses: [{ from: "one", to: "vit", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["one", "vit"],
      },
      takeaway: "**−6.21**이 −8.52보다 커서 **한 조각**을 고른다",
      narration: "SentencePiece는 원문에서 공백을 ▁로 표시해 학습한다. Unigram에서 ‘▁안녕’을 두 조각으로 나누면 로그 확률의 합이 −8.52이고 한 조각으로 두면 −6.21이다. Viterbi는 이 합이 가장 큰 경로를 찾는 방법이다.",
      mentions: ["두 조각", "한 조각", "Viterbi", "−8.52", "−6.21"],
    },
    {
      label: "평가",
      title: "서비스에 들어온 글로 토큰 수를 비교한다",
      subtitle: "5절 · 한국어 토크나이저의 평가와 배포",
      diagram: {
        nodes: [SENT("서비스 한국어"), N("sample", "층화 표본", "한·영·code·URL", C[1], R[0]), N("metric", "길이 지표", "p50·p95", C[1], R[1], "accent"), N("bundle", "모델 파일", "체크포인트와 한 벌", C[0], R[1], "store"), N("ids", "토큰 번호", "모델로 넘어감", C[0], R[2])],
        edges: [{ from: "req", to: "sample" }, { from: "sample", to: "metric" }, { from: "metric", to: "bundle" }, { from: "bundle", to: "ids" }],
        pulses: [{ from: "metric", to: "bundle", kind: "request" }],
        zoom: ZOOM,
        highlight: ["metric", "bundle"],
      },
      takeaway: "**토큰 번호**의 뜻이 같아야 **모델 파일**과 함께 쓸 수 있다",
      narration: "서비스에 들어온 글에서 한국어, 영어, 코드, URL을 종류별로 뽑아 층화 표본을 만든다. 토큰 수의 중앙값과 95번째 백분위수를 길이 지표로 비교한다. 배포할 때는 각 토큰 번호가 학습 때와 같은 조각을 가리키도록 토크나이저와 모델 파일의 버전을 맞춘다.",
      mentions: ["층화 표본", "길이 지표", "모델 파일", "토큰 번호"],
    },
  ],
};
