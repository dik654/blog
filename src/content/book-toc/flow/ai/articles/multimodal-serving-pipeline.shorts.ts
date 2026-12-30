// 장면 1 overview, 장면 2 black-box, 장면 3 image-tokens, 장면 4 kv-footprint, 장면 5 why-parts, 장면 6 names
// 장면 7 trace, 장면 8 encoder-cache, 장면 9 encoder-budget, 장면 10 prefix-key, 장면 11 partial-hit, 장면 12 placement
// 장면 13 engines, 장면 14 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/multimodal-serving-pipeline. 장 흐름(chapter:kv-memory)의 "앞부분 공유" 칸에서 갈라지는 글. 사진 P 하나가 절을 지나며 자리, KV, hash가 된다. 숫자는 글의 가정 값이다. */
const ZOOM = { path: ["2권 추론", "KV 자리", "앞부분 공유"], origin: { x: 66, y: 173 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-multimodal",
  tag: "3장 곁가지",
  question: "같은 사진에 질문이 네 개 오면 사진을 몇 번 처리할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "사진 한 장에 질문 네 개가 붙는다",
      subtitle: "앞부분 공유에서 갈라짐",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("q", "질문 넷", "A·B·C·D", 0, 1, "base")], "p", "q", ["p", "q"]),
      takeaway: "**사진 P**를 몇 번 계산해야 할까?",
      narration: "같은 앞부분을 나눠 쓰던 자리에 사진 P가 끼어든다. 질문 네 개가 붙으면 무엇을 몇 번 계산할까?",
      mentions: ["사진 P"],
    },
    {
      label: "빈자리",
      title: "사진은 문장 안의 빈자리가 된다",
      subtitle: "2절 · 입구",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("q", "질문 넷", "A·B·C·D", 0, 1, "base"), N("e", "encoder", "조각→embedding", 1, 1, "base"), N("t", "image token", "빈자리", 1, 0, "base")], "p", "t", ["e", "t"]),
      takeaway: "**image token**이 문장에 끼어든다",
      narration: "사진 P를 조각내 encoder가 읽고 문장의 image token 자리에 embedding을 끼운다.",
      mentions: ["image token", "사진 P", "encoder"],
    },
    {
      label: "자리 수",
      title: "한 변이 1,024픽셀인 정사각형 사진은 1,369자리를 쓴다",
      subtitle: "3절 · patch",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("q", "질문 넷", "A·B·C·D", 0, 1, "base"), N("e", "encoder", "조각→embedding", 1, 1, "base"), N("t", "1,369자리", "74×74÷4", 1, 0, "store")], "p", "t", ["t"]),
      takeaway: "**1,369자리**가 생긴다",
      narration: "사진의 가로와 세로를 각각 1,024픽셀에서 1,036픽셀로 맞춘다. 조각이 한 줄에 74개씩 74줄로 모두 5,476개다. 이웃한 조각을 2×2로 묶으면 1,369자리가 된다.",
      mentions: ["1,369자리"],
    },
    {
      label: "KV",
      title: "자리마다 같은 KV를 쓴다",
      subtitle: "4절 · 74.9MiB",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("q", "질문 넷", "A·B·C·D", 0, 1, "base"), N("e", "encoder", "조각→embedding", 1, 1, "base"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("k", "사진 KV", "74.9MiB", 1, 2, "store")], "e", "k", ["k"]),
      takeaway: "**사진 KV**는 약 74.9MiB다",
      narration: "1,369자리는 text token과 같은 KV를 써 사진 KV가 약 74.9MiB, 30 token 문장의 45.6배다.",
      mentions: ["사진 KV", "1,369자리"],
    },
    {
      label: "이름과 예산",
      title: "이름과 예산이 따로 필요하다",
      subtitle: "5절 · 세 부품",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("e", "encoder", "조각→embedding", 1, 1, "base"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("k", "사진 KV", "74.9MiB", 1, 2, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent")], "p", "h", ["h"]),
      takeaway: "**mm hash**로 같은 사진을 알아본다",
      narration: "같은 token ID라 사진 내용에서 계산한 mm hash와 encoder 예산이 필요하다.",
      mentions: ["mm hash", "encoder"],
    },
    {
      label: "용어",
      title: "encoder cache와 예산에 이름을 붙인다",
      subtitle: "6절 · 용어",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("e", "encoder", "조각→embedding", 1, 1, "base"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base")], "e", "c", ["c"]),
      takeaway: "**encoder cache**는 embedding을 남긴다",
      narration: "encoder가 만든 embedding을 mm hash별로 남기는 곳이 encoder cache다.",
      mentions: ["encoder cache", "encoder", "mm hash"],
    },
    {
      label: "경로",
      title: "R2는 encoder를 건너뛴다",
      subtitle: "7절 · R2",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent")], "r", "c", ["r"]),
      takeaway: "**R2**는 1,376 token을 재사용한다",
      narration: "R2는 prefix cache에서 1,376 token을 찾고 encoder cache에서 P를 꺼내 남은 9자리를 채운다.",
      mentions: ["R2", "encoder cache"],
    },
    {
      label: "참조",
      title: "지금 쓰는 요청을 센다",
      subtitle: "8절 · 수명",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("s", "참조 집합", "{R1, R2}", 0, 2, "base")], "s", "c", ["s"]),
      takeaway: "**참조 집합**이 빈 항목부터 지운다",
      narration: "encoder cache는 사진마다 쓰는 요청의 참조 집합을 두고 비면 오래된 것부터 지운다.",
      mentions: ["참조 집합", "encoder cache"],
    },
    {
      label: "예산",
      title: "8,192면 다섯 장까지다",
      subtitle: "9절 · budget",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "예산 8,192", "5장까지", 0, 2, "warn")], "b", "c", ["b"]),
      takeaway: "**예산**이 남아도 1,347로는 못 넣는다",
      narration: "예산 8,192에 1,369씩 다섯 장이면 6,845라 여섯째는 1,347에 못 들어간다. 가정값이다.",
      mentions: ["예산", "예산 8,192"],
    },
    {
      label: "열쇠",
      title: "추가 키가 다른 사진을 가른다",
      subtitle: "10절 · prefix",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "추가 키", "(P, offset)", 0, 2, "store")], "c", "b", ["b"]),
      takeaway: "**추가 키**가 사진을 구별한다",
      narration: "block 열쇠에 (mm hash, 위치)를 추가 키로 넣어 사진 Q와 P의 KV가 갈린다.",
      mentions: ["추가 키", "mm hash"],
    },
    {
      label: "중간 hit",
      title: "9자리 때문에 1,369개를 다시 계산한다",
      subtitle: "11절 · 수명 차이",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "1,369 다시", "9자리 때문", 0, 2, "warn")], "b", "c", ["b"]),
      takeaway: "**encoder cache**에 사진이 없으면 1,369자리를 다시 계산한다",
      narration: "R2가 앞의 1,376토큰을 재사용해도 사진의 마지막 9자리가 남는다. encoder cache에서 사진 P의 결과가 지워졌다면 1,369자리를 모두 다시 계산한다.",
      mentions: ["encoder cache"],
    },
    {
      label: "배치",
      title: "CPU 결과와 GPU 분할은 별개다",
      subtitle: "12절 · 두 손잡이",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "CPU cache", "기본 4 GiB", 0, 2, "base")], "c", "b", ["b"]),
      takeaway: "**CPU cache**는 따로 남는다",
      narration: "CPU cache(processor cache)는 전처리 결과를 남기고 encoder 분할(weights·data)은 따로 정한다.",
      mentions: ["CPU cache"],
    },
    {
      label: "엔진",
      title: "다른 엔진도 같은 세 질문에 답한다",
      subtitle: "13절 · SGLang·TRT",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "1,369자리", "74×74÷4", 1, 0, "store"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("c", "encoder cache", "hash별 보관", 1, 2, "base"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "세 엔진", "vLLM·SGLang", 0, 2, "base")], "c", "b", ["b"]),
      takeaway: "**세 엔진**의 답이 다르다",
      narration: "같은 사진을 무엇으로 알아보고 결과를 어디에 남기며 열쇠에 무엇을 넣는가를 세 엔진이 답한다.",
      mentions: ["세 엔진"],
    },
    {
      label: "경계",
      title: "자리 수와 크기는 설정마다 다시 센다",
      subtitle: "14절 · 기록할 것",
      diagram: D([N("p", "사진 P", "질문 4개", 0, 0, "accent"), N("t", "자리 수", "모델별", 1, 0, "accent"), N("h", "mm hash", "사진 이름", 0, 1, "accent"), N("r", "R2", "hit 1,376", 1, 1, "accent"), N("b", "기록할 것", "적중·hit 길이", 1, 2, "warn")], "r", "b", ["t", "b"]),
      takeaway: "**자리 수**는 모델마다 다시 센다",
      narration: "자리 수와 cache 크기는 모델 설정마다 다시 세고 cache 적중, hit 길이, 다시 encode한 횟수를 기록한다.",
      mentions: ["자리 수"],
    },
    {
      label: "점검",
      title: "사진 크기와 재사용 범위가 달라지면 얼마나 더 계산할까?",
      subtitle: "15절 · 예측",
      diagram: {
        nodes: [
          N("q0", "더 큰 사진", "2,048×2,048", 0, 0, "base"),
          N("q1", "다른 사진", "KV 구분", 1, 0, "base"),
          N("q2", "남는 예산", "hit 1,376", 1, 1, "accent"),
        ],
        edges: [{ from: "q0", to: "q1" }, { from: "q1", to: "q2" }],
        pulses: [{ from: "q0", to: "q1", kind: "request" }, { from: "q1", to: "q2", kind: "request" }],
        highlight: ["q2"], zoom: ZOOM,
      },
      takeaway: "사진을 다시 처리할 때 **남는 예산**이 충분한지 확인한다",
      narration: "더 큰 사진은 몇 자리를 쓸까? 다른 사진을 보낸 요청도 첫 블록을 함께 쓰는 이유는 무엇일까? 1,376토큰까지 재사용한 뒤 사진 전체를 다시 처리해야 한다면 남는 예산으로 충분할까?",
      mentions: ["남는 예산"],
    },
  ],
};
