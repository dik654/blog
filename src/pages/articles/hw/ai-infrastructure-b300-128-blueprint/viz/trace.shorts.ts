import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #mechanism — 질문, 실측, BOM 행, 시험, 공급 지연 */
export const TRACE_FLOW: ShortExplainerSpec = {
  id: "b300-trace",
  tag: "B300 128 설계",
  question: "질문은 어떻게 BOM이 되나?",
  scenes: [
    flowScene(
      { label: "질문", title: "업무 조건부터 묻는다", subtitle: "학습·추론·크기",
        takeaway: "장비보다 **업무 조건**을 먼저 묻는다",
        narration: "고객 질문을 받으면 업무 조건을 묻는다. 학습·추론 구분, 모델 크기, 정밀도, 데이터량, 목표 완료 시간, 동시성이다.",
        mentions: ["업무 조건", "고객 질문"] },
      [
        ["req", "요청 하나", "고객 질문", 0, 0, "base"],
        ["ask", "업무 조건", "모델·동시성", 1, 0, "accent"],
      ],
      ["req>ask"],
      ["ask"],
      "장비 목록보다 질문이 먼저",
    ),
    flowScene(
      { label: "MoE", title: "전체와 활성 가중치를 나눈다", subtitle: "MoE 모델이라면",
        takeaway: "**MoE 가중치**는 전체와 활성을 따로 적는다",
        narration: "MoE 가중치 가운데 전체는 저장·장치 상주량을, token당 활성은 계산·expert 통신량을 움직인다. 둘 다 context·batch·runtime state를 대신하지 못한다.",
        mentions: ["MoE 가중치"] },
      [
        ["req", "요청 하나", "고객 질문", 0, 0, "base"],
        ["ask", "업무 조건", "모델·동시성", 1, 0, "base"],
        ["moe", "MoE 가중치", "전체·활성", 1, 1, "accent"],
      ],
      ["req>ask", "ask>moe"],
      ["moe"],
    ),
    flowScene(
      { label: "실측", title: "한 대를 재고 16대로 넓힌다", subtitle: "계산·통신·I/O",
        takeaway: "**1대 실측** 뒤에 16대 검증이 온다",
        narration: "8-GPU 노드의 1대 실측을 얻고, 16대 검증에서 계산·통신·I/O가 어떻게 늘어나는지 본다.",
        mentions: ["1대 실측", "16대 검증"] },
      [
        ["req", "요청 하나", "고객 질문", 0, 0, "base"],
        ["ask", "업무 조건", "모델·동시성", 1, 0, "base"],
        ["moe", "MoE 가중치", "전체·활성", 1, 1, "base"],
        ["one", "1대 실측", "8-GPU 노드", 0, 1, "accent"],
        ["many", "16대 검증", "계산·통신·I/O", 0, 2, "accent"],
      ],
      ["req>ask", "ask>moe", "moe>one", "one>many"],
      ["one", "many"],
    ),
    flowScene(
      { label: "BOM 행", title: "행마다 요구와 시험을 잇는다", subtitle: "추적성",
        takeaway: "**BOM 한 행**은 요구와 시험에 이어진다",
        narration: "BOM 한 행마다 요구사항과 시험 항목의 ID를 붙여 왜 필요한지와 어떻게 합격시킬지를 적는다.",
        mentions: ["BOM 한 행"] },
      [
        ["req", "요청 하나", "고객 질문", 0, 0, "base"],
        ["ask", "업무 조건", "모델·동시성", 1, 0, "base"],
        ["moe", "MoE 가중치", "전체·활성", 1, 1, "base"],
        ["one", "1대 실측", "8-GPU 노드", 0, 1, "base"],
        ["many", "16대 검증", "계산·통신·I/O", 0, 2, "base"],
        ["row", "BOM 한 행", "요구·시험 ID", 1, 2, "accent"],
      ],
      ["req>ask", "ask>moe", "moe>one", "one>many", "many>row"],
      ["row"],
    ),
    flowScene(
      { label: "지연", title: "부품 하나가 늦으면 무엇이 막히나", subtitle: "공급 위험",
        takeaway: "**늦는 부품**마다 막히는 시험을 적는다",
        narration: "Logic·HBM·package·NIC·전력 가운데 늦는 부품이 생기면 어느 시험이 막히는지 적어야 장비 목록이 납품 계획이 된다.",
        mentions: ["늦는 부품"] },
      [
        ["req", "요청 하나", "고객 질문", 0, 0, "base"],
        ["ask", "업무 조건", "모델·동시성", 1, 0, "base"],
        ["moe", "MoE 가중치", "전체·활성", 1, 1, "base"],
        ["one", "1대 실측", "8-GPU 노드", 0, 1, "base"],
        ["many", "16대 검증", "계산·통신·I/O", 0, 2, "base"],
        ["row", "BOM 한 행", "요구·시험 ID", 1, 2, "store"],
        ["late", "늦는 부품", "막히는 시험", 1, 3, "accent"],
      ],
      ["req>ask", "ask>moe", "moe>one", "one>many", "many>row", "row>late"],
      ["late"],
    ),
  ],
};
