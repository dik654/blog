// 장면 1 overview, 장면 2 borrow-vs-dispatch, 장면 3 roles, 장면 4 trace, 장면 5 modes, 장면 6 data, 장면 7 limits
/**
 * 글 머리 큰 그림: gpu/multi-cluster-gpu-queues. 11장(스케줄러·스토리지·노드) 흐름의 "스케줄러" 칸에서 갈라지는 곁가지 글이다.
 * 주인공 "GPU 작업"(24장 Job)는 장 층과 같은 자리(C0·R0)에 있다. 빈 GPU·데이터·대역 값은 본문의 설명용 가정이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string) => N("req", "GPU 작업", role, 0, 0, "accent");
const CH = N("ch", "스케줄러", "11장의 칸", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "스케줄러", "큐 여럿"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-queues",
  tag: "여러 클러스터",
  question: "Job을 어디에 낼까?",
  scenes: [
    {
      label: "세 곳",
      title: "24장짜리 Job 앞에 클러스터가 셋이다",
      subtitle: "1절 · 스케줄러 칸에서 갈라짐",
      diagram: {
        nodes: [REQ("24장 동시 사용"), CH, N("pick", "클러스터 셋", "16·28·8장", 1, 1, "accent")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "pick", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["pick"],
      },
      takeaway: "**GPU 작업**을 어느 클러스터에 보낼지 정한다",
      narration: "11장의 스케줄러에서 GPU 작업 한 건을 따라간다. 24장이 동시에 있어야 시작하는 Job이다. 클러스터 셋에 빈 GPU가 각각 16·28·8장 있다(설명용 가정).",
      mentions: ["스케줄러", "GPU 작업", "클러스터 셋"],
    },
    {
      label: "두 가지",
      title: "몫을 빌리는 일과 일을 보내는 일은 다르다",
      subtitle: "2절 · cohort와 MultiKueue",
      diagram: {
        nodes: [REQ("실행 위치 선택"), CH, N("borrow", "빌려 쓰기", "몫이 움직임", 0, 1), N("send", "보내기", "일이 움직임", 1, 1, "accent")],
        edges: [{ from: "req", to: "borrow" }, { from: "borrow", to: "send", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["send"],
      },
      takeaway: "클러스터가 여럿이면 **보내기**가 문제다",
      narration: "빌려 쓰기는 같은 cohort의 대기열이 안 쓰는 몫을 나누는 일이다. 클러스터 사이에서는 일 자체를 옮기는 보내기가 필요하고, 이를 MultiKueue가 맡는다.",
      mentions: ["빌려 쓰기", "보내기"],
    },
    {
      label: "두 역할",
      title: "관리하는 곳과 실행하는 곳이 나뉜다",
      subtitle: "3절 · 관리와 작업 클러스터",
      diagram: {
        nodes: [REQ("한 곳에 제출"), CH, N("mgr", "관리 클러스터", "연결·동기화", 0, 1, "accent"), N("work", "작업 클러스터", "실제 실행", 1, 1)],
        edges: [{ from: "req", to: "mgr" }, { from: "mgr", to: "work", dir: "both" }],
        pulses: [{ from: "req", to: "mgr", kind: "request" }],
        zoom: ZOOM,
        highlight: ["mgr", "work"],
      },
      takeaway: "**관리 클러스터**가 연결하고 **작업 클러스터**가 실행한다",
      narration: "GPU 작업을 관리 클러스터에 제출한다. 관리 클러스터는 연결을 유지하며 객체를 만들고 상태를 지켜본다. 각 작업 클러스터는 독립된 Kueue를 두고 작업을 실행한다.",
      mentions: ["관리 클러스터", "작업 클러스터", "GPU 작업"],
    },
    {
      label: "여정",
      title: "먼저 수락한 곳 하나만 남는다",
      subtitle: "4절 · 복사·수락·삭제·실행",
      diagram: {
        nodes: [REQ("복사본이 감"), CH, N("mgr", "관리 클러스터", "복사본 보냄", 0, 1), N("work", "작업 클러스터", "B가 먼저 수락", 1, 1, "accent"), N("run", "Job 실행", "B에서만", 1, 2, "store")],
        edges: [{ from: "req", to: "mgr" }, { from: "mgr", to: "work" }, { from: "work", to: "run" }],
        pulses: [{ from: "mgr", to: "work", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["run"],
      },
      takeaway: "**Job 실행**은 먼저 수락한 B 한 곳뿐이다",
      narration: "관리 클러스터가 대기 요청을 복사하면 24장을 줄 수 있는 B가 먼저 수락한다. 나머지 복사본은 지워지고 Job 실행은 B에서만 일어나, A를 골랐을 때보다 3시간 일찍 시작한다(가정).",
      mentions: ["관리 클러스터", "Job 실행"],
    },
    {
      label: "지명",
      title: "한꺼번에 보낼지 묶음으로 보낼지 정한다",
      subtitle: "5절 · dispatcher",
      diagram: {
        nodes: [REQ("지명을 기다림"), CH, N("mgr", "관리 클러스터", "dispatcher", 0, 1), N("all", "한꺼번에", "복사본 많음", 1, 1), N("step", "묶음 지명", "3곳·5분", 1, 2, "accent")],
        edges: [{ from: "mgr", to: "all" }, { from: "all", to: "step", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["all", "step"],
      },
      takeaway: "**묶음 지명**은 복사본을 줄이고 지연을 낸다",
      narration: "AllAtOnce는 한꺼번에 모든 곳에 복사한다. Incremental은 3곳씩 묶음 지명을 하고 5분 안에 수락이 없으면 다음 묶음을 더해, 여섯 번째 곳만 자리가 있으면 최대 5분이 늦다(가정).",
      mentions: ["한꺼번에", "묶음 지명"],
    },
    {
      label: "데이터",
      title: "큐가 빈 GPU만 보고 작업을 보내면 데이터는 어디서 가져올까?",
      subtitle: "6절 · 옮기는 시간",
      diagram: {
        nodes: [REQ("데이터는 A에"), CH, N("move", "전송 시간", "약 26.7분", 0, 1, "warn"), N("save", "아낀 대기 시간", "3시간", 1, 1, "store")],
        edges: [{ from: "req", to: "move" }, { from: "move", to: "save", dir: "none", dashed: true }],
        pulses: [{ from: "req", to: "move", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["move", "save"],
      },
      takeaway: "**아낀 대기 시간**이 **전송 시간**보다 길어야 이득이다",
      narration: "데이터 2 TB를 10 Gbit/s로 옮기는 데 약 26.7분이 걸린다. 아낀 대기 시간이 3시간이면 이득이지만 5분뿐이면 손해다(설명용 가정).",
      mentions: ["전송 시간", "아낀 대기 시간"],
    },
    {
      label: "한계",
      title: "먼저 받는 곳이 작업에 가장 알맞을까?",
      subtitle: "7절 · 깨지는 곳",
      diagram: {
        nodes: [REQ("배치를 맡김"), CH, N("first", "먼저 받는 곳", "최적은 아님", 0, 1, "warn"), N("one", "관리 클러스터", "새 일이 몰림", 1, 1, "warn")],
        edges: [{ from: "req", to: "first" }, { from: "first", to: "one", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["first", "one"],
      },
      takeaway: "작업을 **먼저 받는 곳**의 배치와 **관리 클러스터**의 부하를 살핀다",
      narration: "GPU 작업을 먼저 받는 곳이 실행도 맡는다. 위치 제약은 그곳의 배치 설정에 반영한다. 새 작업이 관리 클러스터 한 곳에 몰릴 수도 있다.",
      mentions: ["먼저 받는 곳", "GPU 작업", "관리 클러스터"],
    },
  ],
};
