// 장면 1 overview, 장면 2 case, 장면 3 lookup, 장면 4 copy-boundary, 장면 5 summary, 장면 6 ancestor, 장면 7 ancestry-order, 장면 8 replay, 장면 9 save, 장면 10 trust, 장면 11 failure, 장면 12 evidence, 장면 13 self-check
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

// 위의 세 칸(남겨 둔 상태 → 상태 재구성 → 요청한 상태)은 장 흐름 그림의 이름을 그대로 쓰고 끝까지 남긴다.
// 아래 두 칸만 절마다 바뀐다.
function scene(roles: readonly [string, string, string], extra: readonly Box[] = []): ShortDiagram {
  const top: ShortNode[] = [
    { id: "kept", label: "남겨 둔 상태", role: roles[0], x: C[0], y: R[0], tone: "base" },
    { id: "rebuild", label: "상태 재구성", role: roles[1], x: C[1], y: R[0], tone: "accent" },
    { id: "asked", label: "요청한 상태", role: roles[2], x: C[1], y: R[1], tone: "store" },
  ];
  const more: ShortNode[] = extra.map(([label, role, tone], i) => ({
    id: "extra" + i, label, role, x: C[i], y: R[2], tone: tone ?? "base",
  }));
  const edges = [{ from: "kept", to: "rebuild" }, { from: "rebuild", to: "asked" }];
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "6장 상태 조회"], origin: { x: 222, y: 99 } },
    nodes: [...top, ...more],
    edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: more.length ? more.map((node) => node.id) : ["rebuild"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-psc",
  tag: "상태 재구성",
  question: "없는 상태는 어떻게 만들까?",
  scenes: [
    {
      label: "전체",
      title: "slot 100의 상태에서 105까지 간다",
      subtitle: "요청한 시점의 사본은 없다.",
      diagram: scene(["slot 100", "block 2개", "slot 105"]),
      takeaway: "**남겨 둔 상태**에서 출발해 **요청한 상태**를 만든다.",
      narration: "남겨 둔 상태를 찾아 상태 재구성을 거치면 요청한 상태가 나온다.",
      mentions: ["남겨 둔 상태", "상태 재구성", "요청한 상태"],
    },
    {
      label: "입력",
      title: "무엇을 요청했는지 정한다",
      subtitle: "slot과 줄인 root는 설명용 값이다.",
      diagram: scene(["state 100", "빈 slot 3개", "0x105…"], [["block 102", "parent 100"], ["block 105", "목표 block"]]),
      takeaway: "요청 값은 **block 105**의 root다.",
      narration: "block 102와 block 105 사이에는 빈 slot이 있다.",
      mentions: ["block 102", "block 105"],
    },
    {
      label: "조회",
      title: "가까운 곳부터 찾아본다",
      subtitle: "세 곳에 없을 때 다시 만든다.",
      diagram: scene(["찾는 중", "마지막 경로", "0x105…"], [["메모리 캐시", "32칸·8칸", "store"], ["DB 상태", "저장본", "store"]]),
      takeaway: "**메모리 캐시**와 **DB 상태**에 없으면 다시 만든다.",
      narration: "메모리 캐시 두 곳을 먼저 보고 DB 상태를 본 다음에 상태 재구성으로 간다.",
      mentions: ["메모리 캐시", "DB 상태", "상태 재구성"],
    },
    {
      label: "소유",
      title: "받은 상태를 바꿔도 될까?",
      subtitle: "cache hit에서 경로가 갈린다.",
      diagram: scene(["cache 안", "반환 방식", "호출자 몫"], [["일반 조회", "사본 반환"], ["NoCopy", "읽기만", "warn"]]),
      takeaway: "**일반 조회**는 사본, **NoCopy**는 같은 객체다.",
      narration: "일반 조회로 받은 값은 cache와 분리되고 NoCopy로 받은 값은 바꾸면 안 된다.",
      mentions: ["일반 조회", "NoCopy"],
    },
    {
      label: "요약",
      title: "요약에는 두 값만 있다",
      subtitle: "시작 상태는 따로 찾는다.",
      diagram: scene(["따로 탐색", "요약 읽기", "slot 105"], [["목표 slot", "105"], ["목표 root", "0x105…"]]),
      takeaway: "요약은 **목표 slot**과 **목표 root**뿐이다.",
      narration: "목표 slot과 목표 root만으로는 어디서 시작할지 알 수 없다.",
      mentions: ["목표 slot", "목표 root"],
    },
    {
      label: "출발점",
      title: "부모를 따라 상태를 찾는다",
      subtitle: "105에서 102, 100으로 거슬러 간다.",
      diagram: scene(["state 100", "출발점 결정", "slot 105"], [["부모 102", "상태 없음", "muted"], ["부모 100", "DB에 있음", "store"]]),
      takeaway: "**부모 100**의 상태가 출발점이 된다.",
      narration: "부모 102에는 상태가 없어서 부모 100까지 더 거슬러 간다.",
      mentions: ["부모 102", "부모 100"],
    },
    {
      label: "순서",
      title: "거꾸로 모아 바로 세운다",
      subtitle: "시간 순서로 되돌려 건넨다.",
      diagram: scene(["state 100", "block 정렬", "slot 105"], [["모은 순서", "105 → 102"], ["적용 순서", "102 → 105"]]),
      takeaway: "**모은 순서**를 뒤집은 것이 **적용 순서**다.",
      narration: "모은 순서는 부모 방향이라서 뒤집어야 적용 순서가 된다.",
      mentions: ["모은 순서", "적용 순서"],
    },
    {
      label: "재실행",
      title: "빈 slot도 한 칸씩 지난다",
      subtitle: "block은 있는 칸에서만 적용한다.",
      diagram: scene(["slot 100", "다시 실행", "state 105"], [["slot 처리", "5번"], ["block 적용", "2번"]]),
      takeaway: "**slot 처리**는 5번, **block 적용**은 2번이다.",
      narration: "slot 처리에는 빈 칸도 들어가고 block 적용은 저장된 두 개뿐이다.",
      mentions: ["slot 처리", "block 적용", "5번", "2번"],
    },
    {
      label: "저장",
      title: "다음 조회를 위해 남긴다",
      subtitle: "epoch 시작이면 한 곳에 더 넣는다.",
      diagram: scene(["새로 남김", "SaveState", "post-state"], [["summary", "DB에 저장", "store"], ["hot cache", "복사 없이"]]),
      takeaway: "**summary**를 저장한 뒤 **hot cache**에 넣는다.",
      narration: "summary 저장이 성공해야 hot cache에 상태 객체를 넣는다.",
      mentions: ["summary", "hot cache"],
    },
    {
      label: "전제",
      title: "저장된 block이라는 전제",
      subtitle: "새 block 검사와는 다른 경로다.",
      diagram: scene(["state 100", "일부 검사 생략", "state 105"], [["서명 검사", "반복 안 함", "muted"], ["root 비교", "반복 안 함", "muted"]]),
      takeaway: "**서명 검사**와 **root 비교**는 여기서 하지 않는다.",
      narration: "이미 검증해 저장한 block이라서 서명 검사와 root 비교를 되풀이하지 않는다.",
      mentions: ["서명 검사", "root 비교"],
    },
    {
      label: "실패",
      title: "도중에 막히면 어디서 멈출까?",
      subtitle: "다른 branch로 메우지 않는다.",
      diagram: scene(["못 찾으면", "오류", "결과 없음"], [["부모 없음", "탐색 중단", "warn"], ["처리 실패", "nil 반환", "warn"]]),
      takeaway: "**부모 없음**과 **처리 실패**는 오류로 끝난다.",
      narration: "부모 없음이면 탐색이 멈추고 처리 실패면 완성되지 않은 상태를 주지 않는다.",
      mentions: ["부모 없음", "처리 실패"],
    },
    {
      label: "근거",
      title: "어디에서 확인했을까?",
      subtitle: "판과 커밋을 고정한다.",
      diagram: scene(["slot 100", "설명용 사례", "slot 105"], [["Prysm 코드", "v7.3.1"], ["합의 규격", "처리 순서"]]),
      takeaway: "**Prysm 코드**는 구현을, **합의 규격**은 순서를 보여 준다.",
      narration: "Prysm 코드의 캐시 크기와 복사 정책은 합의 규격이 정한 것이 아니다.",
      mentions: ["Prysm 코드", "합의 규격"],
    },
    {
      label: "되짚기",
      title: "요청부터 결과까지 말해 본다",
      subtitle: "slot 100에서 105까지 다시 따라간다.",
      diagram: scene(["slot 100", "순서대로", "slot 105"], [["순서 말하기", "조회부터"], ["이유 말하기", "왜 그럴까"]]),
      takeaway: "**순서 말하기**와 **이유 말하기**로 확인한다.",
      narration: "순서 말하기를 마치면 이유 말하기로 각 선택을 설명해 본다.",
      mentions: ["순서 말하기", "이유 말하기"],
    },
  ],
};
