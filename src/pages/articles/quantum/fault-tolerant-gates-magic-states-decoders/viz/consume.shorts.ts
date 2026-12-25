import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: consume(T를 직접 걸지 않고 매직 상태를 소비합니다).
 * 데이터 a|0⟩+b|1⟩을 제어, 매직 상태 |T⟩를 표적으로 CNOT을 걸고 표적을 재면, 결과 0이면 데이터에 T가 걸려 있고
 * 결과 1이면 T†가 걸린 것과 같아 S(Clifford) 한 번으로 고친다. 확률은 반반이다.
 */
const DATA = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "data", label: "데이터", role: "T를 받을 큐비트", x: C[0], y: R[0], tone });
const MAGIC = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "magic", label: "매직 상태", role: "T가 걸린 재료", x: C[1], y: R[0], tone });
const CNOT = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "cnot", label: "CNOT", role: "데이터가 제어, 재료가 표적", x: C[0], y: R[1], w: 284, tone });
const MEAS = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "meas", label: "표적 측정", role: "결과 0 또는 1, 확률은 반반", x: C[0], y: R[2], w: 284, tone });

export const FTQC_CONSUME_SHORT: ShortExplainerSpec = {
  id: "ftqc-magic-consume",
  tag: "결함 허용 계산",
  question: "부호 안에서 못 거는 T를 어떻게 얻을까?",
  scenes: [
    {
      label: "재료",
      title: "T가 걸린 상태를 미리 하나 만들어 둡니다",
      subtitle: "데이터는 T를 기다립니다",
      diagram: {
        nodes: [DATA(), MAGIC()],
        marks: [{ x: 144, y: 110, text: "T는 부호 안에서 직접 못 건다", tone: "warn", anchor: "middle" }],
        highlight: ["magic"],
      },
      takeaway: "**매직 상태**가 T를 대신 들고 있습니다",
      narration: "T를 걸어야 할 데이터 옆에, T가 이미 걸린 재료인 매직 상태를 하나 준비합니다. 연산 하나에 재료 하나가 쓰입니다.",
      mentions: ["매직 상태", "데이터"],
    },
    {
      label: "CNOT",
      title: "데이터와 재료를 CNOT으로 엮습니다",
      subtitle: "데이터가 제어, 재료가 표적",
      diagram: {
        nodes: [DATA("muted"), MAGIC("muted"), CNOT()],
        edges: [{ from: "data", to: "cnot" }, { from: "magic", to: "cnot" }],
        pulses: [{ from: "data", to: "cnot", kind: "payload" }, { from: "magic", to: "cnot", kind: "payload", delay: 0.5 }],
        highlight: ["cnot"],
      },
      takeaway: "**CNOT**은 부호가 허락하는 Clifford 연산입니다",
      narration: "데이터를 제어, 매직 상태를 표적으로 CNOT을 겁니다. 이 연산은 격자 수술로 부호 안에서 할 수 있는 Clifford 연산입니다.",
      mentions: ["CNOT", "데이터", "매직 상태"],
    },
    {
      label: "측정",
      title: "표적을 재면 결과가 0 또는 1입니다",
      subtitle: "재료는 여기서 소모됩니다",
      diagram: {
        nodes: [DATA("muted"), MAGIC("muted"), CNOT("base"), MEAS()],
        edges: [{ from: "cnot", to: "meas" }],
        pulses: [{ from: "cnot", to: "meas", kind: "request" }],
        highlight: ["meas"],
      },
      takeaway: "**표적 측정**의 결과는 반반입니다",
      narration: "표적을 측정하면 결과가 0이거나 1입니다. 재료는 이 측정으로 소모되고, 어느 쪽이 나올지는 반반입니다.",
      mentions: ["표적 측정"],
    },
    {
      label: "결과 0",
      title: "결과가 0이면 데이터에 T가 걸려 있습니다",
      subtitle: "보정이 필요 없습니다",
      diagram: {
        nodes: [
          DATA("muted"), MAGIC("muted"), CNOT("muted"), MEAS("base"),
          { id: "r0", label: "결과 0", role: "T가 걸림, 끝", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "meas", to: "r0" }],
        highlight: ["r0"],
      },
      takeaway: "**결과 0**이면 그대로 T가 걸린 상태입니다",
      narration: "결과가 0이면 데이터에 T가 걸린 상태가 남아 있습니다. 더 할 일이 없습니다.",
      mentions: ["결과 0"],
    },
    {
      label: "결과 1",
      title: "결과가 1이면 S를 한 번 더 겁니다",
      subtitle: "T의 반대가 걸려 S로 고칩니다",
      diagram: {
        nodes: [
          DATA("muted"), MAGIC("muted"), CNOT("muted"), MEAS("base"),
          { id: "r0", label: "결과 0", role: "T가 걸림, 끝", x: C[0], y: R[3], tone: "muted" },
          { id: "r1", label: "결과 1", role: "S 한 번으로 고침", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "meas", to: "r0" }, { from: "meas", to: "r1" }],
        highlight: ["r1"],
      },
      takeaway: "**결과 1**이면 Clifford인 S 하나로 T가 됩니다",
      narration: "결과가 1이면 T의 반대가 걸린 상태이고, Clifford인 S를 한 번 걸면 T와 같아집니다. 어느 쪽이든 부호가 허락하는 연산만 썼습니다.",
      mentions: ["결과 1"],
    },
  ],
};
