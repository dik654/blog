import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #names — 이름 세 개와 Little 법칙 계산. 값은 본문 그대로다. */
const EPH = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "eph", label: "임시 포트", role, x: C[0], y: R[0], tone });
const TW = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "tw", label: "TIME_WAIT", role, x: C[1], y: R[0], tone });
const ERR = (role: string): ShortNode => ({ id: "err", label: "연결 오류", role, x: C[0], y: R[1], tone: "warn" });
const LAW = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "law", label: "Little 법칙", role, x: C[1], y: R[1], tone });
const CAP = (role: string): ShortNode => ({ id: "cap", label: "소켓 상한", role, x: C[1], y: R[2], tone: "warn" });

export const TCP_NAMES: ShortExplainerSpec = {
  id: "tcp-names",
  tag: "이름과 식",
  question: "몇 칸이 묶여 있을까?",
  scenes: [
    {
      label: "이름",
      title: "자동으로 받는 포트와 머무는 상태",
      subtitle: "ephemeral port",
      diagram: { nodes: [EPH("28,232개", "accent"), TW("60초 머묾", "accent"), ERR("다 묶이면?")], edges: [{ from: "eph", to: "tw" }], pulses: [{ from: "eph", to: "tw", kind: "request" }], highlight: ["eph", "tw"] },
      takeaway: "**임시 포트**는 먼저 끊으면 **TIME_WAIT**에 60초 묶인다",
      narration: "자동으로 받는 출발 포트가 ephemeral port, 곧 임시 포트다. 먼저 끊은 쪽이 머무는 상태가 TIME_WAIT다.",
      mentions: ["임시 포트", "TIME_WAIT", "60초"],
    },
    {
      label: "오류",
      title: "포트를 못 찾으면 돌아오는 번호",
      subtitle: "포트 고갈",
      diagram: { nodes: [EPH("모두 묶임"), TW("60초 머묾"), ERR("주소 배정 불가")], edges: [{ from: "eph", to: "tw" }, { from: "eph", to: "err" }], highlight: ["err"] },
      takeaway: "포트 고갈의 **연결 오류**는 EADDRNOTAVAIL이다",
      narration: "connect()가 포트를 못 찾으면 EADDRNOTAVAIL, 메시지로는 'Cannot assign requested address'라는 연결 오류를 돌려준다.",
      mentions: ["연결 오류"],
    },
    {
      label: "곱셈",
      title: "도착률에 체류 시간을 곱한다",
      subtitle: "600 × 60 = 36,000",
      diagram: { nodes: [EPH("모두 묶임"), TW("체류 60초"), ERR("주소 배정 불가"), LAW("600 × 60초")], edges: [{ from: "eph", to: "tw" }, { from: "eph", to: "err" }, { from: "tw", to: "law" }], highlight: ["law"] },
      takeaway: "**Little 법칙**으로 한순간 **36,000**칸이 필요하다",
      narration: "평균 도착률에 평균 체류 시간을 곱하면 안에 머무는 수가 된다는 것이 Little 법칙이다. 600 × 60초는 36,000이다.",
      mentions: ["Little 법칙", "600"],
      textOnly: ["36,000"],
    },
    {
      label: "넘침",
      title: "소켓 상한을 넘으면 TIME_WAIT 없이 닫는다",
      subtitle: "tcp_max_tw_buckets",
      diagram: { nodes: [EPH("모두 묶임"), TW("체류 60초"), ERR("주소 배정 불가"), LAW("600 × 60초", "base"), CAP("counter 증가")], edges: [{ from: "eph", to: "tw" }, { from: "eph", to: "err" }, { from: "tw", to: "law" }, { from: "law", to: "cap" }], highlight: ["cap"] },
      takeaway: "**소켓 상한**을 넘으면 counter만 올라가고 바로 닫힌다",
      narration: "N_TW가 tcp_max_tw_buckets라는 소켓 상한을 넘으면 넘친 연결은 TIME_WAIT 없이 닫히고 TcpExtTCPTimeWaitOverflow counter가 올라간다.",
      mentions: ["소켓 상한", "counter"],
    },
  ],
};
