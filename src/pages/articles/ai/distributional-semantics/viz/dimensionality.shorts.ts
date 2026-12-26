import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #dimensionality — PPMI 행렬을 SVD로 분해하고 큰 두 방향만 남긴다.
 * 숫자는 본문 그대로: 특이값 1.335·0.590·0.288, 버린 오차 0.288²≈0.083, 고양이–강아지 코사인 0.616 → 1.
 */
const n = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const DISTRIBUTIONAL_SVD_SHORT: ShortExplainerSpec = {
  id: "dist-svd-head",
  tag: "압축 · SVD",
  question: "PPMI 행렬에서 방향을 줄이면 무엇이 남고 무엇이 사라질까?",
  scenes: [
    {
      label: "분해",
      title: "행렬을 방향 몇 개의 합으로 풀어 쓴다",
      subtitle: "SVD는 함께 움직이는 패턴을 모은다",
      diagram: {
        nodes: [n("mat", "PPMI 행렬", "3×3", C[0], R[0], "store"), n("svd", "SVD", "방향으로 분해", C[1], R[0], "accent"), n("word", "단어 벡터", "짧은 좌표", C[1], R[1], "muted")],
        edges: [{ from: "mat", to: "svd" }, { from: "svd", to: "word" }],
        pulses: [{ from: "mat", to: "svd", kind: "payload" }],
        highlight: ["svd"],
      },
      takeaway: "**SVD**가 행렬을 크기순 방향으로 나눈다",
      narration: "3×3 PPMI 행렬을 SVD에 넣으면 함께 변하는 행과 열의 패턴이 방향 세 개로 나뉘어 나온다. 이 방향 가운데 큰 쪽만 모으면 단어 벡터의 짧은 좌표가 된다.",
      mentions: ["PPMI 행렬", "3×3", "SVD", "단어 벡터"],
    },
    {
      label: "특이값",
      title: "방향마다 크기가 다르다",
      subtitle: "1.335, 0.590, 0.288",
      diagram: {
        nodes: [n("mat", "PPMI 행렬", "3×3", C[0], R[0], "muted"), n("svd", "SVD", "방향으로 분해", C[1], R[0]), { ...n("val", "특이값", "1.335 · 0.590 · 0.288", C[0], R[1], "accent"), w: 284 }],
        edges: [{ from: "mat", to: "svd", dir: "none" }, { from: "svd", to: "val" }],
        pulses: [{ from: "svd", to: "val", kind: "payload" }],
        highlight: ["val"],
      },
      takeaway: "특이값은 **1.335 · 0.590 · 0.288**이다",
      narration: "이 글의 행렬에서 특이값은 약 1.335 · 0.590 · 0.288이다. 값이 클수록 행렬의 변화를 많이 설명하는 방향이다.",
      mentions: ["특이값", "1.335 · 0.590 · 0.288"],
    },
    {
      label: "둘만 남김",
      title: "큰 두 방향만 남기고 하나는 버린다",
      subtitle: "k=2",
      diagram: {
        nodes: [n("svd", "SVD", "방향으로 분해", C[1], R[0], "muted"), { ...n("val", "특이값", "1.335 · 0.590 · 0.288", C[0], R[1]), w: 284 }, n("keep", "남긴 방향", "1.335·0.590", C[0], R[2], "store"), n("drop", "버린 방향", "0.288", C[1], R[2], "warn")],
        edges: [{ from: "svd", to: "val", dir: "none" }, { from: "val", to: "keep" }, { from: "val", to: "drop", dashed: true }],
        pulses: [{ from: "val", to: "keep", kind: "payload" }],
        highlight: ["keep", "drop"],
      },
      takeaway: "**0.288** 방향이 고양이와 강아지의 차이 축이었다",
      narration: "k=2로 두면 남긴 방향은 1.335·0.590이고 버린 방향은 0.288이다. 버리는 0.288은 고양이와 강아지의 반려·먹이 비율 차이를 표현하던 마지막 방향이다.",
      mentions: ["남긴 방향", "버린 방향", "0.288", "1.335·0.590"],
    },
    {
      label: "버린 오차",
      title: "버린 몫이 오차로 남는다",
      subtitle: "제곱 프로베니우스 오차",
      diagram: {
        nodes: [n("keep", "남긴 방향", "1.335·0.590", C[0], R[0], "muted"), n("drop", "버린 방향", "0.288", C[1], R[0], "warn"), n("err", "버린 오차", "0.288²≈0.083", C[1], R[1], "accent")],
        edges: [{ from: "drop", to: "err" }],
        pulses: [{ from: "drop", to: "err", kind: "payload" }],
        highlight: ["err"],
      },
      takeaway: "오차 **0.083**은 최소지만 그 방향이 쓸모없다는 뜻은 아니다",
      narration: "버린 방향의 제곱인 0.288²≈0.083이 근사로 생긴 버린 오차이다. 이 오차는 같은 크기의 근사 가운데 가장 작지만, 그 방향이 희귀한 의미 관계에 쓸모없다는 데까지는 말해 주지 않는다.",
      mentions: ["버린 오차", "0.288²≈0.083", "버린 방향"],
    },
    {
      label: "코사인",
      title: "차이 축이 사라져 두 단어가 같은 방향이 된다",
      subtitle: "고양이와 강아지의 코사인",
      diagram: {
        nodes: [n("drop", "버린 방향", "0.288", C[1], R[0], "warn"), n("pre", "압축 전", "코사인 0.616", C[0], R[1]), n("post", "압축 뒤", "코사인 1", C[1], R[1], "accent")],
        edges: [{ from: "pre", to: "post", label: "k=2" }, { from: "drop", to: "post", dashed: true }],
        pulses: [{ from: "pre", to: "post", kind: "payload" }],
        highlight: ["pre", "post"],
      },
      takeaway: "코사인 **0.616**이 압축 뒤 **1**이 된다",
      narration: "압축 전 고양이와 강아지의 PPMI 행은 코사인 0.616이다. 차이 축을 버린 k=2의 압축 뒤에는 두 행이 같은 방향이 되어 코사인 1이 되지만, 동의어라는 증거로는 쓸 수 없다.",
      mentions: ["압축 전", "압축 뒤", "코사인 0.616", "코사인 1", "k=2"],
    },
  ],
};
