import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PARALLEL_ORDER = {
  id: "bc-nav-parallel-order", tag: "4장 병렬 전파", question: "동시에 받은 묶음을 어떻게 한 줄에 놓을까?",
  scenes: follow([
    {
      target: null, node: ["병렬 전파", "여러 거래 묶음", "실행할 순서"],
      title: "여러 갈래로 도착한 거래", subtitle: "여러 거래 묶음 → 실행할 순서",
      takeaway: "**여러 거래 묶음**을 동시에 받아도 실제 실행할 순서는 따로 정한다.",
      narration: "거래 묶음들이 서로 가리키는 기록을 그린 뒤 누가 어떤 순서로 처리할지 확인한다.",
      mentions: ["여러 거래 묶음"],
    },
    {
      target: "blockchain/dag-consensus", node: ["참조 관계", "병렬로 온 묶음", "연결한 순서"],
      title: "한꺼번에 도착한 거래를 어떻게 펼칠까?", subtitle: "병렬로 온 묶음 → 연결한 순서",
      takeaway: "거래 묶음 사이의 **참조 관계**가 먼저 본 자료를 알려 준다.",
      narration: "여러 사람이 동시에 묶음을 내놓은 상태를 그린다. 서로 참조하는 관계가 정해져도 전체의 한 줄 순서가 곧바로 나오지는 않는다.",
      mentions: ["참조 관계"],
    },
    {
      target: "blockchain/narwhal-deep", node: ["원문 보관", "전파한 묶음", "보관한 증거"],
      title: "원문을 받았다는 사실은 어떻게 남길까?", subtitle: "전파한 묶음 → 보관한 증거",
      takeaway: "Narwhal은 **원문 보관**과 순서를 정하는 일을 나눈다.",
      narration: "거래 원문을 저장한 참여자와 그 원문에 대한 확인을 모은 참여자를 구분한다. 다른 노드가 나중에 무엇을 보고 원문을 찾을지 살핀다.",
      mentions: ["원문 보관"],
    },
    {
      target: "blockchain/bullshark-deep", node: ["기준 묶음", "보관한 증거", "정렬한 거래"],
      title: "어느 묶음부터 차례를 정할까?", subtitle: "보관한 증거 → 정렬한 거래",
      takeaway: "Bullshark는 **기준 묶음**과 그에 이어진 기록을 살핀다.",
      narration: "같은 참조 관계를 본 여러 노드가 거래의 차례를 어떻게 맞추는지 기준이 되는 묶음부터 따라간다.",
      mentions: ["기준 묶음"],
    },
    {
      target: "blockchain/tusk", node: ["건너뛴 차례", "첫 지도자 L1", "다시 찾은 순서"],
      title: "한 번 건너뛴 L1도 출력할 수 있을까?", subtitle: "첫 지도자 L1 → 다시 찾은 순서",
      takeaway: "나중에 확정한 L2에서 **첫 지도자 L1**로 이어지는 길을 찾는다.",
      narration: "첫 지도자 L1을 지지한 작성자는 한 명이다. 이번에는 L1을 건너뛴다. 다음 지도자 L2를 확정하고 부모를 따라가니 L1과 연결된다. 이때는 L1부터 출력한다.",
      mentions: ["첫 지도자 L1"],
    },
    {
      target: "blockchain/mysticeti", node: ["블록 참조", "나중에 온 블록", "확정할 기록"],
      title: "따로 증서를 만들지 않는다면?", subtitle: "나중에 온 블록 → 확정할 기록",
      takeaway: "Mysticeti는 다음 **블록 참조**에서 앞선 제안에 대한 반응을 읽는다.",
      narration: "노드가 보낸 블록에 앞선 묶음과의 관계가 어떻게 남는지 살핀다. 별도 증서를 모으던 경우와 결정 시점을 대조한다.",
      mentions: ["블록 참조"],
    },
  ], fromParent(["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], 2)),
} satisfies ShortExplainerSpec;
