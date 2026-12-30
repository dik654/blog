import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_CATCH = {
  id: "bc-nav-prysm-catch", tag: "5장 동기화", question: "한동안 꺼 둔 노드는 어디부터 읽을까?",
  scenes: follow([
    {
      target: null, node: ["동기화", "이웃의 소식", "따라잡은 기록"],
      title: "이웃과 연결하고 따라잡기", subtitle: "이웃의 소식 → 따라잡은 기록",
      takeaway: "**이웃의 소식**에서 빠진 범위를 찾고 채운 뒤 현재 시점의 자료를 받는다.",
      narration: "연결할 이웃을 고르고 새 소식을 받는 과정과 비어 있는 과거 기록을 채우는 과정을 구분한다.",
      mentions: ["이웃의 소식"],
    },
    {
      target: "blockchain/prysm-p2p-libp2p", node: ["이웃 연결", "후보 목록", "연결한 이웃"],
      title: "오랜만에 켠 노드는 누구와 연결할까?", subtitle: "후보 목록 → 연결한 이웃",
      takeaway: "**후보 목록**에서 실제로 자료를 주고받을 이웃을 찾는다.",
      narration: "처음 발견한 주소를 모두 적는다. 연결을 마치고 같은 체인에 관한 자료를 보낼 수 있게 된 상대만 따로 표시한다.",
      mentions: ["후보 목록"],
    },
    {
      target: "blockchain/prysm-gossipsub", node: ["주제별 전달", "도착한 알림", "전달할 곳"],
      title: "누구에게 어느 소식을 전할까?", subtitle: "도착한 알림 → 전달할 곳",
      takeaway: "메시지의 주제를 보고 **전달할 곳**을 좁힌다.",
      narration: "슬롯 352의 블록 소식은 검증자의 표와 다른 주제로 온다. 블록을 검사하고 나면 어느 이웃에게 전할 수 있는지, 노드 안에서는 누가 받아 처리하는지 살핀다.",
      mentions: ["전달할 곳"],
    },
    {
      target: "blockchain/prysm-sync", node: ["기록 따라잡기", "빠진 구간", "현재의 기록"],
      title: "오래된 기록에서 어떻게 현재로 올까?", subtitle: "빠진 구간 → 현재의 기록",
      takeaway: "**빠진 구간**을 채운 뒤 지금 오는 블록을 처리한다.",
      narration: "마지막으로 저장한 블록과 이웃이 알려 준 끝 사이의 거리를 본다. 빠진 자료를 모으는 중에 도착한 새 소식도 어느 시점에 합쳐지는지 확인한다.",
      mentions: ["빠진 구간"],
    },
  ], fromParent(["4권 합의 노드", "3부 저장과 조회", "5장 동기화"], 1), "마지막으로 본 블록부터"),
} satisfies ShortExplainerSpec;
