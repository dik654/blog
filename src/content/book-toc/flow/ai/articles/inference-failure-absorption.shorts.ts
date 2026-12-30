// 장면 1 overview, 장면 2 time-constants, 장면 3 fleet-size, 장면 4 saturation, 장면 5 state-authority, 장면 6 boundary, 장면 7 unverified
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/inference-failure-absorption(2권 4부 13장 44.4절). 장 층(chapter:operate-serving)의 "장애 흡수" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(7개, 순서 그대로): 위 주석의 목록과 같다. sources·prediction-questions는 공통 끝 절이라 뺐다.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에서 출발해, GPU가 죽은 자리부터 흡수 장치를 차례로 만난다.
 * 숫자는 모두 글에 있는 값이다: 8대를 60퍼센트로 돌리다 한 대를 잃으면 68.6퍼센트, (가정) 잔액 100의 배정 40·30·30.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "장애 흡수"], origin: { x: 66, y: 153 } } as const;

const PARTS: readonly ShortNode[] = [
  { id: "gpu", label: "GPU 한 장", role: "멈췄다", x: C[1], y: R[0], tone: "warn" },
  { id: "pick", label: "파드 고르기", role: "밀리초에 대신", x: C[1], y: R[1] },
  { id: "left", label: "남은 7대", role: "부하 68.6%", x: C[0], y: R[1] },
  { id: "full", label: "포화 파드", role: "낮은 등급 거절", x: C[0], y: R[2] },
  { id: "quota", label: "리전 배정액", role: "40·30·30", x: C[1], y: R[2], tone: "store" },
  { id: "out", label: "전송 중인 응답", role: "끊긴다", x: C[1], y: R[3], tone: "warn" },
  { id: "test", label: "직접 재기", role: "복제본 죽이기", x: C[0], y: R[3] },
];

const SPARE: ShortNode = { id: "pick", label: "남은 복제본", role: "준비돼 있다", x: C[1], y: R[1] };

/** step번째 절의 그림. 지나온 상자를 남기고 새 상자를 하나 더한다. */
function at(step: number, request: string) {
  const req: ShortNode = { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" };
  // 첫 장면에는 남은 복제본이 보이고, 다음 장면에서 그 자리가 "파드 고르기"가 된다.
  const shown = step === 1 ? [PARTS[0], SPARE] : PARTS.slice(0, step);
  const path = ["req", ...shown.map((node) => node.id)];
  const edges = step === 1 ? [{ from: "req", to: SPARE.id }] : path.slice(1).map((to, i) => ({ from: path[i], to }));
  return {
    nodes: [req, ...shown],
    edges,
    pulses: [{ ...edges[edges.length - 1], kind: "request" as const }],
    zoom: ZOOM,
    highlight: [PARTS[step - 1].id],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-failure",
  tag: "44.4 장애 흡수",
  question: "GPU가 멈추면 어떤 요청을 다시 처리할 수 있을까?",
  scenes: [
    {
      label: "갈림",
      title: "GPU가 멈췄을 때 세 요청은 어떻게 될까?",
      subtitle: "첫 토큰을 보냈는지 확인한다",
      diagram: at(1, "새 요청"),
      takeaway: "**장애 흡수** 여부는 응답을 보내기 시작했는지에 달렸다",
      narration: "GPU 한 장이 멈췄다. 남은 복제본이 준비돼 있다면 새 요청 하나를 받을 수 있다. 첫 토큰을 보내기 전이고 응답이 확정되지 않은 요청도 다시 시도할 수 있다. 이미 보내기 시작한 응답은 다른 복제본에 중간 상태가 없어 끊긴다.",
      mentions: ["장애 흡수", "GPU 한 장", "남은 복제본", "요청 하나"],
    },
    {
      label: "시간",
      title: "가장 가까운 층이 먼저 대신할 곳을 고른다",
      subtitle: "층마다 시간의 자릿수가 다르다",
      diagram: at(2, "다른 파드로"),
      takeaway: "**파드 고르기**는 밀리초, 리전을 바꾸면 초~분이다",
      narration: "같은 클러스터에 대신할 파드가 있으면 파드 고르기가 밀리초 안에 넘긴다. 게이트웨이는 초, 중앙의 재스케줄은 분 단위다.",
      mentions: ["파드 고르기"],
    },
    {
      label: "대수",
      title: "빠진 한 대의 몫은 남은 대가 나눠 받는다",
      subtitle: "8대를 60퍼센트로 돌리던 경우",
      diagram: at(3, "남은 대에 간다"),
      takeaway: "**남은 7대**의 부하는 68.6퍼센트라 버틴다",
      narration: "여덟 대를 60퍼센트로 돌리다 한 대를 잃으면 남은 7대가 68.6퍼센트를 받는다. 두 대였다면 120퍼센트라 넘친다.",
      mentions: ["남은 7대"],
    },
    {
      label: "포화",
      title: "바쁜 파드는 빼지 않고 요청을 거절한다",
      subtitle: "포화는 장애가 아니다",
      diagram: at(4, "등급을 본다"),
      takeaway: "**포화 파드**를 빼면 연쇄, 두고 거절하면 남는다",
      narration: "남은 파드가 가득 찼을 때 그 파드를 빼면 몫이 옮겨 가 차례로 무너진다. 포화 파드는 두고 낮은 등급 요청부터 거절한다.",
      mentions: ["포화 파드"],
    },
    {
      label: "상태",
      title: "중앙과 끊기면 잔액은 닫는 쪽으로 간다",
      subtitle: "상태마다 버티는 방식이 다르다",
      diagram: at(5, "잔액을 쓴다"),
      takeaway: "**리전 배정액** 안에서만 차감하면 넘지 않는다",
      narration: "라우팅 가중치는 낡은 값으로 버텨도 되지만 잔액은 다르다. (가정) 100을 리전 배정액 40·30·30으로 미리 나눠 둔다.",
      mentions: ["리전 배정액"],
    },
    {
      label: "끊김",
      title: "다른 복제본은 전송 중이던 응답을 이어서 보내지 못한다",
      subtitle: "계획한 종료와 갑작스러운 중단",
      diagram: at(6, "첫 글자 뒤"),
      takeaway: "계획한 종료라면 **전송 중인 응답**이 끝날 때까지 기다린다",
      narration: "요청 하나에 답을 보내던 GPU가 갑자기 멈추면 전송 중인 응답이 끊긴다. 배포할 때는 새 요청을 먼저 막고 진행 중인 요청이 끝나기를 기다렸다가 종료한다.",
      mentions: ["전송 중인 응답", "요청 하나"],
    },
    {
      label: "한계",
      title: "흡수 시간은 아직 재 본 값이 아니다",
      subtitle: "직접 재는 방법이 남는다",
      diagram: at(7, "시간을 잰다"),
      takeaway: "**직접 재기**는 복제본을 죽이고 시간을 적는 일이다",
      narration: "층별 흡수 시간은 구조에서 끌어낸 크기 순서다. 직접 재기는 복제본을 하나씩 죽이고 요청 하나가 다시 정상 응답을 받기까지를 기록하는 일이다.",
      mentions: ["직접 재기", "요청 하나"],
    },
  ],
};
