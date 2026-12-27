import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 장면마다 상자를 하나씩 더하고, 앞 상자에서 새 상자로 분홍 원이 간다. 금액은 모두 글의 가정 사례다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[1] },
  { id: "c", x: C[1], y: R[1] },
  { id: "d", x: C[1], y: R[2] },
  { id: "e", x: C[0], y: R[2] },
] as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Text = Omit<ShortScene, "diagram">;

function flow(start: Box, steps: readonly (readonly [Box, Text])[]): ShortScene[] {
  return steps.map(([, text], index) => {
    const boxes = [start, ...steps.slice(0, index + 1).map(([box]) => box)];
    const last = boxes.length - 1;
    return {
      ...text,
      diagram: {
        nodes: boxes.map(([label, role, tone], i) => ({
          ...SLOTS[i],
          label,
          role,
          tone: tone ?? (i === last ? "accent" : "base"),
        })),
        edges: boxes.slice(1).map((_, i) => ({ from: SLOTS[i].id, to: SLOTS[i + 1].id })),
        pulses: [{ from: SLOTS[last - 1].id, to: SLOTS[last].id, kind: "request" }],
        highlight: [SLOTS[last].id],
      },
    };
  });
}

export const OPEN_FLOW: ShortExplainerSpec = {
  id: "pl-settle-open",
  tag: "세 선택지",
  question: "이 청구는 어떻게 끝날까?",
  scenes: flow(["사건 한 건", "1,200만 원"], [
    [["포기", "청구를 접음"], {
      label: "포기", title: "M은 청구를 접을 수 있다", subtitle: "첫째 선택 (가정 사례)",
      takeaway: "**포기**하면 분쟁은 기록에 남지 않을 수 있다",
      narration: "경보기 업체 V가 1,200만 원 요구를 거절했다. 가게 주인 M은 비용과 시간을 따져 보고 청구를 접는 포기를 고를 수 있다.",
      mentions: ["포기", "1,200만 원"],
    }],
    [["합의", "중간 금액"], {
      label: "합의", title: "둘이 중간 금액에 맞출 수 있다", subtitle: "둘째 선택",
      takeaway: "**합의**는 둘 다 받아들이는 금액이 있어야 한다",
      narration: "M과 V가 중간 금액에 동의하면 합의로 끝난다. 그 금액은 청구액이 그대로 정해 주지 않는다.",
      mentions: ["합의", "중간 금액"],
    }],
    [["재판", "책임과 금액"], {
      label: "재판", title: "법원에서 책임과 금액을 다툰다", subtitle: "셋째 선택",
      takeaway: "**재판**으로 갈 때의 값이 협상의 기준이 된다",
      narration: "합의가 안 되면 법원에서 책임과 금액을 다투는 재판이 있다. 승소 전망, 시간, 비용, 증거, 집행 가능성이 어느 길이 될지를 함께 정한다.",
      mentions: ["재판", "책임과 금액"],
    }],
  ]),
};

export const SELECTION_FLOW: ShortExplainerSpec = {
  id: "pl-settle-pick",
  tag: "선택효과",
  question: "기록에 남는 사건은?",
  scenes: flow(["전체 분쟁", "여러 사건"], [
    [["청구 전 포기", "소장에 없음"], {
      label: "포기", title: "포기한 청구는 소장에도 없다", subtitle: "첫째로 빠지는 사건",
      takeaway: "**청구 전 포기**는 기록에 보이지 않는다",
      narration: "전체 분쟁 가운데 시작하기 전에 접은 청구 전 포기 사건은 소장에도 남지 않는다.",
      mentions: ["청구 전 포기", "전체 분쟁"],
    }],
    [["판결 전 합의", "판결문에 없음"], {
      label: "합의", title: "대안값이 겹치면 판결 전에 끝난다", subtitle: "둘째로 빠지는 사건",
      takeaway: "**판결 전 합의**는 판결문을 남기지 않는다",
      narration: "M과 V처럼 대안값이 겹치는 사건은 판결 전 합의로 끝날 수 있다.",
      mentions: ["판결 전 합의"],
    }],
    [["재판 기록", "선택된 사건"], {
      label: "기록", title: "남는 것은 선택된 사건이다", subtitle: "비용·정보·전략을 거친 뒤",
      takeaway: "**재판 기록**은 무작위 표본이 아니다",
      narration: "비용, 정보 차이, 법적 불확실성, 전략적 목적을 거쳐 남은 사건이 재판 기록이 된다.",
      mentions: ["재판 기록"],
    }],
    [["50% 승률", "제한된 조건"], {
      label: "한계", title: "승률 50%는 일반 법칙이 아니다", subtitle: "말할 수 있는 범위",
      takeaway: "**50% 승률**은 제한된 조건의 예측이다",
      narration: "승률이 언제나 50% 근처라거나 애매한 사건만 남는다고 단정할 수 없다. 50% 승률은 대칭적 이해관계와 오차 같은 제한된 조건에서 나온다.",
      mentions: ["50% 승률", "제한된 조건"],
    }],
  ]),
};

export const PROCEDURE_FLOW: ShortExplainerSpec = {
  id: "pl-settle-proc",
  tag: "끝나는 방식",
  question: "누가 결론을 정할까?",
  scenes: flow(["M과 V", "분쟁"], [
    [["사적 합의", "당사자 계약"], {
      label: "사적 합의", title: "둘이 스스로 조건을 정한다", subtitle: "첫째 경로",
      takeaway: "**사적 합의**의 강제집행은 따로 확인한다",
      narration: "M과 V가 조건을 정하는 사적 합의는 계약이다. 어겼을 때 바로 강제집행할 수 있는지는 문서 형식과 법제에 따라 다르다.",
      mentions: ["사적 합의"],
    }],
    [["법원 조정", "조서에 남김"], {
      label: "조정", title: "합의를 조서에 적는다", subtitle: "둘째 경로 · 민사조정법",
      takeaway: "**법원 조정**은 재판상 화해와 같은 효력이 있다",
      narration: "민사조정법의 법원 조정은 합의사항을 조서에 남김으로써 성립하고 재판상 화해와 같은 효력이 있다. 모든 민간 조정에 해당한다는 뜻은 아니다.",
      mentions: ["법원 조정", "조서에 남김"],
    }],
    [["판결", "법원이 결정"], {
      label: "판결", title: "합의가 없으면 법원이 정한다", subtitle: "셋째 경로",
      takeaway: "**판결**은 법원이 증거와 법으로 결론을 정한다",
      narration: "합의가 없으면 법원이 증거와 법을 적용해 판결한다. 선례 효과와 항소, 집행 방식은 관할과 심급에 따라 다르다.",
      mentions: ["판결", "법원"],
    }],
  ]),
};

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pl-settle-end",
  tag: "남는 질문",
  question: "600만 원 합의면 끝일까?",
  scenes: flow(["600만 원", "합의 (가정)"], [
    [["범위 안", "456~848만"], {
      label: "범위", title: "계산은 범위 안이라는 것까지만 말한다", subtitle: "알 수 있는 것",
      takeaway: "**범위 안**이라고 공정하다는 뜻은 아니다",
      narration: "600만 원은 456만 원에서 848만 원 사이의 범위 안이다. 왜 456만 원이 아니라 600만 원인지는 이 계산이 답하지 않는다.",
      mentions: ["범위 안", "600만 원"],
    }],
    [["정보·접근", "따로 확인"], {
      label: "정보", title: "알고 고른 합의인지 살핀다", subtitle: "계산 밖의 확인",
      takeaway: "**정보·접근**의 차이는 따로 확인한다",
      narration: "M이 충분한 정보를 가졌는지, 포기하는 권리를 이해했는지, 반복 당사자인 V가 자료와 시간을 더 가졌는지 정보·접근을 살핀다.",
      mentions: ["정보·접근"],
    }],
    [["판결의 몫", "공익·압박"], {
      label: "판결", title: "판결이 필요한 사건도 있다", subtitle: "합의가 많다고 좋은 것은 아니다",
      takeaway: "**판결의 몫**은 합의가 대신하지 못할 수 있다",
      narration: "공익적 기준을 만들거나 정보 차이를 풀거나 감당할 수 없는 압박을 막으려면 판결이 필요할 수 있다. 이것이 판결의 몫이다.",
      mentions: ["판결의 몫"],
    }],
  ]),
};
