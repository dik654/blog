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
  tag: "토크나이저 한 판",
  question: "문장은 어떻게 토큰 번호가 될까?",
  scenes: [
    {
      label: "토큰 번호",
      title: "‘Ａ각!’을 세 조각으로 나눠 각각의 번호를 찾는다",
      subtitle: "1절 · NFKC 정규화로 전각 Ａ를 A로 바꾼다",
      diagram: {
        nodes: [SENT("Ａ각!"), N("norm", "정규화", "A각!", C[1], R[0]), N("ids", "토큰 번호", "1,10,20,30,2", C[1], R[1], "accent"), N("row", "임베딩 행", "번호가 가리키는 곳", C[0], R[1], "store")],
        edges: [{ from: "req", to: "norm" }, { from: "norm", to: "ids" }, { from: "ids", to: "row" }],
        pulses: [{ from: "req", to: "norm", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ids", "row"],
      },
      takeaway: "모델은 **토큰 번호** 다섯 개로 **임베딩 행**을 찾는다",
      narration: "문장 ‘Ａ각!’에 NFKC 정규화를 적용하면 전각 Ａ가 A로 바뀐다. 느낌표를 따로 떼고 어휘표에서 각 조각의 토큰 번호를 찾는다. 이 예에서 ‘A’는 10, ‘각’은 20, 느낌표는 30이다. 시작 번호 1과 끝 번호 2를 붙이면 모델은 다섯 번호에 해당하는 임베딩 행을 읽는다.",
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
      subtitle: "3절 · WordPiece는 인코딩 약속부터 본다",
      diagram: {
        nodes: [SENT("unhappiness"), N("pick", "조각 고르기", "가장 긴 것부터", C[1], R[0], "accent"), N("pieces", "조각 열", "세 조각", C[1], R[1], "accent"), N("unk", "[UNK]", "단어 전체로", C[0], R[1], "warn")],
        edges: [{ from: "req", to: "pick" }, { from: "pick", to: "pieces", label: "커서 이동" }, { from: "pick", to: "unk", dashed: true }],
        pulses: [{ from: "req", to: "pick", kind: "request" }],
        zoom: ZOOM,
        highlight: ["pick", "pieces"],
      },
      takeaway: "못 덮으면 앞 조각을 버리고 **단어 전체**가 **[UNK]**가 될 수 있다",
      narration: "WordPiece는 unhappiness의 커서 0에서 가장 긴 조각 un을 고르고, 이어서 ##happi, ##ness를 골라 조각 열을 만든다. 남은 글자를 덮을 조각이 없으면 전통적인 BERT 방식은 단어 전체를 [UNK]로 바꿀 수 있다.",
      mentions: ["조각 열", "[UNK]"],
    },
    {
      label: "Unigram",
      title: "Unigram은 여러 경로 중 점수가 큰 쪽을 고른다",
      subtitle: "4절 · SentencePiece는 도구이고 Unigram은 분할 모델이다",
      diagram: {
        nodes: [SENT("▁안녕"), N("two", "두 조각", "▁안+녕 −8.52", C[1], R[0]), N("one", "한 조각", "▁안녕 −6.21", C[1], R[1], "accent"), N("vit", "Viterbi", "0에 가까운 쪽", C[0], R[1], "store")],
        edges: [{ from: "req", to: "two" }, { from: "req", to: "one", dashed: true }, { from: "one", to: "vit", label: "비교" }],
        pulses: [{ from: "req", to: "one", kind: "request" }],
        zoom: ZOOM,
        highlight: ["two", "one"],
      },
      takeaway: "로그 확률 합이 **−6.21**인 **한 조각**이 −8.52를 이긴다",
      narration: "SentencePiece는 공백도 ▁ 기호로 넣어 원문 문장에서 바로 학습한다. Unigram은 문자열을 덮는 경로마다 로그 확률을 더해, 두 조각 −8.52보다 한 조각 −6.21이 크므로 Viterbi가 한 조각을 고른다.",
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
