// 장면 1 overview, 장면 2 two-rentals, 장면 3 denominator, 장면 4 unit-mismatch,
// 장면 5 what-moves-it, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/own-vs-rent-inference-capacity(13장의 곁가지). 장 흐름(chapter:operate-serving)의
 * "비용·용량" 칸(C0·R1)에서 갈라지는 글이다. 숫자는 모두 글의 설명용 가정 값이다.
 */
const ZOOM = { path: ["2권 추론", "서빙 운영", "비용·용량"], origin: { x: 66, y: 89 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const OWN = (role: string) => N("own", "산 GPU", role, C[0], R[0], "accent");
const LEASE = (role: string) => N("lease", "월 임대", role, C[1], R[0]);
const ONDEMAND = (role: string) => N("od", "필요 때 임대", role, C[1], R[1]);
const DENOM = (role: string) => N("denom", "파는 양", role, C[0], R[1], "store");
const API = (role: string) => N("api", "외부 API", role, C[1], R[2]);
const EXTRA = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base") => N(id, label, role, x, y, tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-own-rent",
  tag: "13장 곁가지",
  question: "살까, 빌릴까?",
  scenes: [
    {
      label: "갈라짐",
      title: "같은 60%로 나눠야 비교가 선다",
      subtitle: "비용·용량에서 갈라짐",
      diagram: diagram([OWN("$4.24"), LEASE("$7.67"), EXTRA("list", "임대 정가", "$4.60", C[0], R[2], "muted")], "own", "lease", ["own", "lease"]),
      takeaway: "**산 GPU** $4.24와 **월 임대** $7.67을 견준다",
      narration: "비용을 세던 자리에서 갈라진다. 60퍼센트 가동으로 나누면 산 GPU는 시간당 $4.24, 월 임대는 $7.67이다. 정가 $4.60를 그대로 두면 틀린다. 가정값이다.",
      mentions: ["산 GPU", "월 임대", "$4.24", "$7.67", "$4.60"],
    },
    {
      label: "두 임대",
      title: "유휴가 청구되는 쪽만 가동률로 나눈다",
      subtitle: "2절 · 임대 두 종류",
      diagram: diagram([OWN("$4.24"), LEASE("$7.67"), ONDEMAND("$4.60 고정")], "own", "od", ["od"]),
      takeaway: "**필요 때 임대**와는 55.3%에서 만난다",
      narration: "필요 때 임대는 쓴 시간만 청구해 $4.60로 고정이다. 산 GPU와 만나는 가동률은 55.3퍼센트이고, 월 임대와는 어느 가동률에서도 만나지 않는다.",
      mentions: ["필요 때 임대", "산 GPU", "월 임대", "$4.60"],
      // 가동률은 다섯째 장면에서 상자로 나오고 55.3%는 계산 결과라 글로만 부른다.
      textOnly: ["55.3%", "가동률"],
    },
    {
      label: "분모",
      title: "예비로 비운 몫은 팔 수 없다",
      subtitle: "3절 · 분모에서 빼기",
      diagram: diagram([OWN("두 대"), LEASE("$7.67"), ONDEMAND("$4.60 고정"), DENOM("한 대 몫")], "own", "denom", ["denom"]),
      takeaway: "**파는 양**이 한 대 몫이면 단가는 두 배다",
      narration: "두 대를 두고 한 대를 예비로 남기면 파는 양은 한 대 몫이다. 100만 토큰당 0.471달러가 0.942달러가 된다. 처리량과 월 비용은 가정이다.",
      mentions: ["파는 양", "두 대"],
    },
    {
      label: "다른 자",
      title: "API 청구서는 입력까지 센다",
      subtitle: "4절 · 토큰 원가와 가격",
      diagram: diagram([OWN("두 대"), LEASE("$7.67"), ONDEMAND("$4.60 고정"), DENOM("한 대 몫"), API("입력 비중")], "denom", "api", ["api"]),
      takeaway: "**외부 API** 값은 출력 단가 하나가 아니다",
      narration: "외부 API는 입력과 캐시 읽기, 출력의 단가가 다르다. 에이전트처럼 입력이 긴 부하는 청구서에서 입력 비중이 커서 출력 토큰 원가와 바로 견줄 수 없다.",
      mentions: ["외부 API", "입력 비중"],
    },
    {
      label: "변수",
      title: "전기요금보다 가동률이 크게 움직인다",
      subtitle: "5절 · 결론을 흔드는 것",
      diagram: diagram([OWN("두 대"), LEASE("$7.67"), ONDEMAND("$4.60 고정"), DENOM("한 대 몫"), API("입력 비중"), EXTRA("util", "가동률", "60→40%", C[0], R[2], "warn")], "util", "denom", ["util"]),
      takeaway: "**가동률**이 60→40%면 단가가 1.5배다",
      narration: "가동률은 파는 양에 그대로 들어가 60퍼센트가 40퍼센트가 되면 단가가 1.5배다. 전력 몫이 5~15퍼센트라면 전기요금 절반은 훨씬 작은 차이다.",
      mentions: ["가동률", "파는 양", "60→40%"],
    },
    {
      label: "판단",
      title: "결정은 실제 요청 로그가 있어야 한다",
      subtitle: "6절 · 남는 것",
      diagram: diagram([OWN("두 대"), LEASE("$7.67"), ONDEMAND("$4.60 고정"), DENOM("한 대 몫"), API("입력 비중"), EXTRA("util", "가동률", "잰 값", C[0], R[2], "warn"), EXTRA("log", "요청 로그", "비율·목표", C[0], R[3], "store")], "log", "util", ["log"]),
      takeaway: "**요청 로그** 없이는 싸다고 말할 수 없다",
      narration: "입출력 비율을 요청 로그에서 재고 지연 목표를 정한 뒤 양쪽의 요청당 총비용을 계산한다. 가동률도 자기 것을 재야 산 GPU와 외부 API를 견줄 수 있다.",
      mentions: ["요청 로그", "가동률", "산 GPU", "외부 API"],
    },
  ],
};
