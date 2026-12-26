import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #names — 기준 구성과 BOM의 범위 */
export const NAMES_FLOW: ShortExplainerSpec = {
  id: "b300-bom-names",
  tag: "B300 128 설계",
  question: "두 산출물은 어떻게 다른가?",
  scenes: [
    flowScene(
      { label: "기준 구성", title: "반복해 쓰는 표준 묶음", subtitle: "reference architecture",
        takeaway: "**기준 구성**은 반복해 쓰는 표준 묶음이다",
        narration: "반복 요구에 맞춰 다시 쓰는 표준 묶음이 기준 구성, 영어로 reference architecture다.",
        mentions: ["기준 구성", "반복 요구"] },
      [
        ["req", "요청 하나", "반복 요구", 0, 0, "base"],
        ["ref", "기준 구성", "표준 묶음", 1, 0, "accent"],
      ],
      ["req>ref"],
      ["ref"],
      "첫 번째 산출물",
    ),
    flowScene(
      { label: "BOM", title: "발주할 수 있는 행으로 펼친다", subtitle: "수량과 부품 번호",
        takeaway: "**BOM**은 발주할 수 있는 행의 목록이다",
        narration: "장비·수량·부품 번호·라이선스·케이블·예비품을 발주할 수 있는 행으로 펼치면 BOM, 곧 자재 명세서다.",
        mentions: ["BOM"] },
      [
        ["req", "요청 하나", "반복 요구", 0, 0, "base"],
        ["ref", "기준 구성", "표준 묶음", 1, 0, "store"],
        ["bom", "BOM", "장비·부품 번호", 1, 1, "accent"],
      ],
      ["req>ref", "ref>bom"],
      ["bom"],
    ),
    flowScene(
      { label: "빠짐", title: "서버 수만 적어서는 안 닫힌다", subtitle: "부속과 지원까지",
        takeaway: "**부속**과 지원·설치까지 닫아야 한다",
        narration: "광모듈 양 끝, 케이블 길이, 랙 부속, 전원 연결 같은 부속과 지원 기간·설치 서비스 같은 지원·설치 항목까지 빠짐없이 적는다.",
        mentions: ["부속", "지원·설치"] },
      [
        ["req", "요청 하나", "반복 요구", 0, 0, "base"],
        ["ref", "기준 구성", "표준 묶음", 1, 0, "store"],
        ["bom", "BOM", "장비·부품 번호", 1, 1, "store"],
        ["part", "부속", "광모듈·케이블", 0, 1, "accent"],
        ["sup", "지원·설치", "기간·서비스", 0, 2, "accent"],
      ],
      ["req>ref", "ref>bom", "bom>part", "part>sup"],
      ["part", "sup"],
    ),
    flowScene(
      { label: "한계", title: "기준 구성은 완성 설계가 아니다", subtitle: "현장은 따로",
        takeaway: "**현장 설계**는 기준 구성 뒤에 남는다",
        narration: "기준 구성은 설계의 출발점이다. 고객 현장에 맞춘 현장 설계는 따로 해야 한다.",
        mentions: ["기준 구성", "현장 설계"] },
      [
        ["req", "요청 하나", "반복 요구", 0, 0, "base"],
        ["ref", "기준 구성", "표준 묶음", 1, 0, "accent"],
        ["bom", "BOM", "장비·부품 번호", 1, 1, "store"],
        ["part", "부속", "광모듈·케이블", 0, 1, "base"],
        ["sup", "지원·설치", "기간·서비스", 0, 2, "base"],
        ["site", "현장 설계", "아직 남음", 1, 2, "accent"],
      ],
      ["req>ref", "ref>bom", "bom>part", "part>sup", "sup>site"],
      ["site", "ref"],
    ),
  ],
};
