import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #why-time-wait — 남기는 두 이유, 길이, half-open. 값은 본문 그대로다. */
const CLI = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "cli", label: "클라이언트", role, x: C[0], y: R[0], tone });
const SRV = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "srv", label: "서버", role, x: C[1], y: R[0], tone });
const OLD = (role: string): ShortNode => ({ id: "old", label: "옛 segment", role, x: C[0], y: R[1], tone: "warn" });
const LEN = (role: string): ShortNode => ({ id: "len", label: "대기 길이", role, x: C[1], y: R[1], tone: "store" });
const HALF = (role: string): ShortNode => ({ id: "half", label: "half-open", role, x: C[0], y: R[2], tone: "warn" });

export const TCP_WHY_WAIT: ShortExplainerSpec = {
  id: "tcp-why-wait",
  tag: "TIME_WAIT",
  question: "왜 바로 안 지울까?",
  scenes: [
    {
      label: "잃은 ACK",
      title: "마지막 ACK가 사라지면 FIN이 다시 온다",
      subtitle: "첫째 이유",
      diagram: { nodes: [CLI("TIME_WAIT", "accent"), SRV("FIN 다시"), LEN("60초")], edges: [{ from: "srv", to: "cli" }], pulses: [{ from: "srv", to: "cli", kind: "request" }], highlight: ["cli"] },
      takeaway: "**TIME_WAIT**가 남아야 ACK를 다시 보낼 수 있다",
      narration: "클라이언트가 연결을 이미 지웠다면 서버의 FIN에 RST로 답해 정상 종료가 오류가 된다. TIME_WAIT 소켓은 ACK를 다시 보내고 타이머를 새로 건다.",
      mentions: ["TIME_WAIT", "서버"],
    },
    {
      label: "늦은 것",
      title: "옛 연결의 segment가 늦게 도착할 수 있다",
      subtitle: "둘째 이유",
      diagram: { nodes: [CLI("재사용 늦춤"), SRV("같은 4-tuple"), OLD("늦게 도착")], edges: [{ from: "srv", to: "cli" }], highlight: ["old"] },
      takeaway: "**옛 segment**가 새 연결 데이터로 섞이지 않게 기다린다",
      narration: "같은 4-tuple로 바로 새 연결을 열면 옛 segment가 새 데이터로 받아들여질 수 있다. RFC 9293은 TIME_WAIT가 재사용 속도를 제한한다고 적는다.",
      mentions: ["옛 segment", "4-tuple"],
    },
    {
      label: "길이",
      title: "RFC는 4분, Linux는 60초",
      subtitle: "2 × MSL과 커널 상수",
      diagram: { nodes: [CLI("재사용 늦춤"), SRV("새 SYN 받음"), OLD("늦게 도착"), LEN("4분 vs 60초")], edges: [{ from: "srv", to: "cli" }], highlight: ["len"] },
      takeaway: "Linux의 **대기 길이**는 4분 대신 **60초** 상수다",
      narration: "RFC 9293의 대기 길이는 2 × MSL, 곧 4분이다. Linux는 60초를 쓰고, 서버는 순서 번호나 timestamp가 더 새로운 SYN을 받아 준다.",
      mentions: ["대기 길이", "60초", "SYN"],
    },
    {
      label: "잊은 쪽",
      title: "한쪽만 연결을 잊는 반대 방향의 문제",
      subtitle: "half-open",
      diagram: { nodes: [CLI("ESTABLISHED"), SRV("재부팅해 잊음"), OLD("늦게 도착"), LEN("4분 vs 60초"), HALF("보내야 드러남")], edges: [{ from: "srv", to: "cli" }], highlight: ["half"] },
      takeaway: "**half-open**은 데이터를 보내야 RST로 드러난다",
      narration: "한쪽이 재부팅으로 연결을 잊어도 다른 쪽은 ESTABLISHED로 믿는다. 보낼 데이터가 없으면 keepalive 같은 확인이 있어야 발견된다.",
      mentions: ["half-open", "ESTABLISHED"],
    },
  ],
};
