import type { CodeRef } from "@/components/code/types";
import pdpVerifierSol from "./codebase/pdp/src/PDPVerifier.sol?raw";
import simplePdpServiceSol from "./codebase/pdp/src/SimplePDPService.sol?raw";

export const codeRefs: Record<string, CodeRef> = {
  "pdp-verifier": {
    path: "src/PDPVerifier.sol · v3.5.0 excerpt",
    code: pdpVerifierSol,
    lang: "solidity",
    highlight: [5, 108],
    desc: "FilOzone PDP v3.5.0 계약의 일부다. 검사 시점을 확인한 뒤 난수로 전체 리프 번호를 정한다. 합계 트리에서 위치를 찾고 머클 증명을 검증한 다음 결과를 통지한다.",
    annotations: [
      {
        lines: [5, 17],
        color: "sky",
        note: "등록된 제공자와 검사 시점을 먼저 확인한다. 증명이 비어 있거나 제출 시점이 너무 이르면 멈춘다.",
      },
      {
        lines: [19, 31],
        color: "emerald",
        note: "비콘의 난수에서 시드를 얻는다. 시드·setId·순번을 해시해 데이터 묶음의 전체 리프 번호를 정한다.",
      },
      {
        lines: [52, 73],
        color: "amber",
        note: "합계 트리에서 전체 번호에 해당하는 조각과 그 안의 위치를 찾는다. 머클 경로를 따라 구한 값을 조각의 루트와 대조한다.",
      },
      {
        lines: [75, 108],
        color: "violet",
        note: "Filecoin 비콘에서 난수를 읽는 부분과 합계 트리에서 이진 탐색을 하는 부분을 확인한다.",
      },
    ],
  },
  "pdp-schedule": {
    path: "src/SimplePDPService.sol · v3.5.0 excerpt",
    code: simplePdpServiceSol,
    lang: "solidity",
    highlight: [5, 85],
    desc: "FilOzone PDP v3.5.0의 기본 수신 프로그램 일부다. 검증기가 통지한 증명의 개수와 제출 시간을 확인하고 증명이 없던 기간의 누락 기록을 남긴다.",
    annotations: [
      {
        lines: [5, 30],
        color: "sky",
        note: "한 기간에 중복 제출했거나 검사한 수가 부족하면 거부한다. 시작 전, 제출 가능 시간 전이나 마감 뒤에 낸 증명도 거부한다.",
      },
      {
        lines: [32, 49],
        color: "emerald",
        note: "첫 기간에는 다음 검사 시점이 허용 구간에 들어오는지 확인한다.",
      },
      {
        lines: [51, 85],
        color: "amber",
        note: "건너뛴 기간과 증명이 없던 직전 기간을 합쳐 FaultRecord를 남기고 다음 마감으로 넘어간다.",
      },
    ],
  },
};
