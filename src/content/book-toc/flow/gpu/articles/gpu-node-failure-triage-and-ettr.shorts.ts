// 장면 1 overview, 장면 2 failure-classes, 장면 3 fast-isolation, 장면 4 ettr-and-history, 장면 5 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/gpu-node-failure-triage-and-ettr. 14장 흐름의 "고장 복구" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘학습 작업’은 모든 장면에서 같은 자리(C0·R0)·같은 색이고, 장 그림의 칸 이름을 그대로 쓴다.
 * 숫자는 모두 글에 있는 값이다. 16대·8장·7번 노드 Xid 79, 127개 대 1개, 손실 45분·10분과 ETTR 0.71·0.92는 글의 가정 또는 가정으로 계산한 값이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "GPU 고장", "고장 복구"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const JOB = (role: string): ShortNode => N("job", "학습 작업", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-node-triage",
  tag: "고장 분류와 ETTR",
  question: "GPU 한 장이 죽으면?",
  scenes: [
    {
      label: "멈춤",
      title: "GPU 한 장이 사라지면 128장이 멈춘다",
      subtitle: "1절 · 사람이 오기 전에 할 일",
      diagram: {
        nodes: [JOB("7번 Xid 79"), N("fix", "고장 복구", "분류하고 격리", C[1], R[0], "accent"), N("ettr", "진도 비율", "ETTR로 잰다", C[1], R[1], "muted"), N("serve", "추론 서빙", "복제본을 뺀다", C[0], R[1], "muted")],
        edges: [{ from: "job", to: "fix" }, { from: "fix", to: "ettr", dashed: true }],
        pulses: [{ from: "job", to: "fix", kind: "request" }],
        zoom: ZOOM,
        highlight: ["job", "fix"],
      },
      takeaway: "**학습 작업**은 한 장만 빠져도 통째로 멈춘다",
      narration: "서버 16대에 8장씩, 128장으로 도는 학습 작업에서 7번 노드의 한 장이 Xid 79를 남겼다고 하자(설명용 가정). 고장 복구는 이 순간부터 작업이 다시 돌 때까지를 자동으로 처리하는 일이다.",
      mentions: ["학습 작업", "Xid 79", "고장 복구"],
    },
    {
      label: "세 부류",
      title: "눈에 띄는 정도에 따라 대응이 갈린다",
      subtitle: "2절 · 명시적 고장, 멈춤, 값 오염",
      diagram: {
        nodes: [JOB("GPU 128장"), N("fix", "고장 복구", "먼저 가른다", C[1], R[0], "accent"), N("loud", "명시적 고장", "번호·종료 코드", C[1], R[1], "base"), N("quiet", "암묵적 고장", "멈춤·값 오염", C[1], R[2], "warn")],
        edges: [{ from: "job", to: "fix" }, { from: "fix", to: "loud" }, { from: "loud", to: "quiet", dir: "none", dashed: true }],
        pulses: [{ from: "fix", to: "loud", kind: "request" }],
        zoom: ZOOM,
        highlight: ["loud", "quiet"],
      },
      takeaway: "**암묵적 고장**은 오류 메시지가 없어 원인 찾기가 오래 걸린다",
      narration: "번호가 남는 명시적 고장은 표로 조치를 정할 수 있지만, 조용히 서거나 값만 틀리는 암묵적 고장은 그럴 단서가 없다. ByteDance는 석 달 동안 명시적 38,236건과 암묵적 5,948건을 처리했다고 보고한다.",
      mentions: ["명시적 고장", "암묵적 고장"],
    },
    {
      label: "격리",
      title: "원인을 밝히기 전에 노드를 빼고 이어 간다",
      subtitle: "3절 · 값싼 방법부터 쓰는 순서",
      diagram: {
        nodes: [JOB("GPU 128장"), N("fix", "고장 복구", "값싼 것부터", C[1], R[0], "accent"), N("stack", "스택 묶음", "127개 · 1개", C[1], R[1], "warn"), N("spare", "예비 노드", "빈자리 채움", C[1], R[2], "store")],
        edges: [{ from: "job", to: "fix" }, { from: "fix", to: "stack" }, { from: "stack", to: "spare", label: "격리" }],
        pulses: [{ from: "stack", to: "spare", kind: "request" }],
        zoom: ZOOM,
        highlight: ["stack", "spare"],
      },
      takeaway: "**스택 묶음**의 소수를 빼고 **예비 노드**로 바로 잇는다",
      narration: "오류 없이 멈췄다면 프로세스 128개의 호출 스택을 모아 묶는다. 127개가 같은 자리이고 1개만 다르면(가정) 그 하나가 속한 병렬 그룹의 노드를 빼고 예비 노드를 넣는다. 정확한 원인은 나중에 본다.",
      mentions: ["스택 묶음", "예비 노드"],
    },
    {
      label: "ETTR",
      title: "고장 한 번의 손실을 줄이면 진도 비율이 오른다",
      subtitle: "4절 · 고장 간격과 체크포인트 주기",
      diagram: {
        nodes: [JOB("GPU 16,384장"), N("fix", "고장 복구", "손실 45→10분", C[1], R[0]), N("ettr", "진도 비율", "0.71 → 0.92", C[1], R[1], "accent"), N("gap", "고장 간격", "1.8시간", C[1], R[2], "warn")],
        edges: [{ from: "job", to: "fix" }, { from: "fix", to: "ettr" }, { from: "gap", to: "ettr" }],
        pulses: [{ from: "fix", to: "ettr", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ettr", "gap"],
      },
      takeaway: "같은 **고장 간격**에서 **진도 비율**이 0.71에서 0.92가 된다",
      narration: "학습 작업이 GPU 16,384장으로 커지면 Meta가 외삽한 고장 간격은 1.8시간이다. 고장 한 번의 손실을 45분에서 10분으로 줄이면 진도 비율 ETTR은 약 0.71에서 0.92로 오른다. 두 손실 값은 설명용 가정이다.",
      mentions: ["고장 간격", "진도 비율", "0.71", "0.92"],
    },
    {
      label: "한계",
      title: "추론 서비스에는 그대로 옮기지 않는다",
      subtitle: "5절 · 학습 근거의 적용 범위",
      diagram: {
        nodes: [JOB("학습의 근거"), N("fix", "고장 복구", "다수가 정상", C[1], R[0]), N("serve", "추론 서빙", "복제본을 뺀다", C[0], R[1], "accent"), N("silent", "값 오염", "ETTR이 놓침", C[1], R[1], "warn")],
        edges: [{ from: "job", to: "serve", dashed: true }, { from: "fix", to: "silent", dashed: true }],
        pulses: [{ from: "job", to: "serve", kind: "request" }],
        zoom: ZOOM,
        highlight: ["serve", "silent"],
      },
      takeaway: "**추론 서빙**은 죽은 복제본만 빼고 요청을 돌린다",
      narration: "근거는 모두 큰 학습 작업에서 나왔다. 복제본이 따로 도는 추론 서빙은 나머지가 요청을 계속 받는다. 또 ETTR은 진도가 나간 시간만 재므로 값 오염은 비율이 높아도 남을 수 있다.",
      mentions: ["추론 서빙", "값 오염", "ETTR"],
    },
  ],
};
