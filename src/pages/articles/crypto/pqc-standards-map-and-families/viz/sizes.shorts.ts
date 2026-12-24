import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(무엇이 큰가) → sizes(크기 표). 숫자는 ../../pqc-standards-map-and-families.tsx 머리 주석의 크기 표(바이트).
 * 각 상자는 "공개키 / 서명" 바이트 수다. 표준 문서·공식 사이트에서 열어 확인한 값이며 Ed25519만 잘 알려진 값(본문 확인 상자에 밝힘).
 */

const ED: ShortNode = { id: "ed", label: "Ed25519", role: "32 / 64 B", x: C[0], y: R[0], tone: "muted" };
const QC: ShortNode = { id: "qc", label: "양자컴퓨터", role: "Shor로 풀림", x: C[1], y: R[0], tone: "warn" };
const UNIT: ShortNode = { id: "unit", label: "읽는 법", role: "공개키 / 서명", x: C[0], y: R[1], tone: "muted" };
const MLDSA: ShortNode = { id: "mldsa", label: "ML-DSA-44", role: "1,312 / 2,420 B", x: C[1], y: R[1], tone: "accent" };
const FN: ShortNode = { id: "fn", label: "FN-DSA-512", role: "897 / 666 B", x: C[0], y: R[2], tone: "store" };
const SLH: ShortNode = { id: "slh", label: "SLH-DSA-128s", role: "32 / 7,856 B", x: C[1], y: R[2], tone: "accent" };
const SQ: ShortNode = { id: "sq", label: "SQIsign", role: "83 / 200 B", x: C[0], y: R[3], tone: "store" };
const GAP: ShortNode = { id: "gap", label: "빈 구석", role: "표준에는 없음", x: C[1], y: R[3], tone: "warn" };

export const PQC_SIZE_SHORT: ShortExplainerSpec = {
  id: "pqc-size-map",
  tag: "양자내성 서명의 크기",
  question: "양자내성 서명은 기존 서명보다 무엇이 얼마나 클까?",
  scenes: [
    {
      label: "기존",
      title: "기존 타원곡선 서명은 둘 다 아주 작습니다",
      subtitle: "공개키 32바이트, 서명 64바이트",
      diagram: { nodes: [ED, QC, UNIT], highlight: ["ed"] },
      takeaway: "**Ed25519**는 키 32, 서명 64바이트입니다",
      narration: "기존 Ed25519 서명은 공개키 32바이트에 서명 64바이트이고, 양자컴퓨터가 Shor 알고리즘으로 풀 수 있어 바꿔야 하는 쪽입니다. 이 크기가 비교의 기준점입니다.",
      mentions: ["Ed25519", "양자컴퓨터"],
    },
    {
      label: "ML-DSA",
      title: "격자 서명 ML-DSA-44는 둘 다 킬로바이트입니다",
      subtitle: "공개키 1,312, 서명 2,420바이트",
      diagram: { nodes: [ED, QC, UNIT, MLDSA], highlight: ["mldsa"] },
      takeaway: "**ML-DSA-44**는 키 1,312, 서명 2,420바이트입니다",
      narration: "표준이 된 격자 서명 ML-DSA-44는 공개키 1,312바이트에 서명 2,420바이트로, 서명이 Ed25519의 약 38배입니다.",
      mentions: ["ML-DSA-44"],
    },
    {
      label: "FN-DSA",
      title: "FN-DSA는 서명이 작지만 만들기가 어렵습니다",
      subtitle: "표준은 아직 개발 중",
      diagram: { nodes: [ED, QC, UNIT, MLDSA, FN], highlight: ["fn"] },
      takeaway: "**FN-DSA-512**는 키 897, 서명 666바이트입니다",
      narration: "같은 격자 계열의 FN-DSA-512는 서명이 666바이트로 작지만, 서명 절차의 실수 연산을 어떻게 고정할지 NIST가 아직 정하는 중이라 표준이 아닙니다.",
      mentions: ["FN-DSA-512"],
    },
    {
      label: "SLH-DSA",
      title: "해시 서명은 키가 작고 서명이 큽니다",
      subtitle: "공개키 32바이트, 서명 7,856바이트",
      diagram: { nodes: [ED, QC, UNIT, MLDSA, FN, SLH], highlight: ["slh"] },
      takeaway: "**SLH-DSA-128s**는 키 32, 서명 7,856바이트입니다",
      narration: "해시 함수만 믿는 SLH-DSA-128s는 공개키가 Ed25519와 같은 32바이트인 대신 서명이 7,856바이트입니다.",
      mentions: ["SLH-DSA-128s"],
    },
    {
      label: "SQIsign",
      title: "아이소제니 서명은 둘 다 작은 후보입니다",
      subtitle: "표준이 아니라 3라운드 후보",
      diagram: { nodes: [ED, QC, UNIT, MLDSA, FN, SLH, SQ], highlight: ["sq"] },
      takeaway: "**SQIsign**은 키 83, 서명 200바이트입니다",
      narration: "추가 서명 공모의 3라운드 후보 SQIsign은 공개키 83바이트에 서명 200바이트로 둘 다 작습니다. 아직 표준이 아니고 서명 한 번이 검증보다 약 8배 비쌉니다.",
      mentions: ["SQIsign"],
    },
    {
      label: "빈 구석",
      title: "표준이 된 서명에는 둘 다 작은 것이 없습니다",
      subtitle: "작음과 표준은 아직 만나지 않았습니다",
      diagram: { nodes: [ED, QC, UNIT, MLDSA, FN, SLH, SQ, GAP], highlight: ["gap"] },
      takeaway: "둘 다 작은 칸은 아직 **빈 구석**입니다",
      narration: "최종 표준인 ML-DSA와 SLH-DSA는 키나 서명 중 하나가 크고, 둘 다 작은 SQIsign은 후보이며 서명이 작은 FN-DSA는 표준 개발 중입니다. 그래서 빈 구석이 남습니다.",
      mentions: ["빈 구석", "SQIsign"],
    },
  ],
};
