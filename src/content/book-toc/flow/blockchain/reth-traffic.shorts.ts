import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_TRAFFIC = {
  id: "bc-nav-reth-traffic", tag: "3부 전파와 조립", question: "거래가 언제 다른 노드에서도 보일까?",
  scenes: follow([
    {
      target: null, node: ["전파와 조립", "들어온 거래", "밖에서 본 값"],
      title: "거래가 도착하고 블록이 바뀔 때", subtitle: "들어온 거래 → 밖에서 본 값",
      takeaway: "**들어온 거래**가 대기열을 거쳐 블록에 실린 뒤 조회되기까지 따라간다.",
      narration: "대기하던 거래가 블록에 들어가는 시점과 그 뒤에 장부를 읽는 서비스가 받는 정보를 살핀다.",
      mentions: ["들어온 거래"],
    },
    {
      target: "reth-arrivals", node: ["거래 대기", "받은 메시지", "대기 중 거래"],
      title: "받은 거래를 모두 대기열에 넣을까?", subtitle: "이웃이 보낸 거래와 대기열",
      takeaway: "**받은 메시지**에서 거래를 꺼내 어느 순서에 놓일지 살핀다.",
      narration: "이웃 노드와 주고받은 메시지에서 대기열에 들어간 거래를 찾고 기록이 바뀌면 어떤 거래를 다시 살필지 확인한다.",
      mentions: ["받은 메시지"],
    },
    {
      target: "reth-blob", node: ["블롭", "거래와 블롭", "남겨 둔 자료"],
      title: "블롭을 실은 거래가 장부에서 빠지면 자료는 어디로 갈까?", subtitle: "거래 본문과 따로 전한 자료",
      takeaway: "**거래와 블롭**이 각자 어느 곳에 얼마나 오래 남는지 확인한다.",
      narration: "거래와 별도로 전달된 자료가 저장되고 비용이 정해지는 과정을 본 뒤 블록이 교체될 때 어느 자료가 더 필요한지 확인한다.",
      mentions: ["거래와 블롭"],
    },
    {
      target: "reth-candidate", node: ["후보 조립", "후보 요청", "제시한 블록"],
      title: "어떤 거래 묶음을 다음 블록으로 제시할까?", subtitle: "블록 후보를 조립하는 곳",
      takeaway: "**후보 요청** 한 건에 대해 어떤 묶음이 기한 안에 준비됐는지 확인한다.",
      narration: "직접 만든 후보와 외부에서 받은 후보를 나란히 놓고 제때 도착하지 않으면 어떤 선택이 남는지 살핀다.",
      mentions: ["후보 요청"],
    },
    {
      target: "reth-output", node: ["조회 결과", "새 블록", "바뀐 조회값"],
      title: "노드가 다시 따라잡은 기록을 다른 프로그램도 알 수 있을까?", subtitle: "동기화와 바깥의 조회",
      takeaway: "**새 블록**을 받은 뒤 그 결과가 조회 응답과 다른 프로그램에 반영된다.",
      narration: "새 블록까지 따라잡는 과정에서 조회 요청의 답과 변경 알림을 받은 프로그램의 기록을 비교한다.",
      mentions: ["새 블록"],
    },
  ], fromParent(["3권 실행 노드", "3부 전파와 조립"], 3)),
} satisfies ShortExplainerSpec;
