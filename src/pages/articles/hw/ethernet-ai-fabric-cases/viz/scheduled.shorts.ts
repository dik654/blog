import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: scheduled-fabric. 허락(크레딧)을 받은 만큼만 셀로 쪼개 모든 길에 뿌리고 출구에서 재조립하는 패브릭.
 * 입구·출구 스위치 사이 한 구간만 그린다. 요청·크레딧은 분홍 원, 데이터(셀)는 하늘색 네모.
 */

const SRC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "src", label: "송신 서버", role, x: C[0], y: R[0], tone });
const IN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "in", label: "입구 스위치", role, x: C[1], y: R[0], tone });
const FAB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "fab", label: "패브릭 칩", role, x: C[0], y: R[1], tone });
const OUT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "out", label: "출구 스위치", role, x: C[1], y: R[2], tone });
const DST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dst", label: "수신 서버", role, x: C[0], y: R[2], tone });

export const SCHEDULED_FABRIC_SHORT: ShortExplainerSpec = {
  id: "ethernet-scheduled-fabric",
  tag: "사례 · 스케줄드 패브릭",
  question: "보내기 전에 허락을 받으면 무엇이 달라질까?",
  scenes: [
    {
      label: "줄",
      title: "입구에서 목적지별로 줄을 세웁니다",
      subtitle: "패브릭 안으로는 아직 보내지 않습니다",
      diagram: {
        nodes: [SRC("패킷을 보냄"), IN("목적지별 대기줄", "accent"), OUT("목적지 포트 담당", "muted")],
        edges: [{ from: "src", to: "in" }],
        pulses: [{ from: "src", to: "in", kind: "payload" }],
        highlight: ["in"],
      },
      takeaway: "패킷은 **입구 스위치**의 목적지별 줄에 섭니다",
      narration: "송신 서버가 보낸 패킷은 입구 스위치의 목적지별 대기줄에 섭니다. 패브릭 안으로 들어가려면 먼저 허락을 받아야 합니다.",
      mentions: ["입구 스위치", "목적지별 대기줄", "송신 서버"],
    },
    {
      label: "요청",
      title: "입구가 출구에 보낼 양을 알립니다",
      subtitle: "줄에 쌓인 만큼 크레딧을 요청합니다",
      diagram: {
        nodes: [SRC("패킷을 보냄", "muted"), IN("크레딧을 요청"), OUT("목적지 포트 담당")],
        edges: [{ from: "src", to: "in" }, { from: "in", to: "out", dir: "both" }],
        pulses: [{ from: "in", to: "out", kind: "request" }],
        highlight: ["out"],
      },
      takeaway: "입구가 출구에 **크레딧**을 요청합니다",
      narration: "줄에 패킷이 쌓이면 입구 스위치가 목적지 포트를 맡은 출구 스위치에 보낼 양을 알리며 크레딧을 요청합니다.",
      mentions: ["입구 스위치", "출구 스위치", "크레딧"],
    },
    {
      label: "허락",
      title: "출구는 받을 수 있는 만큼만 허락합니다",
      subtitle: "포트 속도에 맞춰 나눠 줍니다",
      diagram: {
        nodes: [SRC("패킷을 보냄", "muted"), IN("허락만큼 전송"), OUT("크레딧 발급", "accent")],
        edges: [{ from: "src", to: "in" }, { from: "in", to: "out", dir: "both" }],
        pulses: [{ from: "out", to: "in", kind: "request" }],
        highlight: ["out"],
      },
      takeaway: "출구가 줄 수 있는 만큼만 **허락**이 나갑니다",
      narration: "출구 스위치는 목적지 포트가 실제로 받아낼 수 있는 속도에 맞춰 크레딧을 나눠 줍니다. 여러 입구가 몰려도 합계는 포트 속도를 넘지 않습니다.",
      mentions: ["출구 스위치", "허락", "크레딧"],
    },
    {
      label: "셀",
      title: "허락받은 만큼 셀로 쪼개 모든 길에 뿌립니다",
      subtitle: "해시를 쓰지 않습니다",
      diagram: {
        nodes: [SRC("패킷을 보냄", "muted"), IN("패킷을 셀로 쪼갬"), FAB("셀을 전달", "accent"), OUT("셀을 받음")],
        edges: [{ from: "src", to: "in" }, { from: "in", to: "fab", label: "셀" }, { from: "fab", to: "out" }],
        pulses: [{ from: "in", to: "fab", kind: "payload" }, { from: "fab", to: "out", kind: "payload", delay: 0.9 }],
        highlight: ["fab"],
      },
      takeaway: "**셀**을 살아 있는 모든 길에 고르게 뿌립니다",
      narration: "입구 스위치는 크레딧을 받은 만큼만 패킷을 셀로 쪼개 살아 있는 모든 링크에 고르게 뿌립니다. 패브릭 칩은 목적지만 보고 셀을 넘깁니다.",
      mentions: ["패브릭 칩", "셀", "입구 스위치"],
    },
    {
      label: "조립",
      title: "출구에서 다시 조립해 순서대로 내보냅니다",
      subtitle: "서버의 NIC는 어긋남을 보지 못합니다",
      diagram: {
        nodes: [SRC("패킷을 보냄", "muted"), IN("패킷을 셀로 쪼갬", "muted"), FAB("셀을 전달", "muted"), OUT("패킷으로 조립", "accent"), DST("순서대로 도착")],
        edges: [{ from: "in", to: "fab" }, { from: "fab", to: "out" }, { from: "out", to: "dst", label: "조립" }],
        pulses: [{ from: "out", to: "dst", kind: "payload" }],
        highlight: ["dst"],
      },
      takeaway: "**출구 스위치**가 순서를 맞춰 NIC는 어긋남을 못 봅니다",
      narration: "출구 스위치가 셀을 패킷으로 다시 조립해 수신 서버에 순서대로 내보냅니다. 순서에 약한 표준 RoCE NIC를 그대로 써도 살포의 이득을 얻는 이유입니다.",
      mentions: ["출구 스위치", "수신 서버"],
    },
    {
      label: "대가",
      title: "대가는 빈 망에서도 허락을 기다리는 시간입니다",
      subtitle: "한 사업자의 측정 사례",
      diagram: {
        nodes: [SRC("패킷을 보냄", "muted"), IN("허락을 기다림", "warn"), OUT("크레딧 발급", "muted")],
        edges: [{ from: "in", to: "out", dir: "both", label: "왕복" }],
        marks: [{ x: 144, y: 118, text: "빈 망 왕복 22µs", tone: "warn", anchor: "middle" }],
        highlight: ["in"],
      },
      takeaway: "허락 왕복이 **기본 지연**으로 더해집니다",
      narration: "입구 스위치가 크레딧을 기다리는 왕복이 있어 아무도 쓰지 않는 망에서도 지연이 늘어납니다. Meta는 이 구조의 망에서 빈 망 왕복 22µs를 측정했습니다.",
      mentions: ["왕복", "빈 망 왕복 22µs", "입구 스위치"],
    },
  ],
};
