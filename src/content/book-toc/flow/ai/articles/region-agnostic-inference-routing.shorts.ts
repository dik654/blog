// 장면 1 overview, 장면 2 two-paths, 장면 3 six-choices, 장면 4 order-matters,
// 장면 5 commit-point, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/region-agnostic-inference-routing(13장의 곁가지). 장 흐름(chapter:operate-serving)의
 * "운영 계약" 칸(C1·R0, 문지기 서버가 요청을 받는 자리)에서 갈라지는 글이다. 숫자는 글의 설명용 가정 값이다.
 */
const ZOOM = { path: ["2권 추론", "서빙 운영", "운영 계약"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string) => N("req", "요청 하나", role, C[0], R[0], "accent");
const GW = (role: string, tone: ShortNode["tone"] = "base") => N("gw", "게이트웨이", role, C[0], R[1], tone);
const CTL = (role: string, tone: ShortNode["tone"] = "muted") => N("ctl", "컨트롤러", role, C[1], R[0], tone);
const PICK = (role: string, tone: ShortNode["tone"] = "base") => N("pick", "여섯 선택", role, C[0], R[2], tone);
const ENG = (role: string, tone: ShortNode["tone"] = "base") => N("eng", "파드·엔진", role, C[0], R[3], tone);
const EXTRA = (id: string, label: string, role: string, y: number, tone: ShortNode["tone"] = "base") => N(id, label, role, C[1], y, tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "request" }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-region",
  tag: "13장 곁가지",
  question: "고르지 않은 리전은?",
  scenes: [
    {
      label: "갈라짐",
      title: "요청에는 리전도 버전도 적혀 있지 않다",
      subtitle: "운영 계약에서 갈라짐",
      diagram: diagram([REQ("모델 계열만"), GW("대신 고름")], "req", "gw", ["req", "gw"]),
      takeaway: "**요청 하나**의 빈칸을 **게이트웨이**가 채운다",
      narration: "요청을 받던 자리에서 갈라진다. 요청 하나에는 모델 계열과 원하는 성격만 있어서, 게이트웨이 뒤의 누군가가 리전과 양자화, 엔진 버전을 대신 고른다.",
      mentions: ["요청 하나", "게이트웨이"],
    },
    {
      label: "두 길",
      title: "지금 보낼 일과 천천히 정할 일을 가른다",
      subtitle: "2절 · 요청 경로와 결정 경로",
      diagram: diagram([REQ("모델 계열만"), GW("밀리초 일"), CTL("15분마다")], "ctl", "gw", ["ctl"]),
      takeaway: "**컨트롤러**는 설정만 밀고 길에 서지 않는다",
      narration: "게이트웨이는 지금 온 요청을 보내고, 컨트롤러는 15분에 한 번 배치를 다시 계산해 설정으로 내려 준다. 컨트롤러가 죽어도 마지막 설정으로 요청은 흐른다.",
      mentions: ["게이트웨이", "컨트롤러"],
    },
    {
      label: "여섯 번",
      title: "여섯 번 고르지만 시간은 마지막에 쓴다",
      subtitle: "3절 · 고르는 여섯 단계",
      diagram: diagram([REQ("모델 계열만"), GW("밀리초 일"), CTL("15분마다"), PICK("16ms", "accent"), ENG("220ms")], "pick", "eng", ["pick", "eng"]),
      takeaway: "**여섯 선택**은 16ms, **파드·엔진**은 220ms다",
      narration: "설명용 값으로 여섯 선택은 16ms이고, 파드·엔진 안의 큐 대기와 입력 읽기는 220ms다. 잰 값이 아니라 가정이다.",
      mentions: ["여섯 선택", "파드·엔진", "16ms", "220ms"],
    },
    {
      label: "순서",
      title: "강제 제약으로 먼저 자르고 원가는 끝에 본다",
      subtitle: "4절 · 고르는 순서",
      diagram: diagram([REQ("모델 계열만"), GW("밀리초 일"), CTL("15분마다"), PICK("제약부터"), ENG("220ms"), EXTRA("cost", "원가", "맨 끝", R[2], "warn")], "pick", "cost", ["cost"]),
      takeaway: "**원가**를 앞에 두면 몰린 곳이 더 몰린다",
      narration: "여섯 선택은 상주 같은 강제 제약에서 시작해 감당 여부와 대기를 보고 원가로 끝낸다. 평균 원가를 앞에 올리면 되먹임이 생긴다. 설계 제안이다.",
      mentions: ["여섯 선택", "원가"],
    },
    {
      label: "경계선",
      title: "첫 출력 청크가 나가면 다시 못 보낸다",
      subtitle: "5절 · 재시도의 끝",
      diagram: diagram([REQ("답을 받는 중"), GW("더 못 바꿈", "warn"), CTL("15분마다"), PICK("제약부터"), ENG("토큰 생성"), EXTRA("chunk", "첫 출력 청크", "200 확정", R[1], "store")], "gw", "chunk", ["chunk", "gw"]),
      takeaway: "**첫 출력 청크** 앞에서만 백엔드를 바꾼다",
      narration: "첫 출력 청크가 나가기 전에는 게이트웨이가 다른 백엔드로 바꿔도 요청 쪽은 모른다. 나간 뒤에는 200 확정이라 스트림 안에서만 알린다.",
      mentions: ["첫 출력 청크", "게이트웨이", "200 확정"],
    },
    {
      label: "경계",
      title: "무엇을 몇 개 띄울지는 여기서 정하지 않는다",
      subtitle: "6절 · 이 글의 끝",
      diagram: diagram([REQ("답을 받는 중"), GW("더 못 바꿈"), CTL("15분마다", "accent"), PICK("뜬 것 중"), ENG("토큰 생성"), EXTRA("place", "배치 결정", "다른 글", R[1], "muted")], "ctl", "place", ["place"]),
      takeaway: "**여섯 선택**은 이미 뜬 것에서만 고른다",
      narration: "여섯 선택은 이미 떠 있는 것 가운데서 고르는 일이다. 컨트롤러가 맡는 배치 결정은 분 단위로 도는 다른 길의 일이라 이 글은 다루지 않는다.",
      mentions: ["여섯 선택", "컨트롤러", "배치 결정"],
    },
  ],
};
