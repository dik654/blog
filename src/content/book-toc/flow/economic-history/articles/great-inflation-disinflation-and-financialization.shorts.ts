// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/great-inflation-disinflation-and-financialization.
 * 장 그림(6장 물가와 운송)의 "구매력" 칸(C1·R0)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 100·108·114는 글의 설명용 가정이고, 연대와 금리는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "물가와 운송", "장바구니 값으로 월급을 나눠 본다"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
type Cell = readonly [id: string, label: string, role: string, tone?: Tone];

/** 기록 한 줄에서 오른쪽 칸으로, 다시 아래 칸으로 읽는다. related면 둘째 선은 인과가 아닌 병렬 관계(점선)다. */
function diagram(role: string, first: Cell, second: Cell, related = true): ShortScene["diagram"] {
  const node = ([id, label, nodeRole, tone]: Cell, x: number, y: number): ShortNode => ({ id, label, role: nodeRole, x, y, tone: tone ?? "base" });
  const edges: ShortEdge[] = [
    { from: "record", to: first[0] },
    related ? { from: first[0], to: second[0], dir: "none", dashed: true } : { from: first[0], to: second[0] },
  ];
  return {
    nodes: [node(["record", "기록 한 줄", role, "accent"], C[0], R[0]), node(first, C[1], R[0]), node(second, C[1], R[1])],
    edges,
    zoom: ZOOM,
    highlight: [first[0], second[0]],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-infl-art",
  tag: "구매력",
  question: "오른 월급으로 충분할까?",
  scenes: [
    {
      label: "가구",
      title: "월급은 올랐는데 장바구니가 더 올랐다",
      subtitle: "(가정) 한 가구",
      diagram: diagram("한 가구의 다음 해", ["wage", "월급 지수", "100 → 108"], ["basket", "장바구니", "100 → 114", "warn"]),
      takeaway: "**장바구니**가 더 오르면 살 수 있는 양은 준다",
      narration: "(가정) 월급 지수는 100에서 108로, 장바구니는 100에서 114로 올랐다. 늘어난 월급으로 지난해만큼 살 수 있을까?",
      mentions: ["월급 지수", "장바구니"],
    },
    {
      label: "네 칸",
      title: "물가 뒤에는 여러 원인과 통로가 있다",
      subtitle: "네 칸으로 나눈다",
      diagram: diagram("물가가 올랐다", ["push", "공급·수요", "석유·지출"], ["deal", "기대·계약", "미리 넣음"]),
      takeaway: "**공급·수요**와 **기대·계약**을 나눠 본다",
      narration: "공급·수요 쪽에서는 석유·식량 공급과 지출·신용을 본다. 기대·계약 쪽에서는 다음 물가를 임금과 금리에 미리 넣는 일을 본다.",
      mentions: ["공급·수요", "기대·계약"],
    },
    {
      label: "계산",
      title: "108을 114로 나누면 무엇이 남나",
      subtitle: "(가정) 명목과 실질",
      diagram: diagram("108 ÷ 114", ["real", "실질임금", "약 94.7", "accent"], ["debt", "고정 빚 100", "실질 87.7", "store"]),
      takeaway: "**실질임금**은 약 94.7, **고정 빚 100**은 87.7이다",
      narration: "(가정) 실질임금 지수는 약 94.7이다. 고정 빚 100의 실질가치는 100을 1.14로 나눈 약 87.7이다.",
      mentions: ["실질임금", "고정 빚 100"],
    },
    {
      label: "충격",
      title: "1970년대의 충격과 긴축이 이어진다",
      subtitle: "미국을 중심으로",
      diagram: diagram("긴 연표", ["shock", "석유 충격", "1973·1979", "warn"], ["finance", "시장금융", "긴축 뒤 확대"]),
      takeaway: "**석유 충격** 뒤에 긴축과 **시장금융** 확대가 이어진다",
      narration: "1971년 금 교환 중단과 두 차례 석유 충격이 겹쳤다. 1979년 뒤 긴축이 있었고, 이후 시장금융이 넓어졌다.",
      mentions: ["석유 충격", "시장금융"],
    },
    {
      label: "비용",
      title: "물가를 낮춘 뒤에도 몫의 문제는 남는다",
      subtitle: "편익과 비용의 시점",
      diagram: diagram("누가 치렀나", ["cost", "당시 비용", "이자·실업", "warn"], ["gain", "장기 편익", "신뢰 회복", "store"]),
      takeaway: "**당시 비용**과 **장기 편익**은 시점이 다르다",
      narration: "긴축은 이자와 실업이라는 당시 비용을 먼저 안길 수 있다. 신뢰를 되찾는 장기 편익은 따로 적는다.",
      mentions: ["당시 비용", "장기 편익"],
    },
    {
      label: "이름",
      title: "변화마다 다른 이름을 붙인다",
      subtitle: "세 가지 도구",
      diagram: diagram("세 이름", ["ideas", "기대·긴축", "계약과 손실"], ["market", "시장금융화", "자금 경로"]),
      takeaway: "**기대·긴축**과 **시장금융화**는 다른 변화다",
      narration: "기대·긴축 쪽 이름은 계약 반영과 실물 비용이다. 시장금융화는 자금이 지나는 길의 변화다.",
      mentions: ["기대·긴축", "시장금융화"],
    },
    {
      label: "전달",
      title: "장바구니 114는 어떻게 매각까지 닿을까",
      subtitle: "금리에서 급매까지",
      diagram: diagram("정책금리 인상", ["price", "대출·채권", "비용↑ 가격↓"], ["sale", "담보·매각", "하락 확대 가능", "warn"], false),
      takeaway: "**담보·매각**이 가격 하락을 더 키울 수 있다",
      narration: "정책금리가 오르면 대출·채권의 새 비용은 커지고 기존 가격은 내린다. 담보·매각이 겹치면 하락이 더 커질 수 있다.",
      mentions: ["대출·채권", "담보·매각"],
    },
    {
      label: "연준",
      title: "연준 자료는 1965~1982년을 묶는다",
      subtitle: "Federal Reserve History",
      diagram: diagram("연준 역사 자료", ["era", "대인플레이션", "1965~1982"], ["peak", "연방기금금리", "1980 말 20%", "accent"]),
      takeaway: "**연방기금금리**는 1980년 말 20%에 이르렀다",
      narration: "자료는 대인플레이션을 1965~1982년으로 잡는다. 1979년 긴축 전환 뒤 연방기금금리는 1980년 말 20%였다.",
      mentions: ["대인플레이션", "연방기금금리"],
    },
    {
      label: "BIS",
      title: "은행 밖으로 자금 경로가 넓어졌다",
      subtitle: "BIS 자료",
      diagram: diagram("BIS 자료", ["bank", "국제 은행", "청구권 성장"], ["nonbank", "채권·비은행", "역할 확대", "store"]),
      takeaway: "**국제 은행**에 더해 **채권·비은행** 경로가 커졌다",
      narration: "국제 은행 청구권이 성장했고, 최근에는 채권·비은행 쪽에서 자금을 구하는 몫이 커졌다.",
      mentions: ["국제 은행", "채권·비은행"],
    },
    {
      label: "한계",
      title: "미국의 길을 세계의 길로 삼지 않는다",
      subtitle: "남겨 둔 차이",
      diagram: diagram("미국 사례", ["differ", "나라의 차이", "환율·노동·부채", "warn"], ["actual", "실제 경로", "자금·담보"]),
      takeaway: "**나라의 차이**와 **실제 경로**를 함께 본다",
      narration: "환율·노동계약·외화부채 같은 나라의 차이가 있다. 기관 이름보다 자금·담보·손실의 실제 경로를 본다.",
      mentions: ["나라의 차이", "실제 경로"],
    },
  ],
};
