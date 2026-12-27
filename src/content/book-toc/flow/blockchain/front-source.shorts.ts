import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_FRONT_SOURCE = {
  id: "bc-nav-front-source", tag: "6장 화면의 출처", question: "같은 화면이라도 어떤 프로그램이 답했는지 알 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["화면의 출처", "화면의 값", "응답한 곳"],
      title: "지갑 화면과 제공자의 역할", subtitle: "화면의 값 → 응답한 곳",
      takeaway: "**화면의 값**을 확인할 때는 요청에 답한 곳과 화면을 만든 코드의 출처를 함께 본다.",
      narration: "지갑이 선택한 제공자와 사용자가 실제로 불러온 화면 코드의 출처를 따로 확인한다.",
      mentions: ["화면의 값"],
    },
    {
      target: "blockchain/kohaku-provider", node: ["지갑 연결", "같은 요청", "선택한 제공자"],
      title: "같은 버튼을 눌러도 누가 답할까?", subtitle: "같은 요청 → 선택한 제공자",
      takeaway: "지갑이 **선택한 제공자**에 따라 요청이 거치는 곳을 표시한다.",
      narration: "Kohaku가 화면에 보인 잔액에서 출발한다. 같은 호출을 받은 두 제공자가 어떤 경로를 통해 값을 돌려주었는지 거슬러 간다.",
      mentions: ["선택한 제공자"],
    },
    {
      target: "blockchain/kohaku-provider-validation", node: ["연결 변경", "바꾼 설정", "비교한 응답"],
      title: "제공자를 바꿔도 같은 값을 읽을까?", subtitle: "바꾼 설정 → 비교한 응답",
      takeaway: "**바꾼 설정**으로 응답을 받은 뒤 이전 설정의 결과와 대조한다.",
      narration: "비교에 쓸 블록과 계정을 먼저 고정한다. 두 응답에 차이가 있을 때 어떤 기록을 보존하고 어느 상태로 돌아갈지 살핀다.",
      mentions: ["바꾼 설정"],
    },
    {
      target: "blockchain/webcat-frontend-integrity", node: ["화면 코드", "배포 목록", "읽어 온 파일"],
      title: "사용자가 실제로 불러온 화면은 어느 판일까?", subtitle: "배포 목록 → 읽어 온 파일",
      takeaway: "**배포 목록**과 브라우저가 읽어 온 파일을 비교한다.",
      narration: "지갑이 어느 서버에 요청했는지 확인했다면 이번에는 지갑을 불러온 화면 자체를 본다. 배포자가 공개한 목록과 사용자에게 도착한 파일을 연결한다.",
      mentions: ["배포 목록"],
    },
  ], fromParent(["2권 이더리움", "2부 외부 결과", "6장 화면의 출처"], 4), "지갑의 잔액 표시 한 줄"),
} satisfies ShortExplainerSpec;
