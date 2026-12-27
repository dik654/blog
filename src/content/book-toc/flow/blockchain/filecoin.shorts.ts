import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_FILECOIN = {
  id: "bc-nav-filecoin", tag: "6권 파일 보관", question: "파일을 맡겼다는 약속과 지금 읽을 수 있다는 사실은 어떻게 다를까?",
  scenes: follow([
    {
      target: null, node: ["파일 보관", "보관할 파일", "확인한 보관"],
      title: "올려 둔 파일을 다음 달에도 읽을 수 있을까?", subtitle: "파일 한 개를 맡기고 되찾는 과정",
      takeaway: "**파일 보관**을 약속하는 일과 파일을 다시 가져오는 일을 구별한다.",
      narration: "파일의 이름과 보관 계약, 저장 위치를 구분한다. 약속한 기간에 남긴 기록을 찾는다. 저장 상태를 확인하는 절차와 파일을 직접 내려받는 경로를 나란히 본다. 두 경우에 필요한 자료가 어떻게 다른지 살핀다.",
      mentions: ["파일 보관"],
    },
    {
      target: "lotus", node: ["보관 약속", "파일 요청", "보관 기록"],
      title: "파일을 보냈다는 내역에서 무엇을 더 확인할까?", subtitle: "파일을 맡길 때 남는 기록",
      takeaway: "**파일 요청**이 어느 저장 구역에 어떤 조건으로 남았는지 살핀다.",
      narration: "파일을 보내고 보관을 맡긴 사람이 읽을 수 있는 기록과 네트워크가 결정한 블록을 대조한다.",
      mentions: ["파일 요청"],
    },
    {
      target: "proof-time", node: ["보관 확인", "저장한 자료", "시간별 기록"],
      title: "시간이 지난 뒤 보관 상태를 어떻게 확인할까?", subtitle: "저장한 사실을 확인하는 시간",
      takeaway: "처음 맡긴 날과 그 뒤에 남은 **시간별 기록**을 대조한다.",
      narration: "저장을 시작할 때 확인한 내용과 그 뒤 일정한 시점에 다시 확인한 내용을 나눠 적는다.",
      mentions: ["시간별 기록"],
    },
    {
      target: "file-services", node: ["자료 이용", "맡긴 자료", "되찾은 파일"],
      title: "파일을 다시 열 때 어떤 일이 일어날까?", subtitle: "자료를 다시 읽는 서비스",
      takeaway: "**맡긴 자료**가 저장 장치에서 앱까지 오는 길을 찾는다.",
      narration: "맡긴 자료를 필요한 순간에 읽어야 하는 서비스에서 보관 여부와 응답 가능성을 따로 살핀다.",
      mentions: ["맡긴 자료"],
    },
  ], fromParent(["6권 파일 보관"], 6), "맡긴 파일을 다시 찾는 날"),
} satisfies ShortExplainerSpec;
