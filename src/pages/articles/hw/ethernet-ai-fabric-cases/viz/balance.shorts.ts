import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: scheduled-fabric의 "규모가 커지면 장애 처리가 문제입니다"(입력 균형). 예시 수는 본문이 든 예(들어오는 링크 4개, 나가는 링크 2개로 줄어듦)와 같다.
 * Meta의 설명을 따른 구조 그림이고 측정값이 아니다. 수렴 시간은 글에 없어 그리지 않는다. 철회·광고는 분홍 원, 데이터는 하늘색 네모.
 */

const UP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "up", label: "위쪽 장비", role, x: C[0], y: R[0], tone });
const DEV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dev", label: "중간 장비", role, x: C[0], y: R[1], tone });
const DST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dst", label: "목적지 쪽", role, x: C[0], y: R[2], tone });
const TOP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "top", label: "그 위 장비", role, x: C[1], y: R[0], tone });

export const SCHEDULED_INPUT_BALANCE_SHORT: ShortExplainerSpec = {
  id: "scheduled-input-balance",
  tag: "사례 · 스케줄드 패브릭",
  question: "나가는 링크가 줄어도 패브릭은 어떻게 과다 가입을 막을까?",
  scenes: [
    {
      label: "대칭",
      title: "들어오는 링크 4개와 나가는 링크 4개가 맞습니다",
      subtitle: "살포가 공평한 상태",
      diagram: {
        nodes: [UP("4개로 고르게"), DEV("들어옴 4 = 나감 4", "accent"), DST("정상")],
        edges: [{ from: "up", to: "dev", label: "4" }, { from: "dev", to: "dst", label: "4" }],
        pulses: [{ from: "up", to: "dev", kind: "payload" }, { from: "dev", to: "dst", kind: "payload", delay: 0.5 }],
        highlight: ["dev"],
      },
      takeaway: "들어오는 용량과 나가는 용량이 **같아야** 공평합니다",
      narration: "중간 장비로 들어오는 링크가 4개이고 목적지 쪽으로 나가는 링크도 4개일 때 위쪽 장비가 4개에 고르게 뿌려도 어느 링크도 넘치지 않습니다.",
      mentions: ["위쪽 장비", "중간 장비", "목적지 쪽"],
    },
    {
      label: "고장",
      title: "나가는 링크 둘이 죽어도 위쪽은 모릅니다",
      subtitle: "여전히 4개로 고르게 뿌립니다",
      diagram: {
        nodes: [UP("4개로 뿌리는 중"), DEV("들어옴 4 > 나감 2", "warn"), DST("링크 2개 남음")],
        edges: [{ from: "up", to: "dev", label: "4" }, { from: "dev", to: "dst", label: "2", dashed: true }],
        pulses: [{ from: "up", to: "dev", kind: "payload" }, { from: "up", to: "dev", kind: "payload", delay: 0.4 }],
        highlight: ["dev"],
      },
      takeaway: "줄어든 길로 **과다 가입** 2대 1이 생깁니다",
      narration: "목적지 쪽으로 나가는 링크 2개가 죽으면 중간 장비의 나가는 용량은 절반인데 위쪽 장비는 이를 모른 채 4개로 계속 뿌려, 들어오는 양이 나가는 양의 두 배인 과다 가입이 생깁니다.",
      mentions: ["위쪽 장비", "중간 장비", "목적지 쪽"],
    },
    {
      label: "철회",
      title: "중간 장비가 입력 링크 2개의 광고를 거둡니다",
      subtitle: "무작위로 고른 둘",
      diagram: {
        nodes: [UP("4개로 뿌리는 중", "muted"), DEV("도달성 광고 철회", "accent"), DST("링크 2개 남음", "muted")],
        edges: [{ from: "dev", to: "up", label: "철회" }, { from: "dev", to: "dst", dashed: true, label: "2" }],
        pulses: [{ from: "dev", to: "up", kind: "request" }],
        highlight: ["dev"],
      },
      takeaway: "들어오는 링크 둘의 **도달성 광고**를 거둡니다",
      narration: "중간 장비는 입력 링크 2개를 무작위로 골라 그 목적지의 도달성 광고를 중단해 들어오는 용량을 나가는 용량과 맞춥니다. 중앙에서 다시 계산하는 것이 아니라 광고를 거두는 신호가 전파됩니다.",
      mentions: ["중간 장비", "도달성 광고"],
    },
    {
      label: "50%",
      title: "위쪽 장비는 그 목적지로 절반만 보냅니다",
      subtitle: "광고가 사라진 링크는 쓰지 않습니다",
      diagram: {
        nodes: [UP("50% 용량만 씀", "accent"), DEV("들어옴 2 = 나감 2", "accent"), DST("링크 2개 남음")],
        edges: [{ from: "up", to: "dev", label: "2" }, { from: "dev", to: "dst", label: "2" }],
        pulses: [{ from: "up", to: "dev", kind: "payload" }, { from: "dev", to: "dst", kind: "payload", delay: 0.5 }],
        highlight: ["up"],
      },
      takeaway: "그 목적지로는 **50% 용량**만 쓰고 넘치지 않습니다",
      narration: "광고가 사라진 링크로는 보낼 길이 없어 위쪽 장비가 그 목적지로 쓰는 용량이 50%로 줄고, 들어오는 용량과 나가는 용량이 다시 같아져 중간 장비는 넘치지 않습니다.",
      mentions: ["위쪽 장비", "중간 장비", "50% 용량"],
    },
    {
      label: "더 위로",
      title: "같은 일이 그 위 장비로 전해집니다",
      subtitle: "층마다 같은 규칙",
      diagram: {
        nodes: [UP("2개로 보냄"), DEV("들어옴 2 = 나감 2"), DST("링크 2개 남음", "muted"), TOP("광고를 거둠", "accent")],
        edges: [{ from: "up", to: "dev", label: "2" }, { from: "up", to: "top", label: "철회" }],
        pulses: [{ from: "up", to: "top", kind: "request" }],
        highlight: ["top"],
      },
      takeaway: "철회가 **그 위 장비**까지 올라가 같은 규칙을 따릅니다",
      narration: "위쪽 장비도 들어오는 용량이 나가는 용량을 넘지 않게 맞추려고 그 위 장비에 대한 광고를 거둡니다. 이 철회가 층마다 이어져 패브릭 전체가 줄어든 용량에 맞춰집니다.",
      mentions: ["위쪽 장비", "그 위 장비", "철회"],
    },
  ],
};
