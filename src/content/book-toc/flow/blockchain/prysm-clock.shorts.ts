import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_CLOCK = {
  id: "bc-nav-prysm-clock", tag: "2장 시간 처리", question: "블록이 없는 동안에도 달라지는 값이 있을까?",
  scenes: follow([
    {
      target: null, node: ["시간 처리", "슬롯 시작", "갱신한 상태"],
      title: "슬롯 하나를 넘기는 과정", subtitle: "슬롯 시작 → 갱신한 상태",
      takeaway: "**슬롯 시작**부터 시간이 흘러 생긴 변화와 블록을 받아 생긴 변화를 나눈다.",
      narration: "한 슬롯을 지날 때와 여러 슬롯의 묶음인 에폭이 끝날 때의 처리에 블록을 받았을 때의 변화를 더해 본다.",
      mentions: ["슬롯 시작"],
    },
    {
      target: "blockchain/prysm-slot-processing", node: ["빈 슬롯", "현재 시간 칸", "다음 시간 칸"],
      title: "제안한 블록이 없어도 시계는 갈까?", subtitle: "현재 시간 칸 → 다음 시간 칸",
      takeaway: "**빈 슬롯**을 지나면서도 다음 시간 칸으로 넘어간다.",
      narration: "여러 슬롯을 일렬로 그린 뒤 블록이 오지 않은 칸을 비워 둔다. 묶음이 끝나는 경계를 지날 때 어떤 작업이 남는지 살핀다.",
      mentions: ["빈 슬롯"],
    },
    {
      target: "blockchain/prysm-epoch-processing", node: ["에폭 경계", "참여 내역", "갱신한 잔액"],
      title: "여러 슬롯을 한 번에 정리하는 때는?", subtitle: "참여 내역 → 갱신한 잔액",
      takeaway: "**에폭 경계**에서 참여 내역을 모아 잔액과 명단을 갱신한다.",
      narration: "검증자 한 명이 참여한 슬롯을 표시한다. 다음 묶음에 들어가기 직전의 잔액과 명단이 어떻게 달라졌는지 대조한다.",
      mentions: ["에폭 경계"],
    },
    {
      target: "blockchain/prysm-block-processing", node: ["블록 반영", "처리 전 상태", "처리 후 상태"],
      title: "제안한 블록이 도착하면 무엇을 고칠까?", subtitle: "처리 전 상태 → 처리 후 상태",
      takeaway: "**처리 전 상태**에 블록 내용을 반영해 달라진 항목을 찾는다.",
      narration: "시간이 흐른 것만으로 생긴 변화부터 확인한다. 이어 블록을 받은 뒤에만 생긴 변화를 옆 칸에 따로 적는다.",
      mentions: ["처리 전 상태"],
    },
  ], fromParent(["4권 합의 노드", "1부 시간과 상태", "2장 시간 처리"], 2), "두 에폭 사이의 빈 슬롯"),
} satisfies ShortExplainerSpec;
