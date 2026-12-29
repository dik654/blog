import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview, case, why, source-limit, limits, handoff 절 머리 그림.
 * 숫자는 모두 본문의 가정값이다(게이트 1.5 V, 문턱 0.5 V, k=1 mA/V², 양끝 0.2·0.8·1.0·1.5 V).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const MOS_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "el-mos-overview",
  tag: "1절 · 질문",
  question: "어디서 증가가 둔해질까?",
  scenes: [
    {
      label: "길",
      title: "절연된 전극 아래에 전자 길이 생긴다",
      subtitle: "앞 글에서 이어지는 그림",
      diagram: {
        nodes: [N("gate", "위 전극", "전자를 모음", C[0], R[0], "accent"), N("path", "전자 길", "표면의 양끝", C[0], R[1])],
        edges: [{ from: "gate", to: "path" }],
        highlight: ["gate"],
      },
      takeaway: "**위 전극**이 표면에 모이는 전자 수를 조절한다",
      narration: "절연된 위 전극 아래 표면에 전자가 모인다. 이번에는 그 전자 길의 양끝을 이어 전자를 흘린다.",
      mentions: ["위 전극", "전자 길"],
    },
    {
      label: "올리기",
      title: "양끝 전압을 올리면 처음에는 전류가 는다",
      subtitle: "한쪽 끝은 그대로 둔다",
      diagram: {
        nodes: [N("gate", "위 전극", "전자를 모음", C[0], R[0]), N("path", "전자 길", "표면의 양끝", C[0], R[1]), N("vds", "양끝 전압", "올린다", C[1], R[1], "accent"), N("cur", "전류", "늘어난다", C[1], R[2], "store")],
        edges: [{ from: "gate", to: "path" }, { from: "vds", to: "cur" }, { from: "path", to: "vds", dir: "none", dashed: true }],
        highlight: ["vds"],
      },
      takeaway: "**양끝 전압**을 올리면 전류도 따라 는다",
      narration: "한쪽 끝을 고정하고 다른 끝을 올려 양끝 전압을 키우면, 전류는 처음에는 늘어난다.",
      mentions: ["양끝 전압", "전류"],
    },
    {
      label: "둔화",
      title: "어느 지점부터는 증가가 작아진다",
      subtitle: "길 끝에서 달라지는 것은?",
      diagram: {
        nodes: [N("gate", "위 전극", "전자를 모음", C[0], R[0]), N("path", "전자 길", "끝이 변한다", C[0], R[1], "warn"), N("vds", "양끝 전압", "더 올린다", C[1], R[1]), N("cur", "전류", "증가가 작음", C[1], R[2], "warn")],
        edges: [{ from: "gate", to: "path" }, { from: "vds", to: "cur" }, { from: "path", to: "vds", dir: "none", dashed: true }],
        highlight: ["cur", "path"],
      },
      takeaway: "답은 **전자 길**의 끝에서 찾는다",
      narration: "어느 지점부터는 전류 증가가 작아진다. 전자 길의 끝에서 무엇이 달라지는지 본문에서 따라간다.",
      mentions: ["전자 길", "전류"],
    },
  ],
};

export const MOS_CASE_SHORT: ShortExplainerSpec = {
  id: "el-fet-case",
  tag: "3절 · 사례",
  question: "세 전압에서 전류는?",
  scenes: [
    {
      label: "가정",
      title: "게이트 1.5 V에서 문턱 0.5 V를 뺀다",
      subtitle: "모든 수치는 가정이다",
      diagram: {
        nodes: [N("gate", "게이트", "1.5 V", C[0], R[0]), N("th", "문턱", "0.5 V", C[1], R[0]), N("ov", "여분 전압", "1.0 V", C[0], R[1], "accent")],
        edges: [{ from: "gate", to: "ov" }, { from: "th", to: "ov" }],
        highlight: ["ov"],
      },
      takeaway: "(가정) **여분 전압** 1.0 V가 길을 만드는 여유다",
      narration: "(가정) 게이트 1.5 V에서 문턱 0.5 V를 빼면 여분 전압은 1.0 V다. 비례값 k는 1 mA/V²로 묶는다.",
      mentions: ["게이트", "문턱", "여분 전압"],
    },
    {
      label: "0.2 V",
      title: "양끝 0.2 V에서는 0.18 mA",
      subtitle: "다른 끝과 바탕은 0 V",
      diagram: {
        nodes: [N("gate", "게이트", "1.5 V", C[0], R[0]), N("th", "문턱", "0.5 V", C[1], R[0]), N("ov", "여분 전압", "1.0 V", C[0], R[1]), N("a", "0.2 V", "0.18 mA", C[0], R[2], "accent")],
        edges: [{ from: "gate", to: "ov" }, { from: "th", to: "ov" }, { from: "ov", to: "a" }],
        highlight: ["a"],
      },
      takeaway: "양끝 **0.2 V**이면 0.18 mA",
      narration: "바탕과 한쪽 끝을 0 V에 두고 다른 끝을 0.2 V로 하면 0.18 mA가 흐른다.",
      mentions: ["0.2 V", "0.18 mA"],
    },
    {
      label: "1.0·1.5 V",
      title: "1.0 V와 1.5 V는 둘 다 0.5 mA",
      subtitle: "긴 채널의 이상 모델",
      diagram: {
        nodes: [N("gate", "게이트", "1.5 V", C[0], R[0]), N("th", "문턱", "0.5 V", C[1], R[0]), N("ov", "여분 전압", "1.0 V", C[0], R[1]), N("a", "0.2 V", "0.18 mA", C[0], R[2]), N("b", "1.0 V", "0.5 mA", C[1], R[2], "accent"), N("c", "1.5 V", "0.5 mA", C[1], R[3], "accent")],
        edges: [{ from: "gate", to: "ov" }, { from: "th", to: "ov" }, { from: "ov", to: "a" }, { from: "a", to: "b" }, { from: "b", to: "c" }],
        highlight: ["b", "c"],
      },
      takeaway: "**1.5 V**까지 올려도 0.5 mA 그대로다",
      narration: "1.0 V에서는 0.5 mA이고, 1.5 V로 더 올려도 이상 모델에서는 0.5 mA다. 이유는 출구 쪽 전하에 있다.",
      mentions: ["1.0 V", "1.5 V", "0.5 mA"],
    },
  ],
};

export const MOS_WHY_SHORT: ShortExplainerSpec = {
  id: "el-fet-why",
  tag: "5절 · 이유",
  question: "왜 두 전압이 다 필요한가?",
  scenes: [
    {
      label: "모으기만",
      title: "전극만 올리면 순전류는 0",
      subtitle: "양끝에 전압 차가 없을 때",
      diagram: {
        nodes: [N("gate", "게이트", "전자를 모음", C[0], R[0], "accent"), N("end", "양끝 전압", "0 V", C[1], R[0]), N("cur", "순전류", "0", C[0], R[2], "warn")],
        edges: [{ from: "gate", to: "cur" }],
        highlight: ["cur"],
      },
      takeaway: "모으기만 하면 **순전류**는 0이다",
      narration: "게이트만 올려 전자를 모아도 양끝 전압 차이가 없으면 이 정적 모델의 순전류는 0이다.",
      mentions: ["게이트", "양끝 전압", "순전류"],
    },
    {
      label: "옮기기만",
      title: "전압 차만으로는 전자 층이 안 생긴다",
      subtitle: "길의 전하와 전기장이 함께",
      diagram: {
        nodes: [N("gate", "게이트", "꺼짐", C[0], R[0], "muted"), N("end", "양끝 전압", "있음", C[1], R[0], "accent"), N("layer", "전자 층", "안 생김", C[0], R[1], "warn"), N("cur", "순전류", "흐를 길 없음", C[0], R[2], "warn")],
        edges: [{ from: "gate", to: "layer" }, { from: "layer", to: "cur" }],
        highlight: ["layer"],
      },
      takeaway: "**전자 층**은 저절로 생기지 않는다",
      narration: "양끝 전압만 준다고 원하는 표면 전자 층이 생기지는 않는다. 길의 전하와 전기장을 함께 알아야 한다.",
      mentions: ["양끝 전압", "전자 층"],
    },
    {
      label: "둘의 다툼",
      title: "힘은 커지고 출구 전하는 줄어든다",
      subtitle: "그래서 증가가 둔해진다",
      diagram: {
        nodes: [N("gate", "게이트", "전자를 모음", C[0], R[0]), N("end", "양끝 전압", "더 올린다", C[1], R[0], "accent"), N("force", "옮기는 힘", "커진다", C[1], R[1], "store"), N("layer", "출구 전하", "줄어든다", C[0], R[1], "warn"), N("cur", "전류 증가", "둔해진다", C[0], R[2], "accent")],
        edges: [{ from: "gate", to: "layer" }, { from: "end", to: "force" }, { from: "layer", to: "cur" }, { from: "force", to: "cur", dir: "none", dashed: true }],
        highlight: ["cur"],
      },
      takeaway: "두 변화가 겹쳐 **전류 증가**가 둔해진다",
      narration: "양끝 전압을 올리면 옮기는 힘은 커지지만 출구 전하는 줄어든다. 두 변화가 전류 증가를 둔하게 만든다.",
      mentions: ["옮기는 힘", "출구 전하", "전류 증가"],
    },
  ],
};

export const MOS_SOURCE_LIMIT_SHORT: ShortExplainerSpec = {
  id: "el-mos-srclimit",
  tag: "10절 · 경고",
  question: "경계 식을 믿어도 될까?",
  scenes: [
    {
      label: "원문 식",
      title: "위치별 전하를 적분해 전류식을 얻는다",
      subtitle: "MIT 강의안 25의 10·13쪽",
      diagram: {
        nodes: [N("q", "국소 전하", "Qi(y)", C[0], R[0], "accent"), N("id", "전류식", "적분한 값", C[0], R[1], "store")],
        edges: [{ from: "q", to: "id" }],
        highlight: ["id"],
      },
      takeaway: "**국소 전하**를 길 따라 적분해 전류식을 얻는다",
      narration: "강의안 25의 10쪽 국소 전하를 13쪽에서 길 방향으로 적분해 전류식을 만든다.",
      mentions: ["국소 전하", "전류식"],
    },
    {
      label: "96%",
      title: "0.8 V에서 이미 0.5 mA의 96%",
      subtitle: "본문의 가정값으로 계산",
      diagram: {
        nodes: [N("q", "국소 전하", "Qi(y)", C[0], R[0]), N("id", "전류식", "VDS 0.8 V", C[0], R[1]), N("v", "0.48 mA", "0.5의 96%", C[1], R[1], "accent")],
        edges: [{ from: "q", to: "id" }, { from: "id", to: "v" }],
        highlight: ["v"],
      },
      takeaway: "경계 전부터 곡선은 평평해진다: **0.48 mA**",
      narration: "VDS 0.8 V를 전류식에 넣으면 0.48 mA로, 이상 포화값 0.5 mA의 96%다.",
      mentions: ["전류식", "0.48 mA", "96%"],
    },
    {
      label: "근사 한계",
      title: "경계 근처에서는 근사가 나빠진다",
      subtitle: "강의안 26의 3·5쪽",
      diagram: {
        nodes: [N("q", "국소 전하", "Qi(y)", C[0], R[0]), N("id", "전류식", "첫 모델", C[0], R[1]), N("v", "0.48 mA", "0.5의 96%", C[1], R[1]), N("e", "전기장", "커진다", C[1], R[2], "warn"), N("p", "잘록한 끝", "전자는 간다", C[0], R[2], "accent")],
        edges: [{ from: "q", to: "id" }, { from: "id", to: "v" }, { from: "v", to: "e" }, { from: "id", to: "p" }],
        highlight: ["e", "p"],
      },
      takeaway: "**잘록한 끝**에서도 전자는 드레인으로 간다",
      narration: "경계에 가까우면 전기장이 커져, 채널이 완만하게 변한다는 근사가 나빠진다. 잘록한 끝에서도 전기장이 전자를 드레인으로 옮긴다.",
      mentions: ["전기장", "잘록한 끝"],
    },
  ],
};

export const MOS_LIMITS_SHORT: ShortExplainerSpec = {
  id: "el-mos-limits",
  tag: "11절 · 한계",
  question: "이상값과 왜 다를까?",
  scenes: [
    {
      label: "이상값",
      title: "0.4 V는 0 mA, 1.0 V부터 0.5 mA",
      subtitle: "긴 채널 이상 모델",
      diagram: {
        nodes: [N("off", "차단", "0 mA", C[0], R[0]), N("sat", "포화", "0.5 mA", C[1], R[1], "store")],
        highlight: ["sat"],
      },
      takeaway: "**차단**과 **포화**의 값은 계산의 출발점이다",
      narration: "이상 모델에서 차단은 0 mA, 포화는 0.5 mA다.",
      mentions: ["차단", "포화"],
    },
    {
      label: "포화 쪽",
      title: "길이가 줄어 전류가 조금 는다",
      subtitle: "실제 소자",
      diagram: {
        nodes: [N("off", "차단", "0 mA", C[0], R[0]), N("sat", "포화", "0.5 mA", C[1], R[1]), N("len", "길이 변조", "조금 늘어남", C[1], R[2], "warn"), N("fast", "짧은 채널", "전기장 강함", C[1], R[3], "warn")],
        edges: [{ from: "sat", to: "len" }, { from: "len", to: "fast", dir: "none", dashed: true }],
        highlight: ["len", "fast"],
      },
      takeaway: "**길이 변조** 탓에 포화는 완전히 평평하지 않다",
      narration: "드레인 전압이 오르면 길이 변조가 생기고, 짧은 채널에서는 이동도가 일정하다는 전제도 깨진다.",
      mentions: ["길이 변조", "짧은 채널"],
    },
    {
      label: "차단 쪽",
      title: "문턱 아래에도 약한 전류가 있다",
      subtitle: "바디 전위도 문턱을 옮긴다",
      diagram: {
        nodes: [N("off", "차단", "0 mA", C[0], R[0]), N("sat", "포화", "0.5 mA", C[1], R[1]), N("leak", "약한 반전", "누설 전류", C[0], R[1], "warn"), N("body", "바디 전위", "문턱 이동", C[0], R[2], "warn"), N("len", "길이 변조", "조금 늘어남", C[1], R[2])],
        edges: [{ from: "off", to: "leak" }, { from: "leak", to: "body", dir: "none", dashed: true }, { from: "sat", to: "len" }],
        highlight: ["leak", "body"],
      },
      takeaway: "**약한 반전** 누설 때문에 차단도 정확히 0은 아니다",
      narration: "문턱 아래에서는 약한 반전 전류가 흐르고, 바디 전위가 달라지면 문턱이 움직인다.",
      mentions: ["약한 반전", "바디 전위"],
    },
  ],
};

export const MOS_HANDOFF_SHORT: ShortExplainerSpec = {
  id: "el-mos-handoff",
  tag: "12절 · 다음",
  question: "다음 글에 무엇을 넘길까?",
  scenes: [
    {
      label: "전하",
      title: "앞 글은 전극에 쌓이는 전하를 셌다",
      subtitle: "절연된 전극",
      diagram: {
        nodes: [N("q", "전극 전하", "앞 글", C[0], R[0], "accent"), N("s", "표면 전자", "전극 아래", C[0], R[1])],
        edges: [{ from: "q", to: "s" }],
        highlight: ["q"],
      },
      takeaway: "**전극 전하**는 스위치를 뒤집을 때 채워야 한다",
      narration: "앞 글에서 계산한 전극 전하를 가져온다.",
      mentions: ["전극 전하"],
    },
    {
      label: "전류",
      title: "이번 글은 양단자 전류를 셌다",
      subtitle: "차단·선형·포화",
      diagram: {
        nodes: [N("q", "전극 전하", "앞 글", C[0], R[0]), N("i", "전류", "이번 글", C[1], R[0], "accent"), N("s", "표면 전자", "전극 아래", C[0], R[1])],
        edges: [{ from: "q", to: "s" }],
        highlight: ["i"],
      },
      takeaway: "**전류**와 전하를 합쳐 본다",
      narration: "여기에 이번 글의 양단자 전류를 합친다.",
      mentions: ["전류"],
    },
    {
      label: "에너지",
      title: "한 번 뒤집는 에너지와 누설을 따진다",
      subtitle: "다음 글의 장부",
      diagram: {
        nodes: [N("q", "전극 전하", "앞 글", C[0], R[0]), N("i", "전류", "이번 글", C[1], R[0]), N("s", "표면 전자", "전극 아래", C[0], R[1]), N("e", "에너지 장부", "다음 글", C[0], R[2], "store"), N("l", "누설", "꺼져도 남음", C[1], R[1], "warn")],
        edges: [{ from: "q", to: "s" }, { from: "s", to: "e" }, { from: "i", to: "l" }],
        highlight: ["e", "l"],
      },
      takeaway: "**에너지 장부**와 누설을 함께 센다",
      narration: "둘을 합치면 뒤집을 때 채울 전하와 꺼져도 남는 누설을 따질 수 있고, 다음 글은 그 에너지 장부를 센다.",
      mentions: ["누설", "에너지 장부"],
    },
  ],
};
