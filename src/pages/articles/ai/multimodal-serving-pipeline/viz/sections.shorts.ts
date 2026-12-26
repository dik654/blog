import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight });

export const SPEC_OVER: ShortExplainerSpec = {
  id: "mms-over",
  tag: "1절 사진과 질문",
  question: "몇 번 계산할까?",
  scenes: [
    {
      label: "글자만",
      title: "token으로 나누어 모델을 돌린다",
      subtitle: "글 질문",
      diagram: D([N("q", "글 질문", "token", 0, 0, "accent"), N("m", "언어 모델", "추론", 0, 1, "base")], "q", "m", ["q", "m"]),
      takeaway: "**글 질문**은 token으로 끝난다",
      narration: "글자만 있는 질문은 token으로 나눠 모델에 넣는다.",
      mentions: ["글 질문"],
    },
    {
      label: "사진 추가",
      title: "앞에 두 일이 더 생긴다",
      subtitle: "encoder",
      diagram: D([N("q", "글 질문", "token", 0, 0, "accent"), N("m", "언어 모델", "추론", 0, 1, "base"), N("e", "vision encoder", "embedding", 1, 0, "store")], "q", "e", ["e"]),
      takeaway: "**vision encoder**가 먼저 읽는다",
      narration: "사진이 붙으면 vision encoder가 숫자 묶음으로 바꾸고 문장 안 위치를 정한다.",
      mentions: ["vision encoder"],
    },
    {
      label: "네 질문",
      title: "같은 사진을 네 번 읽을까",
      subtitle: "재사용",
      diagram: D([N("q", "글 질문", "token", 0, 0, "accent"), N("m", "언어 모델", "추론", 0, 1, "base"), N("e", "vision encoder", "embedding", 1, 0, "store"), N("k", "cache 열쇠", "사진 hash", 1, 1, "base")], "e", "k", ["k"]),
      takeaway: "**cache 열쇠**에 사진 hash를 넣는다",
      narration: "같은 사진이면 encoder 결과와 앞 KV를 다시 쓰려고 cache 열쇠에 hash를 넣는다.",
      mentions: ["cache 열쇠"],
    },
  ],
};

export const SPEC_BOX: ShortExplainerSpec = {
  id: "mms-box",
  tag: "2절 세 상자",
  question: "어디에 끼워 넣을까?",
  scenes: [
    {
      label: "전처리",
      title: "CPU에서 크기를 맞추고 자른다",
      subtitle: "첫 상자",
      diagram: D([N("c", "CPU 전처리", "자르기·빈자리", 0, 0, "accent"), N("f", "빈자리", "특수 token", 0, 1, "store")], "c", "f", ["c", "f"]),
      takeaway: "**CPU 전처리**가 빈자리를 만든다",
      narration: "CPU 전처리가 크기를 맞추고 자르며 빈자리를 만든다.",
      mentions: ["CPU 전처리", "빈자리"],
    },
    {
      label: "encode",
      title: "GPU에서 조각을 embedding으로",
      subtitle: "둘째 상자",
      diagram: D([N("c", "CPU 전처리", "자르기·빈자리", 0, 0, "accent"), N("f", "빈자리", "특수 token", 0, 1, "store"), N("e", "encoder", "embedding", 1, 0, "base")], "c", "e", ["e"]),
      takeaway: "**encoder**가 embedding을 만든다",
      narration: "GPU의 vision encoder가 조각을 encoder에 넣어 embedding을 만든다.",
      mentions: ["encoder"],
    },
    {
      label: "끼우기",
      title: "실행 때 빈자리를 바꾼다",
      subtitle: "셋째 상자",
      diagram: D([N("c", "CPU 전처리", "자르기·빈자리", 0, 0, "accent"), N("f", "빈자리", "특수 token", 0, 1, "store"), N("e", "encoder", "embedding", 1, 0, "base"), N("m", "언어 모델", "긴 한 문장", 1, 1, "base")], "e", "m", ["m"]),
      takeaway: "**언어 모델**은 늘어난 한 문장을 본다",
      narration: "셋째 상자는 빈자리 입력을 embedding으로 바꿔 언어 모델에 넣는다.",
      mentions: ["언어 모델", "빈자리"],
    },
  ],
};

export const SPEC_WHY: ShortExplainerSpec = {
  id: "mms-why",
  tag: "5절 왜 세 부품",
  question: "한 번만 읽으려면?",
  scenes: [
    {
      label: "저장",
      title: "결과를 남길 곳이 필요하다",
      subtitle: "5,476개→1,369개",
      diagram: D([N("s", "저장소", "결과 남김", 0, 0, "accent"), N("r", "요청 넷", "같은 사진", 0, 1, "base")], "r", "s", ["s", "r"]),
      takeaway: "**저장소**가 있어야 재사용한다",
      narration: "네 번 읽으면 5,476개를 계산한다. 한 번 만든 결과를 둘 저장소가 필요하다.",
      mentions: ["저장소"],
    },
    {
      label: "이름",
      title: "token ID만으로는 사진을 모른다",
      subtitle: "같은 ID",
      diagram: D([N("s", "저장소", "결과 남김", 0, 0, "accent"), N("r", "요청 넷", "같은 사진", 0, 1, "base"), N("n", "사진 이름", "내용 hash", 1, 0, "store")], "n", "s", ["n"]),
      takeaway: "**사진 이름**이 있어야 한다",
      narration: "1,369자리가 같은 token ID라 사진 내용에서 계산한 사진 이름이 필요하다.",
      mentions: ["사진 이름"],
    },
    {
      label: "예산",
      title: "사진은 한꺼번에 읽는다",
      subtitle: "9자리",
      diagram: D([N("s", "저장소", "결과 남김", 0, 0, "accent"), N("r", "요청 넷", "같은 사진", 0, 1, "base"), N("n", "사진 이름", "내용 hash", 1, 0, "store"), N("b", "encoder 예산", "text와 별도", 1, 1, "warn")], "n", "b", ["b"]),
      takeaway: "**encoder 예산**을 따로 센다",
      narration: "사진은 9자리만 필요해도 전체를 돌려야 해 encoder 예산을 따로 센다.",
      mentions: ["encoder 예산"],
    },
  ],
};

export const SPEC_NAMES: ShortExplainerSpec = {
  id: "mms-names",
  tag: "6절 용어",
  question: "무엇을 어디에 남기나?",
  scenes: [
    {
      label: "지문",
      title: "내용에서 짧은 지문을 만든다",
      subtitle: "blake3",
      diagram: D([N("h", "mm hash", "blake3·UUID", 0, 0, "accent"), N("c", "encoder cache", "GPU·개수", 0, 1, "store")], "h", "c", ["h", "c"]),
      takeaway: "**mm hash**가 사진 이름이다",
      narration: "사진 내용에서 계산한 mm hash를 사진 이름으로 쓴다.",
      mentions: ["mm hash"],
    },
    {
      label: "예산",
      title: "한 step의 계산 상한",
      subtitle: "embedding 개수",
      diagram: D([N("h", "mm hash", "blake3·UUID", 0, 0, "accent"), N("c", "encoder cache", "GPU·개수", 0, 1, "store"), N("b", "계산 예산", "개수 상한", 1, 1, "base")], "h", "b", ["b"]),
      takeaway: "**계산 예산**은 개수로 센다",
      narration: "한 step에 encoder로 계산할 embedding 수의 상한이 계산 예산이다.",
      mentions: ["계산 예산"],
    },
    {
      label: "CPU",
      title: "전처리 결과는 따로 남긴다",
      subtitle: "processor",
      diagram: D([N("h", "mm hash", "blake3·UUID", 0, 0, "accent"), N("c", "encoder cache", "GPU·개수", 0, 1, "store"), N("b", "계산 예산", "개수 상한", 1, 1, "base"), N("p", "CPU cache", "전처리 결과", 1, 0, "base")], "p", "b", ["p"]),
      takeaway: "**CPU cache**는 다른 저장소다",
      narration: "GPU 앞단의 CPU cache는 크기 맞춤 결과를 남기는 다른 저장소다.",
      mentions: ["CPU cache"],
    },
  ],
};

export const SPEC_HIT: ShortExplainerSpec = {
  id: "mms-hit",
  tag: "11절 중간 hit",
  question: "왜 다시 계산할까?",
  scenes: [
    {
      label: "hit 1,376",
      title: "block 경계에서 끊긴다",
      subtitle: "사진은 1,384",
      diagram: D([N("h", "hit 1,376", "block 86개", 0, 0, "accent"), N("n", "남은 자리", "9자리", 0, 1, "warn")], "h", "n", ["h", "n"]),
      takeaway: "**hit 1,376** 뒤에 9자리가 남는다",
      narration: "hit 1,376은 block 경계에서 끊기고 사진은 1,384까지라 9자리가 남는다.",
      mentions: ["hit 1,376"],
    },
    {
      label: "수명",
      title: "두 cache의 수명이 다르다",
      subtitle: "KV vs encoder",
      diagram: D([N("h", "hit 1,376", "block 86개", 0, 0, "accent"), N("n", "남은 자리", "9자리", 0, 1, "warn"), N("c", "encoder cache", "P 삭제됨", 1, 0, "store")], "c", "n", ["c"]),
      takeaway: "**encoder cache**는 8,192칸뿐이다",
      narration: "KV는 큰 pool에 남지만 encoder cache는 8,192칸이라 P가 지워질 수 있다.",
      mentions: ["encoder cache"],
    },
    {
      label: "재계산",
      title: "9자리를 위해 1,369개를 만든다",
      subtitle: "전체 encode",
      diagram: D([N("h", "hit 1,376", "block 86개", 0, 0, "accent"), N("n", "남은 자리", "9자리", 0, 1, "warn"), N("c", "encoder cache", "P 삭제됨", 1, 0, "store"), N("r", "다시 encode", "1,369개", 1, 1, "warn")], "n", "r", ["r"]),
      takeaway: "**1,369개**를 다시 encode한다",
      narration: "P가 없으면 9자리를 위해 사진 전체 1,369개를 다시 encode한다.",
      mentions: ["1,369개", "다시 encode"],
    },
  ],
};

export const SPEC_ENGINES: ShortExplainerSpec = {
  id: "mms-engines",
  tag: "13절 세 엔진",
  question: "답이 어떻게 다를까?",
  scenes: [
    {
      label: "vLLM",
      title: "참조 집합과 순서로 지운다",
      subtitle: "참조 0",
      diagram: D([N("v", "vLLM", "참조 집합", 0, 0, "accent"), N("q", "세 질문", "이름·보관·키", 0, 1, "base")], "v", "q", ["v", "q"]),
      takeaway: "**vLLM**은 참조가 0인 것부터",
      narration: "vLLM은 지금 쓰는 요청 집합을 두고 0인 항목부터 지운다.",
      mentions: ["vLLM"],
    },
    {
      label: "SGLang",
      title: "byte 상한과 LRU",
      subtitle: "76–127행",
      diagram: D([N("v", "vLLM", "참조 집합", 0, 0, "accent"), N("q", "세 질문", "이름·보관·키", 0, 1, "base"), N("s", "SGLang", "byte LRU", 1, 0, "base")], "s", "q", ["s"]),
      takeaway: "**SGLang**은 byte LRU다",
      narration: "SGLang은 byte 상한을 넘으면 오래 안 쓴 항목을 지운다.",
      mentions: ["SGLang"],
    },
    {
      label: "TensorRT",
      title: "UUID와 내용을 함께 hash한다",
      subtitle: "BLAKE3",
      diagram: D([N("v", "vLLM", "참조 집합", 0, 0, "accent"), N("q", "세 질문", "이름·보관·키", 0, 1, "base"), N("s", "SGLang", "byte LRU", 1, 0, "base"), N("t", "TRT-LLM", "UUID+내용", 1, 1, "base")], "q", "t", ["t"]),
      takeaway: "**TRT-LLM**은 UUID+내용이다",
      narration: "TRT-LLM 문서는 BLAKE3(UUID || Content)로 열쇠를 만든다고 적는다.",
      mentions: ["TRT-LLM"],
    },
  ],
};

export const SPEC_BOUND: ShortExplainerSpec = {
  id: "mms-bound",
  tag: "14절 다시 셀 것",
  question: "무엇을 확인할까?",
  scenes: [
    {
      label: "자리 수",
      title: "모델 processor로 센다",
      subtitle: "규칙마다 다름",
      diagram: D([N("n", "자리 수", "모델별", 0, 0, "accent"), N("c", "cache 크기", "설정별", 0, 1, "base")], "n", "c", ["n", "c"]),
      takeaway: "**자리 수**는 모델마다 다르다",
      narration: "1,369는 이 모델의 규칙이다. 쓰는 모델 processor로 자리 수를 센다.",
      mentions: ["자리 수"],
    },
    {
      label: "정확성",
      title: "hash 없는 cache는 틀릴 수 있다",
      subtitle: "다른 사진",
      diagram: D([N("n", "자리 수", "모델별", 0, 0, "accent"), N("c", "cache 크기", "설정별", 0, 1, "base"), N("h", "사진 hash", "열쇠에 필수", 1, 0, "warn")], "h", "n", ["h"]),
      takeaway: "**사진 hash**는 정확성 문제다",
      narration: "hash를 열쇠에 안 넣으면 빠르지만 다른 사진의 답을 낼 수 있다.",
      mentions: ["사진 hash"],
    },
    {
      label: "기록",
      title: "적중과 다시 encode를 센다",
      subtitle: "성능 비교",
      diagram: D([N("n", "자리 수", "모델별", 0, 0, "accent"), N("c", "cache 크기", "설정별", 0, 1, "base"), N("h", "사진 hash", "열쇠에 필수", 1, 0, "warn"), N("m", "세 지표", "적중·hit·재계산", 1, 1, "base")], "c", "m", ["m"]),
      takeaway: "**세 지표**를 따로 기록한다",
      narration: "encoder 적중, prefix hit 길이, 다시 encode 횟수의 세 지표를 따로 기록한다.",
      mentions: ["세 지표"],
    },
  ],
};
