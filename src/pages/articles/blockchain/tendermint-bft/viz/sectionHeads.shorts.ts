import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const VOTES: ShortExplainerSpec = {
  id: "bc86-svotes",
  tag: "두 표의 역할",
  question: "어떤 표를 합칠 수 있을까?",
  scenes: [
    {
      label: "대조",
      title: "서명한 표가 같은 대상을 가리킬까?",
      subtitle: "높이 120 · 0라운드",
      diagram: trace([["체인 ID", "같은 체인"], ["높이와 라운드", "120과 0"], ["투표 종류", "1차끼리"], ["블록 ID", "X에 모인 표"], ["서명 확인", "한 사람당 한 번"]]),
      takeaway: "**투표 종류**와 블록 ID를 확인해 X의 1차 투표만 모은다",
      narration: "체인 ID와 높이와 라운드가 같아도 투표 종류와 블록 ID가 다르면 합칠 수 없다. 서명 확인을 마친 각 검증자의 투표권을 한 번씩 센다.",
      mentions: ["투표 종류", "블록 ID"],
    },
    {
      label: "집계",
      title: "검증자 셋의 투표권을 더한다",
      subtitle: "검증자 네 명 중 V3는 지연",
      diagram: trace([["V0의 몫", "40"], ["V1의 몫", "30"], ["V2의 몫", "20"], ["세 사람의 합", "90"], ["X의 잠금", "1차 투표로 확인"]]),
      takeaway: "**세 사람의 합**이 90이므로 X의 잠금 근거가 생긴다",
      narration: "V0의 몫 40에 V1의 몫 30과 V2의 몫 20을 더한다. 세 사람의 합이 전체 100의 3분의 2를 넘으므로 이 표로 X에 잠길 수 있다.",
      mentions: ["V0의 몫", "세 사람의 합"],
    },
    {
      label: "판정",
      title: "nil 표도 X를 지지할까?",
      subtitle: "제안이 늦고 기존 잠금도 없는 경우",
      diagram: trace([["제안 지연", "확인할 근거 없음"], ["nil 표", "특정 블록 미지지"], ["X의 표", "X에 보낸 것만"], ["결정 조건", "2차로도 초과"]]),
      takeaway: "**nil 표**는 X의 표에 더할 수 없으며 빈 블록을 확정하지도 않는다",
      narration: "제안 지연으로 특정 블록을 지지할 근거가 없다면 nil 표를 보낼 수 있다. X의 표만 모아서 1차에 이어 같은 라운드의 2차 투표도 3분의 2를 넘어야 X를 결정한다.",
      mentions: ["nil 표", "X의 표"],
    },
  ],
};

export const WAIT: ShortExplainerSpec = {
  id: "bc86-swait",
  tag: "시간 초과",
  question: "시간만 지나면 풀릴까?",
  scenes: [
    {
      label: "대기",
      title: "제안자가 멈춰 대기 시간이 끝났다",
      subtitle: "이미 잠금이 있는 경우",
      diagram: trace([["제안 없음", "기한 경과"], ["결정 보류", "근거 부족"], ["다음 차례", "새 제안자"], ["기존 잠금", "그대로 유지"]]),
      takeaway: "**다음 차례**에도 기존 잠금을 지킨다",
      narration: "제안자가 멈춰 이번에 결정할 근거가 없으면 다음 차례로 넘어간다. 시간만 흘렀으므로 기존 잠금은 그대로다.",
      mentions: ["다음 차례", "기존 잠금"],
    },
    {
      label: "중단",
      title: "오프라인 상태가 길어지면 어떻게 될까?",
      subtitle: "전체 투표권의 3분의 1 이상이 빠졌다",
      diagram: trace([["온라인 몫", "최대 3분의 2"], ["필요한 몫", "3분의 2 초과"], ["투표 부족", "정족수 미달"], ["진행 중단", "충돌 결정 금지"]]),
      takeaway: "**온라인 몫**이 필요한 몫에 못 미치므로 기다려야 한다",
      narration: "온라인 몫은 아무리 많아도 3분의 2다. 필요한 몫을 채울 수 없어 합의가 멈추더라도 두 블록을 결정하는 일은 없어야 한다.",
      mentions: ["온라인 몫", "필요한 몫"],
    },
    {
      label: "회복",
      title: "합의가 다시 진행될 조건을 확인한다",
      subtitle: "부분 동기 환경 · GST 이후",
      diagram: trace([["통신 안정", "지연 상한 존재"], ["정직한 검증자", "투표권 충분"], ["유효한 제안", "기한 안에 도착"], ["두 번의 투표", "정족수 충족"]]),
      takeaway: "**통신 안정** 뒤 유효한 제안이 제때 와야 합의에 필요한 표를 모을 수 있다",
      narration: "통신 안정 이후에도 투표권을 충분히 가진 정직한 검증자들이 온라인에 있어야 한다. 유효한 제안이 제때 도착해 두 번의 투표가 각각 정족수를 채우면 블록을 결정한다.",
      mentions: ["통신 안정", "유효한 제안"],
    },
  ],
};
