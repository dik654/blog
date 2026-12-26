/** 본문 대응: #service-account-token, #egress, #control-matrix 절 머리 그림. 값은 본문의 예시다. */
import { sandboxFlow } from "../../shared/sandbox-flow.ts";

export const SBX_TOKEN = {
  id: "sbx-token",
  ...sandboxFlow({
  tag: "신원과 권한",
  question: "토큰이면 다 되는가?",
  nodes: {
    sa: ["Pod의 신원", "agent-reader", 0, 0],
    tok: ["짧은 토큰", "1시간·읽기 전용", 0, 1],
    authn: ["인증", "서명·만료 확인", 1, 1],
    rbac: ["RBAC", "jobs.get만", 1, 2],
    deny: ["secrets.get", "403 거절", 0, 2, "warn"],
  },
  edges: [["sa", "tok"], ["tok", "authn"], ["authn", "rbac"], ["rbac", "deny"]],
  scenes: [
    ["발급", "신원이 파일로 전달된다", "projected volume", "sa tok",
      "**짧은 토큰**에는 대상과 만료가 묶인다",
      "agent-reader라는 Pod의 신원이 만료 시간이 있는 짧은 토큰으로 Pod에 마운트된다.",
      ["agent-reader", "짧은 토큰"]],
    ["확인", "인증 다음에 규칙을 본다", "두 관문", "sa tok authn rbac",
      "**인증**만 끝났다고 권한이 생기지 않는다",
      "API server는 인증으로 주체를 확인한 뒤 RBAC에서 요청한 동작이 허용되는지 따진다.",
      ["인증", "RBAC"]],
    ["거절", "규칙에 없는 동작은 403이다", "같은 토큰", "sa tok authn rbac deny",
      "**secrets.get**은 규칙에 없어 거절된다",
      "같은 토큰으로 secrets.get을 요청하면 인증에 성공해도 403 거절이 돌아온다.",
      ["secrets.get", "403"]],
  ],
  }),
};

export const SBX_EGRESS = {
  id: "sbx-egress",
  ...sandboxFlow({
  tag: "외부 통신",
  question: "어디까지 연결되나?",
  nodes: {
    conn: ["바깥 연결", "Pod에서 시작", 0, 0],
    iso: ["egress 격리", "기본 차단", 0, 1],
    allow: ["gateway", "443만 허용", 1, 1],
    meta: ["metadata IP", "연결 차단", 0, 2, "warn"],
    fqdn: ["FQDN 규칙", "Cilium 확장", 1, 2],
  },
  edges: [["conn", "iso"], ["iso", "allow"], ["iso", "meta"], ["allow", "fqdn", true]],
  scenes: [
    ["차단", "먼저 바깥 연결을 닫는다", "기본값", "conn iso",
      "**egress 격리**를 켠 Pod는 기본이 차단이다",
      "Pod에서 나가는 바깥 연결은 egress 격리가 걸리면 일단 모두 막힌다.",
      ["바깥 연결", "egress 격리"]],
    ["허용", "필요한 목적지만 더한다", "허용 규칙 합집합", "conn iso allow meta",
      "**gateway** 연결만 열고 metadata IP는 막는다",
      "필요한 DNS와 object gateway의 443 연결만 더하고, metadata IP로 가는 길은 열지 않는다.",
      ["gateway", "metadata IP"]],
    ["확장", "도메인 이름 규칙은 별도 기능이다", "표준 밖", "conn iso allow meta fqdn",
      "**FQDN 규칙**은 표준 NetworkPolicy에 없다",
      "도메인 이름으로 허용하는 FQDN 규칙은 Cilium 같은 CNI 확장이 맡는다. 표준 정책은 IP와 port까지만 본다.",
      ["FQDN 규칙", "Cilium"]],
  ],
  }),
};

export const SBX_MATRIX = {
  id: "sbx-matrix",
  ...sandboxFlow({
  tag: "통제 행렬",
  question: "누가 정하고 언제 끝나나?",
  nodes: {
    k8s: ["API 동작", "RBAC 판단", 0, 0],
    net: ["외부 통신", "CNI·gateway", 0, 1],
    tmp: ["임시 파일", "kubelet", 1, 0],
    out: ["외부 결과", "storage 정책", 1, 1],
    check: ["실제 상태", "허용·거절·삭제", 0, 2],
  },
  scenes: [
    ["연결", "API와 통신은 판단자가 다르다", "두 효과", "k8s net",
      "**API 동작**과 외부 통신은 서로 다른 곳이 정한다",
      "API 동작은 API server의 RBAC이, 외부 통신은 CNI나 gateway가 허용한다.",
      ["API 동작", "외부 통신"]],
    ["파일", "흔적마다 수명이 다르다", "두 효과 더", "k8s net tmp out",
      "**임시 파일**과 외부 결과는 지워지는 때가 다르다",
      "임시 파일은 Pod가 삭제될 때 kubelet이 정리하지만, 외부 결과는 storage 쪽의 보존 정책을 따른다.",
      ["임시 파일", "외부 결과"]],
    ["확인", "객체가 있다는 것만으로는 부족하다", "마지막 점검", "k8s net tmp out check",
      "**실제 상태**를 허용·거절·삭제로 확인한다",
      "정책 객체가 있다고 적는 데서 멈추지 않고 실제 상태를 하나씩 확인한다.",
      ["실제 상태"]],
  ],
  }),
};
