// 장면 1 overview, 장면 2 case, 장면 3 checkpoint-sync, 장면 4 phases, 장면 5 initial-sync, 장면 6 owner, 장면 7 regular-sync, 장면 8 failure, 장면 9 evidence, 장면 10 self-check
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

// 위의 세 칸(빠진 구간 → 기록 따라잡기 → 현재의 기록)은 장 흐름 그림의 이름을 그대로 쓰고 끝까지 남긴다.
// 아래 두 칸만 절마다 바뀐다.
function scene(roles: readonly [string, string, string], extra: readonly Box[]): ShortDiagram {
  const top: ShortNode[] = [
    { id: "gap", label: "빠진 구간", role: roles[0], x: C[0], y: R[0], tone: "base" },
    { id: "catch", label: "기록 따라잡기", role: roles[1], x: C[1], y: R[0], tone: "accent" },
    { id: "now", label: "현재의 기록", role: roles[2], x: C[1], y: R[1], tone: "store" },
  ];
  const more: ShortNode[] = extra.map(([label, role, tone], i) => ({
    id: "extra" + i, label, role, x: C[i], y: R[2], tone: tone ?? "base",
  }));
  const edges = [{ from: "gap", to: "catch" }, { from: "catch", to: "now" }];
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "5장 동기화"], origin: { x: 66, y: 99 } },
    nodes: [...top, ...more],
    edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: more.map((node) => node.id),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-psy",
  tag: "Prysm 동기화",
  question: "빠진 구간을 어떻게 채울까?",
  scenes: [
    {
      label: "전체",
      title: "slot 100에 선 node가 140까지 간다",
      subtitle: "뒤쪽 range가 먼저 와도 앞부터 처리한다.",
      diagram: scene(["101 ~ 140", "앞에서부터", "slot 140"], [["요청 순서", "network I/O"], ["반영 순서", "chain state"]]),
      takeaway: "**요청 순서**와 **반영 순서**를 떼어 놓는다.",
      narration: "빠진 구간은 미리 여러 곳을 요청하되, 기록 따라잡기는 앞에서부터 반영해 현재의 기록에 닿는다.",
      mentions: ["빠진 구간", "기록 따라잡기", "현재의 기록", "요청 순서", "반영 순서"],
    },
    {
      label: "입력",
      title: "네 개의 slot 값을 정해 둔다",
      subtitle: "4 slot batch는 설명용 값이다.",
      diagram: scene(["head 100", "4 slot씩", "현재 140"], [["시작 기록", "slot 96"], ["확정 목표", "slot 128"]]),
      takeaway: "**시작 기록**은 slot 96, **확정 목표**는 slot 128이다.",
      narration: "시작 기록에서 출발해 head가 100이 된 상태이고, 확정 목표는 이웃의 finalized 지점이다.",
      mentions: ["시작 기록", "확정 목표"],
    },
    {
      label: "시작점",
      title: "state와 block의 짝을 맞춘다",
      subtitle: "짝이 맞아도 출처의 신뢰는 따로다.",
      diagram: scene(["slot 96 뒤", "시작점 필요", "아직 멀다"], [["짝 검사", "body root"], ["신뢰 확인", "별도 경로"]]),
      takeaway: "**짝 검사**를 통과해도 **신뢰 확인**은 남는다.",
      narration: "짝 검사는 두 파일이 서로 맞는지 보고, 신뢰 확인은 다른 경로에서 한다.",
      mentions: ["짝 검사", "신뢰 확인"],
    },
    {
      label: "두 구간",
      title: "확정 지점을 먼저, 그다음 현재 slot",
      subtitle: "queue를 두 번 연다.",
      diagram: scene(["101 ~ 140", "두 번 나눠", "slot 140"], [["첫 단계", "100 → 128"], ["둘째 단계", "128 → 140"]]),
      takeaway: "**첫 단계**는 128까지, **둘째 단계**는 140까지다.",
      narration: "첫 단계를 마쳐야 둘째 단계가 시작된다.",
      mentions: ["첫 단계", "둘째 단계"],
    },
    {
      label: "요청",
      title: "먼저 받은 109–112는 기다린다",
      subtitle: "네 range를 미리 요청한다.",
      diagram: scene(["101 ~ 116", "range 4개", "slot 140"], [["먼저 도착", "109–112"], ["앞 range", "101–108"]]),
      takeaway: "**먼저 도착**해도 **앞 range**가 풀려야 보낸다.",
      narration: "먼저 도착한 응답은 보관하고, 앞 range가 대기를 벗어난 뒤 넘긴다.",
      mentions: ["먼저 도착", "앞 range"],
    },
    {
      label: "담당",
      title: "보냈다는 것과 반영됐다는 것은 다르다",
      subtitle: "HeadSlot은 receiver가 바꾼다.",
      diagram: scene(["101 ~ 140", "순서 전달", "head 전진"], [["queue", "순서 맞춤"], ["receiver", "검증·저장"]]),
      takeaway: "**queue**는 순서를, **receiver**는 검증과 저장을 맡는다.",
      narration: "queue가 sent로 표시해도 receiver가 처리해야 HeadSlot이 움직인다.",
      mentions: ["queue", "receiver"],
    },
    {
      label: "전환",
      title: "다 따라잡은 뒤에 새 소식을 처리한다",
      subtitle: "그 전의 remote block은 Ignore다.",
      diagram: scene(["다 채움", "완료 신호", "slot 140"], [["따라잡는 중", "Ignore", "warn"], ["완료 뒤", "정상 검증"]]),
      takeaway: "**따라잡는 중**에는 Ignore, **완료 뒤**에 검증한다.",
      narration: "따라잡는 중에 온 gossip block은 처리하지 않고, 완료 뒤에 검증 경로가 열린다.",
      mentions: ["따라잡는 중", "완료 뒤"],
    },
    {
      label: "실패",
      title: "앞이 실패하면 뒤도 내보내지 않는다",
      subtitle: "잘못된 자료와 빈 응답은 다르다.",
      diagram: scene(["앞 range", "멈추고 재시도", "전진 없음"], [["잘못된 자료", "peer 감점", "warn"], ["빈 응답", "건너뜀 표시"]]),
      takeaway: "**잘못된 자료**는 감점, **빈 응답**은 skipped다.",
      narration: "잘못된 자료를 준 peer는 감점하고, 빈 응답만으로 거짓이라고 보지는 않는다.",
      mentions: ["잘못된 자료", "빈 응답", "감점"],
    },
    {
      label: "근거",
      title: "규격과 구현을 나누어 확인한다",
      subtitle: "커밋을 고정해 읽었다.",
      diagram: scene(["101 ~ 140", "설명용 사례", "slot 140"], [["합의 규격", "요청 형식"], ["Prysm 코드", "v7.3.1"]]),
      takeaway: "**합의 규격**은 요청 형식, **Prysm 코드**는 구현이다.",
      narration: "합의 규격과 Prysm 코드는 확인하는 범위가 서로 다르다.",
      mentions: ["합의 규격", "Prysm 코드"],
    },
    {
      label: "되짚기",
      title: "순서를 지키는 이유를 말해 본다",
      subtitle: "slot 100에서 140까지를 다시 간다.",
      diagram: scene(["101 ~ 140", "앞에서부터", "slot 140"], [["순서 설명", "왜 기다릴까"], ["신뢰 설명", "왜 따로일까"]]),
      takeaway: "**순서 설명**과 **신뢰 설명**으로 확인한다.",
      narration: "순서 설명을 마친 뒤 신뢰 설명까지 스스로 답해 본다.",
      mentions: ["순서 설명", "신뢰 설명"],
    },
  ],
};
