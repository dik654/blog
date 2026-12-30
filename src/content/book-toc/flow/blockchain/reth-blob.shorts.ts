import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_BLOB = {
  id: "bc-nav-reth-blob", tag: "8장 블롭", question: "블롭을 실은 거래가 장부에서 빠지면 자료는 어디로 갈까?",
  scenes: follow([
    {
      target: null, node: ["블롭", "거래와 블롭", "남겨 둔 자료"],
      title: "거래 본문과 따로 전한 자료", subtitle: "거래와 블롭 → 남겨 둔 자료",
      takeaway: "**거래와 블롭**이 각자 어느 곳에 얼마나 오래 남는지 확인한다.",
      narration: "거래와 별도로 전달된 자료가 저장되고 비용이 정해지는 과정을 본 뒤 블록이 교체될 때 어느 자료가 더 필요한지 확인한다.",
      mentions: ["거래와 블롭"],
    },
    {
      target: "blockchain/reth-eip4844", node: ["거래와 첨부", "블롭 거래", "따로 보낸 자료"],
      title: "한 거래의 자료를 왜 두 곳에서 볼까?", subtitle: "블롭 거래 → 따로 보낸 자료",
      takeaway: "**블롭 거래**에 적힌 항목과 따로 보낸 자료를 연결한다.",
      narration: "거래 본문에는 블롭을 가리키는 32바이트가 있다. 본문과 따로 받은 자료에서 같은 번호의 항목을 찾아 두 기록이 한 쌍인지 확인한다.",
      mentions: ["블롭 거래"],
    },
    {
      target: "blockchain/reth-blob-admission", node: ["접수 시점", "도착한 자료", "대기열 등록"],
      title: "자료가 도착하면 바로 등록될까?", subtitle: "도착한 자료 → 대기열 등록",
      takeaway: "**도착한 자료**를 살피는 단계와 대기열에 쓰는 단계를 구별한다.",
      narration: "거래가 전부 도착한 시각과 노드에서 접수를 마친 시각을 표시한다. 대기 목록에 추가되는 순간에 어떤 기록이 함께 남는지 본다.",
      mentions: ["도착한 자료"],
    },
    {
      target: "blockchain/reth-blob-storage", node: ["첨부 보관", "맡긴 자료", "저장한 위치"],
      title: "첨부 자료를 어디에서 다시 찾을까?", subtitle: "맡긴 자료 → 저장한 위치",
      takeaway: "**맡긴 자료**가 남아 있는 동안 조회가 어떤 곳을 거치는지 본다.",
      narration: "거래를 가리키는 값으로 원래의 첨부 자료를 찾는다. 대기 중에 한 번, 관련 기록을 정리한 뒤에 한 번 더 같은 목록을 읽는다.",
      mentions: ["맡긴 자료"],
    },
    {
      target: "blockchain/eip4844-blob-fee", node: ["블롭 가격", "누적 사용량", "블롭 기본료"],
      title: "같은 거래에서 왜 두 가격을 읽을까?", subtitle: "누적 사용량 → 블롭 기본료",
      takeaway: "**블롭 기본료**를 정할 때 반영하는 사용량을 찾는다.",
      narration: "실행에 쓰는 가스와 블롭을 싣는 데 쓰는 가스를 나란히 기록한다. 각각 어떤 사용량을 다음 블록의 계산에 넘기는지 대조한다.",
      mentions: ["블롭 기본료"],
    },
    {
      target: "blockchain/reth-blob-reorg-release", node: ["블록 교체", "빠진 거래", "남겨 둔 첨부"],
      title: "빠졌던 거래의 첨부 자료도 다시 필요할까?", subtitle: "빠진 거래 → 남겨 둔 첨부",
      takeaway: "**빠진 거래**가 돌아올 때 함께 찾아야 하는 자료가 있다.",
      narration: "기존 블록과 새 블록의 거래 목록을 대조한다. 다시 처리할 거래의 첨부를 찾는 시점과 오래된 자료를 정리하는 시점을 표시한다.",
      mentions: ["빠진 거래"],
    },
  ], fromParent(["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], 2)),
} satisfies ShortExplainerSpec;
