import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_REMOTE_VIEW = {
  id: "bc-nav-remote-view", tag: "2부 외부 결과", question: "다른 컴퓨터가 돌려준 값은 믿어도 될까?",
  scenes: follow([
    {
      target: null, node: ["외부 결과", "외부 응답", "대조한 결과"],
      title: "다른 곳에서 처리한 결과 확인", subtitle: "외부 응답 → 대조한 결과",
      takeaway: "**외부 응답**이 가리키는 블록과 내가 확인한 자료를 대조한다.",
      narration: "처리 결과가 다른 체인이나 서버에서 왔다면 원본 자료와 대조할 수 있는 지점을 찾아낸다.",
      mentions: ["외부 응답"],
    },
    {
      target: "rollup-entry", node: ["롤업", "거래 묶음", "정산 기록"],
      title: "묶음으로 처리한 거래의 자료는 어디에 남을까?", subtitle: "롤업의 자료와 정산",
      takeaway: "**거래 묶음**을 게시한 때와 자산을 인출할 수 있는 때는 다를 수 있다.",
      narration: "롤업이 남긴 자료의 복원 여부와 비용을 살핀 뒤 거래 확정과 인출 완료를 구분한다.",
      mentions: ["거래 묶음"],
    },
    {
      target: "light-start", node: ["시작점", "기준 블록", "갱신한 기록"],
      title: "전체 기록을 받지 않고 어디부터 확인할까?", subtitle: "Helios가 처음 읽는 블록",
      takeaway: "**기준 블록**에서 출발해 새 자료를 확인한 뒤 저장한 기록을 갱신한다.",
      narration: "시작할 기록을 하나 정하고 새로 도착한 갱신 자료를 확인한 뒤 저장한 값이 달라지는 시점을 찾는다.",
      mentions: ["기준 블록"],
    },
    {
      target: "light-answer", node: ["응답 확인", "조회할 값", "검토한 응답"],
      title: "원격에서 받은 값과 직접 계산한 값은 어떻게 다를까?", subtitle: "원격 조회와 호출 결과",
      takeaway: "**조회할 값**이 계정에 남은 값인지 호출로 계산할 값인지 먼저 가른다.",
      narration: "계정 조회와 코드 호출을 나란히 놓고 각 요청이 참조한 상태와 설정을 확인한다.",
      mentions: ["조회할 값"],
    },
    {
      target: "front-source", node: ["화면의 출처", "화면의 값", "응답한 곳"],
      title: "같은 화면이라도 어떤 프로그램이 답했는지 알 수 있을까?", subtitle: "지갑 화면과 제공자의 역할",
      takeaway: "**화면의 값**을 확인할 때는 요청에 답한 곳과 화면을 만든 코드의 출처를 함께 본다.",
      narration: "지갑이 선택한 제공자와 사용자가 실제로 불러온 화면 코드의 출처를 따로 확인한다.",
      mentions: ["화면의 값"],
    },
  ], fromParent(["2권 이더리움", "2부 외부 결과"], 2)),
} satisfies ShortExplainerSpec;
