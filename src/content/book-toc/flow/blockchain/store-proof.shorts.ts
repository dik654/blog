import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_STORE_PROOF = {
  id: "bc-nav-store-proof", tag: "4장 저장 증명", question: "보관을 시작할 때와 한참 뒤에 같은 질문을 할까?",
  scenes: follow([
    {
      target: null, node: ["저장 증명", "복제한 자료", "기간별 확인"],
      title: "복제본과 기간에 관한 기록", subtitle: "복제한 자료 → 기간별 확인",
      takeaway: "**복제한 자료**를 처음 맡은 때와 보관 중일 때 서로 다른 기록을 확인한다.",
      narration: "파일의 복제본을 만들었다는 증명과 보관이 이어지고 있다는 증명의 쓰임을 구분하고 확인 작업을 맡은 곳을 찾는다.",
      mentions: ["복제한 자료"],
    },
    {
      target: "blockchain/pos-theory", node: ["보관의 의미", "보관 약속", "확인할 조건"],
      title: "보관을 확인한다는 말에는 어떤 뜻이 담겼을까?", subtitle: "보관 약속 → 확인할 조건",
      takeaway: "**확인할 조건**에 따라 관찰할 대상과 시점이 다르다.",
      narration: "자료를 다시 읽을 수 있는지, 사본을 맡겼는지, 일정 기간 보관했는지 질문을 나눈다. 각각 어느 약속을 확인하려는지 표시한다.",
      mentions: ["확인할 조건"],
    },
    {
      target: "blockchain/filecoin-proofs", node: ["보관 시점", "섹터 A", "검증 기록"],
      title: "어제 맡긴 복제본을 오늘도 보관하고 있을까?", subtitle: "섹터 A → 검증 기록",
      takeaway: "**검증 기록**에서 처음 복제한 때와 나중에 보관을 확인한 때를 구별한다.",
      narration: "섹터 A에 전용 복제본을 만든 뒤 시간이 흘렀다. 오늘도 보관 중인지 확인하려면 어제 남긴 검증 기록에 이어 새로 확인한 결과가 필요하다.",
      mentions: ["섹터 A", "검증 기록"],
    },
    {
      target: "blockchain/proofs-porep", node: ["봉인 기록", "배정한 구역", "처리한 단계"],
      title: "봉인을 맡은 작업은 어디까지 끝났을까?", subtitle: "배정한 구역 → 처리한 단계",
      takeaway: "**배정한 구역** 하나가 처리되는 동안 작업 상태의 이름이 달라진다.",
      narration: "작업 목록에서 같은 구역에 관한 줄을 찾는다. 준비 작업과 마친 작업의 이름을 나란히 적고 어느 단계가 남았는지 확인한다.",
      mentions: ["배정한 구역"],
    },
    {
      target: "blockchain/proofs-post", node: ["제출 시점", "보관 중인 구역", "제출한 기록"],
      title: "일정표에 표시할 두 시점은 언제일까?", subtitle: "보관 중인 구역 → 제출한 기록",
      takeaway: "**제출 시점**을 기준으로 정기 확인과 블록 제안 때의 확인을 나눈다.",
      narration: "한 구역에 대한 기록을 두 줄로 펼친다. 정해진 기간마다 남기는 항목과 제안자에게 필요한 항목을 구별한다.",
      mentions: ["제출 시점"],
    },
    {
      target: "blockchain/proofs-snark", node: ["작업 완료", "요청한 작업", "완료 응답"],
      title: "작업을 마쳤다는 기록은 어디에 있을까?", subtitle: "요청한 작업 → 완료 응답",
      takeaway: "**완료 응답**과 그 결과를 프로그램이 반영한 시점을 나누어 본다.",
      narration: "계산을 요청한 쪽과 장치에서 작업을 맡은 쪽의 기록을 비교한다. 화면에 보인 처리 시간이 어느 구간을 가리키는지 짚는다.",
      mentions: ["완료 응답"],
    },
  ], fromParent(["6권 파일 보관", "2부 보관 확인", "4장 저장 증명"], 1)),
} satisfies ShortExplainerSpec;
