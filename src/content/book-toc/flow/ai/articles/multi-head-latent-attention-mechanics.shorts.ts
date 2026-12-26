// 장면 1 problem, 2 kv-projection, 3 decoupled-rope, 4 content-position, 5 weight-absorption, 6 boundary
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 15장 긴 문맥의 '토큰 기록' 칸에서 갈라지는 곁가지. 토큰 하나의 KV 폭을 latent로 줄인다. 숫자는 DeepSeek-V2 설정이다. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-mla",
  ...chain({
    tag: "MLA 압축",
    question: "복원 없이 같을까?",
    zoom: { path: ["1권 이론", "넓히기", "긴 문맥"], origin: { x: 66, y: 25 } },
    branch: true,
    nodes: [
      ["from", "토큰 기록", "15장의 칸"],
      ["kv", "K·V 원본", "32,768개"],
      ["lat", "latent", "512개"],
      ["pos", "위치 벡터", "64개"],
      ["score", "점수 합", "내용+위치"],
      ["abs", "흡수", "미리 곱함"],
      ["cost", "교환", "곱셈 4배"],
    ],
    scenes: [
      { label: "갈림", title: "토큰마다 KV 32,768개를 576개로", subtitle: "15장 토큰 기록 칸의 곁가지", show: 3, on: ["kv"],
        takeaway: "**K·V 원본**을 저장하지 않고 같은 계산을 한다",
        narration: "15장의 토큰 기록 칸에서 갈라진다. 토큰 하나가 layer마다 남기는 K·V 원본은 32,768개 원소다.", mentions: ["토큰 기록", "K·V 원본"] },
      { label: "압축", title: "latent 512개 하나로 눌러 담는다", subtitle: "2절 · down/up-projection", show: 3, on: ["lat"], set: { kv: "복원 대상" },
        takeaway: "**latent** 하나를 모든 head가 공유한다",
        narration: "hidden state를 latent 512개로 내리고, 필요할 때만 head별 key·value를 되만든다.", mentions: ["latent"] },
      { label: "위치", title: "위치 벡터는 따로 64개", subtitle: "3절 · decoupled RoPE", show: 4, on: ["pos"],
        takeaway: "**위치 벡터**에만 RoPE를 건다",
        narration: "회전은 위치마다 달라 latent 경로를 깨므로, 위치 벡터 64개를 따로 만든다.", mentions: ["위치 벡터", "latent"] },
      { label: "점수", title: "내용 점수와 위치 점수를 더한다", subtitle: "4절 · 이어 붙인 내적", show: 5, on: ["score"],
        takeaway: "**점수 합**은 두 내적을 더한 값이다",
        narration: "이어 붙인 벡터의 내적은 부분끼리의 내적을 더한 것과 같아 점수 합으로 갈라진다.", mentions: ["점수 합"] },
      { label: "흡수", title: "복원 행렬을 query·output에 접는다", subtitle: "5절 · weight absorption", show: 6, on: ["abs"], set: { kv: "만들지 않음" },
        takeaway: "**흡수**로 decode에서 K·V를 만들지 않는다",
        narration: "결합법칙으로 up-projection을 미리 곱해 두는 흡수를 하면 latent 그대로 계산한다.", mentions: ["흡수", "latent"] },
      { label: "대가", title: "캐시 56.9배 감소, 곱셈은 늘어난다", subtitle: "6절 · 교환의 조건", show: 7, on: ["cost"], set: { lat: "576개 저장" },
        takeaway: "**교환**은 메모리에 묶인 decode에서 이득이다",
        narration: "내용 점수의 차원이 128에서 512로 늘어 head당 곱셈은 네 배가 된다. 메모리에 묶인 decode에서만 이 교환이 이득이다.", mentions: ["교환"] },
    ],
  }),
};
