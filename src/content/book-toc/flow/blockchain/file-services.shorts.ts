import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_FILE_SERVICES = {
  id: "bc-nav-file-services", tag: "3부 자료 이용", question: "파일을 다시 열 때 어떤 일이 일어날까?",
  scenes: follow([
    {
      target: null, node: ["자료 이용", "맡긴 자료", "되찾은 파일"],
      title: "자료를 다시 읽는 서비스", subtitle: "맡긴 자료 → 되찾은 파일",
      takeaway: "**맡긴 자료**가 저장 장치에서 앱까지 오는 길을 찾는다.",
      narration: "맡긴 자료를 필요한 순간에 읽어야 하는 서비스에서 보관 여부와 응답 가능성을 따로 살핀다.",
      mentions: ["맡긴 자료"],
    },
    {
      target: "hot-read", node: ["자료 복원", "도착한 조각", "읽을 수 있는 값"],
      title: "일부 조각만 도착했을 때 원래 파일을 읽을 수 있을까?", subtitle: "읽기 요청과 복원 가능성",
      takeaway: "**도착한 조각**으로 파일을 복원한 때와 실제로 앱에서 읽은 때를 구분한다.",
      narration: "자료를 복원할 조건을 살피고 보관 여부 확인과 빠른 읽기를 지원하는 서비스에서 남기는 기록을 본다.",
      mentions: ["도착한 조각"],
    },
    {
      target: "file-app", node: ["앱 실행", "실행할 규칙", "네트워크 기록"],
      title: "저장망에서 요청을 계산하는 곳은 어디일까?", subtitle: "저장망의 앱과 별도 네트워크",
      takeaway: "**실행할 규칙**을 맡은 프로그램과 결과가 남는 망을 연결한다.",
      narration: "파일과 관련된 규칙을 실행하는 곳과 하위 네트워크의 기록을 구별한다.",
      mentions: ["실행할 규칙"],
    },
  ], fromParent(["6권 파일 보관", "3부 자료 이용"], 3), "다른 장치에서 파일 열기"),
} satisfies ShortExplainerSpec;
