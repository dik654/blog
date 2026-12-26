import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자를 위에서 아래로 잇는 작은 흐름. 아직 다루지 않은 상자는 흐리게 두고 장면마다 켠다. */
type Box = readonly [label: string, role: string, tone?: ShortTone];
type Step = readonly [label: string, title: string, subtitle: string, count: number, takeaway: string, narration: string, mentions: readonly string[]];

function scenes(boxes: readonly Box[], steps: readonly Step[]) {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({ id: `b${i}`, label, role, x: 2, y: R[i], w: 284, tone }));
  return steps.map(([label, title, subtitle, count, takeaway, narration, mentions], index) => {
    const before = index === 0 ? 0 : steps[index - 1][3];
    return {
      label, title, subtitle,
      diagram: {
        nodes: nodes.map((node, i) => (i < count ? node : { ...node, tone: "muted" as const })),
        edges: nodes.slice(1).map((node, i) => ({ from: `b${i}`, to: node.id })),
        highlight: nodes.slice(before, count).map((node) => node.id),
      },
      takeaway, narration, mentions,
    };
  });
}

/** 본문 대응: korea-baseline. */
export const DCO_BASELINE_SHORT: ShortExplainerSpec = {
  id: "dco-korea",
  tag: "한국 기준선",
  question: "한국은 무엇을 묻나?",
  scenes: scenes(
    [["기술검토 회신", "한전이 답함"], ["평가서", "10MW 넘으면"], ["통보서", "75점·부하율", "accent"], ["전기 신청", "통과 뒤"]],
    [
      ["서류", "신청은 서류에서 시작한다", "10MW 초과", 2, "**평가서**에 **기술검토 회신**을 붙인다", "10MW를 넘는 전기를 받으려면 한전의 기술검토 회신을 붙여 평가서를 낸다.", ["평가서", "기술검토 회신"]],
      ["판정", "붙을 수 있는지를 먼저 판정한다", "75점과 부하율", 3, "**통보서**가 나오기 전에는 신청 못 한다", "통보서를 받는 수도권 데이터센터의 통과선은 75점이고, 점수와 상관없이 부하율이 넘치면 떨어진다.", ["통보서"]],
      ["신청", "통보서를 받은 뒤에 신청한다", "사전 심사", 4, "**전기 신청**은 심사 뒤에 온다", "통보서를 받아야 전기 신청을 할 수 있다.", ["전기 신청", "통보서"]],
    ],
  ),
};

/** 본문 대응: texas. */
export const DCO_TEXAS_SHORT: ShortExplainerSpec = {
  id: "dco-texas",
  tag: "텍사스",
  question: "신청을 어떻게 거를까?",
  scenes: scenes(
    [["75MW 문턱", "SB 6, 2025-06-20"], ["신청 조건", "증명·보증·10만 달러"], ["비상 책임", "자가 발전·감축", "accent"]],
    [
      ["문턱", "법이 대형 부하 기준을 정한다", "75MW", 1, "**75MW 문턱**을 법에 적었다", "SB 6은 대형 부하 기준의 75MW 문턱을 두고 규제기관이 더 낮출 수 있게 했다.", ["75MW 문턱"]],
      ["조건", "신청서에 서류와 돈이 붙는다", "최소 10만 달러", 2, "**신청 조건**으로 진지함을 보인다", "신청 조건은 부지 증명, MW당 보증, 중복 신청 공개, 최소 10만 달러 수수료다.", ["신청 조건"]],
      ["비상", "비상 때는 센터가 몫을 진다", "발전 또는 감축", 3, "**비상 책임**도 센터에 지운다", "계통이 모자라면 비상 발전을 돌리거나 부하를 줄이라는 지시가 가능한 비상 책임이 있다.", ["비상 책임"]],
    ],
  ),
};

/** 본문 대응: pjm. */
export const DCO_PJM_SHORT: ShortExplainerSpec = {
  id: "dco-pjm",
  tag: "PJM",
  question: "옆에 붙으면 무엇을 고를까?",
  scenes: scenes(
    [["공동 입지 부하", "발전소 바로 옆"], ["서비스 셋", "하나를 택해야 함", "accent"], ["상계 한도", "50MW, 2차", "warn"]],
    [
      ["명령", "요금표가 부당하다고 판단했다", "FERC, 2025-12-18", 1, "**공동 입지 부하**의 규칙을 고치게 했다", "FERC는 PJM 요금표가 공동 입지 부하를 명확히 다루지 못한다고 판단했다.", ["공동 입지 부하"]],
      ["택일", "송전 서비스 셋 가운데 하나를 고른다", "기존·확정·비확정", 2, "**서비스 셋** 가운데 하나를 반드시 고른다", "기존 네트워크 서비스, 확정 계약수요, 비확정 계약수요의 서비스 셋 가운데 하나를 택한다.", ["서비스 셋"]],
      ["상계", "자가 발전 상계에는 상한이 있다", "해설 기준", 3, "**상계 한도** 위는 송전 서비스로 덮는다", "상계 한도 50MW와 3년 전환은 재심 명령의 법무법인 해설(2차) 값이다.", ["상계 한도"]],
    ],
  ),
};

/** 본문 대응: ireland. */
export const DCO_IRELAND_SHORT: ShortExplainerSpec = {
  id: "dco-ireland",
  tag: "아일랜드",
  question: "무엇을 가져와야 하나?",
  scenes: scenes(
    [["1MVA 미만", "요건 없음"], ["1~10MVA", "자가 발전+시장"], ["10MVA 이상", "발전·저장 따로", "accent"], ["재생 80%", "1MVA 이상, 6년", "warn"]],
    [
      ["작음", "작은 센터에는 요건이 없다", "접속 요청 용량 기준", 1, "**1MVA 미만**은 이 정책 밖이다", "CRU 결정문에서 접속 요청 용량이 1MVA 미만이면 요건이 없다.", ["1MVA 미만"]],
      ["규모", "규모가 커지면 발전을 갖춘다", "두 구간", 3, "**10MVA 이상**은 발전·저장을 따로 둔다", "1~10MVA는 자가 발전 설비를 두고 시장에 참여하고, 10MVA 이상은 따로 연결한 발전·저장이 필요하다.", ["1~10MVA", "10MVA 이상"]],
      ["재생", "재생 전력 의무가 따로 붙는다", "연간 수요 기준", 4, "**재생 80%**는 6년 안에 채운다", "1MVA 이상 센터는 연간 수요의 재생 80% 이상을 아일랜드의 새 재생 전력으로 채워야 한다.", ["재생 80%"]],
    ],
  ),
};

/** 본문 대응: singapore. */
export const DCO_SG_SHORT: ShortExplainerSpec = {
  id: "dco-singapore",
  tag: "싱가포르",
  question: "누가 전기를 받나?",
  scenes: scenes(
    [["총량", "최소 300MW 추가"], ["공모 조건", "저탄소·효율", "accent"], ["PUE·WUE 목표", "1.3과 2.0 이하"]],
    [
      ["총량", "정부가 더 내놓을 총량을 정한다", "2024년 5월 로드맵", 1, "**총량**은 정부가 정한다", "로드맵은 가까운 시일 안에 최소 300MW의 총량을 더 내놓겠다고 했다.", ["총량"]],
      ["공모", "총량을 조건으로 겨뤄 나눈다", "저탄소 에너지와 효율", 2, "**공모 조건**으로 순위를 정한다", "앞으로의 배분은 저탄소 에너지 제안과 최상급 효율 해법을 공모 조건으로 요구한다.", ["공모 조건"]],
      ["목표", "효율과 물의 목표가 있다", "10년 안", 3, "**PUE·WUE 목표**는 10년 안이다", "PUE·WUE 목표는 10년 안에 PUE 1.3 이하, WUE 2.0m³/MWh 이하다.", ["PUE·WUE 목표"]],
    ],
  ),
};

/** 본문 대응: japan. */
export const DCO_JAPAN_SHORT: ShortExplainerSpec = {
  id: "dco-japan",
  tag: "일본",
  question: "어디로 보낼까?",
  scenes: scenes(
    [["웰컴 존 맵", "남는 자리를 공개"], ["접속 규칙", "수정 검토, 미확정", "warn"], ["GW급 거점", "전기·통신 먼저", "accent"]],
    [
      ["지금", "지금 수요는 남는 계통을 쓴다", "지도 공개", 1, "**웰컴 존 맵**으로 빠른 곳을 알린다", "웰컴 존 맵을 확대해 큰 송전선을 새로 짓지 않아도 되는 곳을 알린다.", ["웰컴 존 맵"]],
      ["규칙", "투기적 신청은 규칙으로 막으려 한다", "검토 대상", 2, "**접속 규칙** 수정은 아직 검토다", "접속 규칙을 고치는 안은 검토 대상이고 확정되었다는 문장은 문서에 없다.", ["접속 규칙"]],
      ["장기", "새 집적 거점을 만든다", "세 기준으로 고름", 3, "**GW급 거점**에는 전기와 통신을 먼저 깐다", "GW급 거점을 여럿 고를 때 전기 확장성, 통신과 입지 요건, 도쿄·오사카권 분산을 본다.", ["GW급 거점"]],
    ],
  ),
};

/** 본문 대응: compare. */
export const DCO_COMPARE_SHORT: ShortExplainerSpec = {
  id: "dco-compare",
  tag: "한국과 비교",
  question: "무엇이 다를까?",
  scenes: scenes(
    [["한국", "붙을 수 있나"], ["텍사스", "신청의 진지함"], ["PJM·아일랜드", "설비를 가져오나", "accent"], ["단정 보류", "전 조문은 미대조", "warn"]],
    [
      ["두 물음", "한국과 텍사스는 다른 것을 묻는다", "심사와 문턱", 2, "**한국**은 붙을 수 있는지를 먼저 묻는다", "한국의 심사는 붙을 수 있는지를, 텍사스는 신청의 진지함을 묻는다.", ["한국", "텍사스"]],
      ["설비", "붙는 쪽이 설비를 가져오게 한다", "발전·저장 동반", 3, "**PJM·아일랜드**는 설비와 책임을 묻는다", "PJM·아일랜드는 발전·저장 동반을 묻는다.", ["PJM·아일랜드"]],
      ["한계", "없다고 단정하지 않는다", "확인 범위의 한계", 4, "**단정 보류**: 한국 조문을 다 대조하지 않았다", "한국 조문의 모든 항목을 다시 대조한 것은 아니라서 단정 보류로 둔다.", ["단정 보류"]],
    ],
  ),
};
