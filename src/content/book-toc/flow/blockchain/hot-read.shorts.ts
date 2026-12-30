import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_HOT_READ = {
  id: "bc-nav-hot-read", tag: "6장 자료 복원", question: "일부 조각만 도착했을 때 원래 파일을 읽을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["자료 복원", "도착한 조각", "읽을 수 있는 값"],
      title: "읽기 요청과 복원 가능성", subtitle: "도착한 조각 → 읽을 수 있는 값",
      takeaway: "**도착한 조각**으로 파일을 복원한 때와 실제로 앱에서 읽은 때를 구분한다.",
      narration: "자료를 복원할 조건을 살피고 보관 여부 확인과 빠른 읽기를 지원하는 서비스에서 남기는 기록을 본다.",
      mentions: ["도착한 조각"],
    },
    {
      target: "blockchain/erasure-coding", node: ["자료 조각", "도착한 조각", "복원한 자료"],
      title: "몇 조각이 오지 않아도 열어 볼 수 있을까?", subtitle: "도착한 조각 → 복원한 자료",
      takeaway: "**도착한 조각**을 표시하고 원문을 다시 읽을 수 있었는지 확인한다.",
      narration: "한 파일을 보내는 예에서 도착한 자리와 비어 있는 자리를 나눈다. 조각이 더 들어온 뒤 복원한 파일을 처음 보낸 파일과 대조한다.",
      mentions: ["도착한 조각"],
    },
    {
      target: "blockchain/filecoin-pdp", node: ["보관 확인", "리프 100개", "보관 영수증"],
      title: "PDP로 보관을 확인하면 어떤 기록이 남을까?", subtitle: "리프 100개 → 보관 영수증",
      takeaway: "**보관 영수증**에는 이번에 검사한 부분의 결과가 남는다.",
      narration: "두 조각에 든 리프 100개 중 전체 73번은 B의 13번이다. 정해진 표본을 모두 확인한 뒤 받은 보관 영수증과 파일을 직접 내려받은 기록을 구분한다.",
      mentions: ["리프 100개", "보관 영수증"],
    },
    {
      target: "blockchain/filecoin-storacha", node: ["업로드 경로", "올린 파일", "찾아온 파일"],
      title: "올린 파일은 어느 곳을 거쳐 돌아올까?", subtitle: "올린 파일 → 찾아온 파일",
      takeaway: "**올린 파일**의 이름을 따라 Storacha의 저장 경로와 조회 경로를 잇는다.",
      narration: "사용자가 보낸 자료가 받아들여진 시점을 찾는다. 다음에는 다른 곳에서 같은 이름으로 요청해 파일을 읽어 오는 경로를 확인한다.",
      mentions: ["올린 파일"],
    },
    {
      target: "blockchain/filecoin-onchain-cloud", node: ["서비스 묶음", "앱의 요청", "이용 기록"],
      title: "앱이 파일 하나를 요청하면 어떤 서비스가 움직일까?", subtitle: "앱의 요청 → 이용 기록",
      takeaway: "**앱의 요청**을 저장과 전송 등 실제로 이용한 항목으로 나눈다.",
      narration: "앱에서 파일을 연 기록 한 건을 고른다. Filecoin Onchain Cloud에서 자료 보관과 전달을 맡은 곳을 각각 짚는다.",
      mentions: ["앱의 요청"],
    },
  ], fromParent(["6권 파일 보관", "3부 자료 이용", "6장 자료 복원"], 1)),
} satisfies ShortExplainerSpec;
