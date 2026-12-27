import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_ACCOUNT_CHANGE = {
  id: "bc-nav-account-change", tag: "2장 규칙 변경", question: "계정이나 블록의 규칙을 바꾸는 제안은 언제 적용될까?",
  scenes: follow([
    {
      target: null, node: ["규칙 변경", "변경 제안", "적용 단계"],
      title: "계정과 블록 규칙의 변경", subtitle: "변경 제안 → 적용 단계",
      takeaway: "**변경 제안**에 담긴 규칙과 실제로 적용한 규칙을 구별한다.",
      narration: "계정이 거래를 승인하는 방법부터 블록을 조립하는 방식까지 변경 대상으로 삼은 부분과 적용 단계를 구분한다.",
      mentions: ["변경 제안"],
    },
    {
      target: "blockchain/aa-fundamentals", node: ["계정의 승인", "사용자 요청", "승인 여부"],
      title: "사용자 요청을 누가 받아들일까?", subtitle: "사용자 요청 → 승인 여부",
      takeaway: "**사용자 요청**을 전달하는 역할과 계정의 조건을 확인하는 역할을 나눈다.",
      narration: "사용자가 한 번 누른 버튼에서 시작한다. 요청이 어느 프로그램을 거쳐 계정에 이르고 승인된 뒤에야 무슨 일이 일어나는지 짚는다.",
      mentions: ["사용자 요청"],
    },
    {
      target: "blockchain/pq-account", node: ["계정 이전", "기존 계정", "이전한 상태"],
      title: "계정을 옮길 때 어느 기록을 이어 갈까?", subtitle: "기존 계정 → 이전한 상태",
      takeaway: "**기존 계정**의 거래 순번과 복구 설정을 이전 뒤의 기록과 비교한다.",
      narration: "계정에서 마지막으로 승인한 요청을 표시한다. 이전을 계획한 시점과 끝낸 시점 사이에 들어온 요청이 어느 기록에 남았는지 살핀다.",
      mentions: ["기존 계정"],
    },
    {
      target: "blockchain/glamsterdam-block-execution", node: ["블록 제안", "제안한 변경", "영향받는 단계"],
      title: "블록을 만드는 절차 중 어디가 달라질까?", subtitle: "제안한 변경 → 영향받는 단계",
      takeaway: "**제안한 변경**을 블록을 준비하고 실행하는 과정에 나누어 표시한다.",
      narration: "누가 블록 내용을 제시하는지 먼저 찾는다. 다음에는 실행할 때 접근한 자료를 어느 곳에 기록하자는 제안인지 살펴본다.",
      mentions: ["제안한 변경"],
    },
    {
      target: "blockchain/ethereum-future-roadmap", node: ["적용 시점", "규칙의 이름", "적용 단계"],
      title: "제안 이름만 보고 사용 중인지 알 수 있을까?", subtitle: "규칙의 이름 → 적용 단계",
      takeaway: "**적용 단계**를 읽을 때는 날짜와 대상 네트워크를 함께 본다.",
      narration: "제안서에 적힌 내용과 시험한 결과를 나누어 적는다. 실제 서비스에 적용됐다는 근거가 어느 시점의 기록인지 별도로 확인한다.",
      mentions: ["적용 단계"],
    },
  ], fromParent(["2권 이더리움", "1부 실행 규칙", "2장 규칙 변경"], 2)),
} satisfies ShortExplainerSpec;
