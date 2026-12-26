import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/vllm-scheduler의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 요청 하나(글의 P)다. 숫자는 모두 해당 절 본문의 설명용 가정 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

/* 1절 overview */
export const VS_OVERVIEW: ShortExplainerSpec = {
  id: "vs-overview",
  tag: "1절 두 기다림",
  question: "긴 입력이 오면?",
  scenes: [
    {
      label: "도착",
      title: "두 답을 쓰는 중에 긴 문서가 온다",
      subtitle: "같은 계산을 나눠야 한다",
      diagram: { nodes: [P("긴 문서"), N("old", "진행 중 요청", "답 두 개", C[1], R[1], "muted")] },
      takeaway: "**요청 하나**가 **진행 중 요청** 곁에 선다",
      narration: "두 사람이 답을 받고 있을 때 긴 문서를 든 요청 하나가 도착한다. 진행 중 요청과 새 요청은 같은 계산 자원을 원한다.",
      mentions: ["요청 하나", "진행 중 요청"],
    },
    {
      label: "한쪽만",
      title: "문서만 읽으면 화면의 답이 멈춘다",
      subtitle: "기존 답만 쓰면 반대로 막힌다",
      diagram: { nodes: [P("시작 못 함"), N("old", "진행 중 요청", "화면이 멈춤", C[1], R[1], "warn"), N("stall", "한쪽만", "기다림이 생김", C[1], R[2], "warn")], edges: [{ from: "old", to: "stall" }], highlight: ["stall"] },
      takeaway: "**한쪽만** 고르면 누군가는 오래 기다린다",
      narration: "문서를 끝까지 읽는 동안에는 답이 끊겨 보이고, 기존 답만 처리하면 새 문서는 영영 시작하지 못한다. 어느 쪽이든 한쪽만 고른 값이다.",
      mentions: ["한쪽만"],
    },
    {
      label: "나눠서",
      title: "매번 처리할 양을 나눠 셋이 함께 간다",
      subtitle: "누가, 얼마나, 언제 빠지나",
      diagram: { nodes: [P("조금씩 읽음"), N("old", "진행 중 요청", "계속 진행", C[1], R[1]), N("split", "양 나누기", "매 실행마다", C[0], R[1], "accent")], edges: [{ from: "req", to: "split" }], pulses: [{ from: "req", to: "split", kind: "request" }], highlight: ["split"] },
      takeaway: "**양 나누기**가 세 요청을 함께 진행시킨다",
      narration: "이 글은 양 나누기로 셋을 함께 진행한다. 누가 먼저인지, 얼마나 줄지, 공간이 모자라면 누구를 뺄지, 결과를 어떻게 반영할지를 차례로 정한다.",
      mentions: ["양 나누기"],
    },
  ],
};

/* 2절 black-box */
export const VS_CONTRACT: ShortExplainerSpec = {
  id: "vs-contract",
  tag: "2절 입출력",
  question: "무엇을 받아 내놓나?",
  scenes: [
    {
      label: "입력",
      title: "위치와 순서, 계산량과 공간을 받는다",
      subtitle: "선택 전에 읽는 것",
      diagram: { nodes: [P("현재·목표 위치"), N("limit", "쓸 수 있는 양", "계산·공간", C[1], R[0]), N("order", "대기 순서", "누가 먼저", C[0], R[1])] },
      takeaway: "**요청 하나**와 **쓸 수 있는 양**이 입력이다",
      narration: "요청 하나마다 현재 위치와 목표 위치를 읽고 대기 순서를 확인한다. 이번에 쓸 수 있는 양은 계산과 저장 공간 양쪽에서 잰다.",
      mentions: ["요청 하나", "쓸 수 있는 양", "대기 순서"],
    },
    {
      label: "계획",
      title: "요청별 처리량과 저장 위치를 낸다",
      subtitle: "아직은 계획이다",
      diagram: { nodes: [P("현재·목표 위치"), N("limit", "쓸 수 있는 양", "계산·공간", C[1], R[0]), N("order", "대기 순서", "누가 먼저", C[0], R[1]), N("plan", "이번 계획", "몫·저장 위치", C[0], R[2], "accent")], edges: [{ from: "order", to: "plan" }], pulses: [{ from: "order", to: "plan", kind: "request" }], highlight: ["plan"] },
      takeaway: "**이번 계획**은 아직 끝난 일이 아니다",
      narration: "출력은 요청별 처리량과 저장 위치를 적은 이번 계획이다. 실행 도중 취소되거나 공간을 얻지 못하면 계획대로 되지 않을 수 있다.",
      mentions: ["이번 계획"],
    },
    {
      label: "반영",
      title: "끝난 결과만 위치를 바꾼다",
      subtitle: "그리고 다시 고른다",
      diagram: { nodes: [P("위치 갱신"), N("limit", "쓸 수 있는 양", "다시 확인", C[1], R[0]), N("order", "대기 순서", "다시 고름", C[0], R[1]), N("plan", "이번 계획", "실행됨", C[0], R[2]), N("done", "실행 결과", "완료·취소", C[1], R[2], "store")], edges: [{ from: "plan", to: "done" }, { from: "done", to: "limit" }], pulses: [{ from: "plan", to: "done", kind: "payload" }], highlight: ["done"] },
      takeaway: "**실행 결과**를 반영해야 같은 일을 두 번 세지 않는다",
      narration: "실행 결과가 돌아오면 끝난 요청을 빼고 위치를 고친 뒤 다시 고른다. 그래야 같은 일을 두 번 세거나 끝난 요청을 붙들지 않는다.",
      mentions: ["실행 결과"],
    },
  ],
};

/* 3절 small-case */
const R12 = (role: string) => N("r", "R1·R2", role, C[1], R[0], "muted");
export const VS_CASE: ShortExplainerSpec = {
  id: "vs-case",
  tag: "3절 작은 사례",
  question: "3은 어떻게 남나?",
  scenes: [
    {
      label: "세 요청",
      title: "진행 둘은 1개, 새 요청은 12개를 원한다",
      subtitle: "전체 상한 5, 요청 3개까지",
      diagram: { nodes: [N("req", "요청 하나", "P, 입력 12", C[0], R[0], "accent"), R12("남은 양 1씩"), N("cap", "전체 상한", "5조각", C[1], R[1])] },
      takeaway: "**요청 하나**는 12, **R1·R2**는 1씩 남았다",
      narration: "R1·R2는 목표 9 중 8을 계산해 1씩 남았고, 요청 하나인 P는 입력 12조각을 하나도 읽지 않았다. 조각은 모델의 처리 단위이며 글자 수가 아니다. 가정이다.",
      mentions: ["요청 하나", "R1·R2"],
    },
    {
      label: "상한",
      title: "전체 5와 요청별 4가 함께 걸린다",
      subtitle: "공간은 충분하다고 둔다",
      diagram: { nodes: [N("req", "요청 하나", "상한 4", C[0], R[0], "accent"), R12("1씩 먼저"), N("cap", "전체 상한", "5조각", C[1], R[1], "accent"), N("each", "긴 입력 상한", "4조각", C[0], R[1])], edges: [{ from: "r", to: "cap" }], highlight: ["each"] },
      takeaway: "**전체 상한** 5 아래에 **긴 입력 상한** 4가 있다",
      narration: "한 번의 전체 상한은 5조각, 긴 입력 상한은 4조각이다. 후보를 미리 만드는 기능과 비동기 겹침은 끄고, R1·R2는 네 번 내내 이어진다고 둔다. 모두 가정이다.",
      mentions: ["전체 상한", "긴 입력 상한", "R1·R2"],
    },
    {
      label: "3개",
      title: "5−1−1=3, 상한 4보다 작은 3만 넣는다",
      subtitle: "읽은 위치는 끝나야 3",
      diagram: { nodes: [N("req", "요청 하나", "읽은 0→3", C[0], R[0], "accent"), R12("1씩"), N("cap", "전체 상한", "5−1−1=3", C[1], R[1]), N("each", "긴 입력 상한", "4조각", C[0], R[1], "muted"), N("give", "P의 몫", "3조각", C[1], R[2], "store")], edges: [{ from: "cap", to: "give" }], pulses: [{ from: "cap", to: "give", kind: "payload" }], highlight: ["give"] },
      takeaway: "**P의 몫**은 상한 4가 아니라 남은 3이다",
      narration: "R1에 1개, R2에 1개를 주면 3개가 남아 P의 몫이 된다. 실제 계산이 끝나야 요청 하나의 읽은 위치가 0에서 3으로 바뀌었다고 확인한다.",
      mentions: ["P의 몫", "요청 하나"],
    },
  ],
};

/* 4절 inside-scheduler */
export const VS_RECORD: ShortExplainerSpec = {
  id: "vs-record",
  tag: "4절 기록",
  question: "무엇을 함께 적나?",
  scenes: [
    {
      label: "기존 먼저",
      title: "진행 중인 요청의 필요량부터 본다",
      subtitle: "목표에서 계산한 위치를 뺀다",
      diagram: { nodes: [N("old", "진행 중 요청", "목표−계산", C[0], R[0], "accent"), N("need", "필요한 양", "예산·공간 검사", C[1], R[0]), N("undo", "예약 되돌림", "요청을 빼면", C[1], R[1], "muted")], edges: [{ from: "old", to: "need" }], pulses: [{ from: "old", to: "need", kind: "request" }] },
      takeaway: "**진행 중 요청**의 **필요한 양**을 먼저 줄인다",
      narration: "진행 중 요청마다 목표 위치에서 계산한 위치를 빼 필요한 양을 구하고, 예산과 공간에 맞춰 줄인다. 뒤에서 요청을 빼면 예약 되돌림도 해야 한다.",
      mentions: ["진행 중 요청", "필요한 양", "예약 되돌림"],
    },
    {
      label: "새 요청",
      title: "새 요청은 남은 예산과 빈 자리를 받는다",
      subtitle: "자리와 예산 둘 다 필요",
      diagram: { nodes: [N("old", "진행 중 요청", "먼저 받음", C[0], R[0]), N("need", "필요한 양", "1+1", C[1], R[0]), N("undo", "예약 되돌림", "요청을 빼면", C[1], R[1], "muted"), N("rest", "남은 예산", "5−2=3", C[1], R[2]), N("req", "요청 하나", "P가 받음", C[0], R[2], "accent")], edges: [{ from: "rest", to: "req" }], pulses: [{ from: "rest", to: "req", kind: "payload" }], highlight: ["rest", "req"] },
      takeaway: "**요청 하나**는 **남은 예산** 안에서만 받는다",
      narration: "남은 예산과 빈 요청 자리가 있어야 요청 하나가 들어온다. 앞 사례에서는 진행 중 요청 둘이 1씩 쓴 뒤 3이 남는다.",
      mentions: ["요청 하나", "남은 예산", "진행 중 요청"],
    },
    {
      label: "같은 번호",
      title: "계획·진행·출력을 한 식별자로 잇는다",
      subtitle: "어긋나면 9개를 건너뛴다",
      diagram: { nodes: [N("old", "진행 중 요청", "같은 방식", C[0], R[0], "muted"), N("need", "필요한 양", "1+1", C[1], R[0], "muted"), N("undo", "예약 되돌림", "요청을 빼면", C[1], R[1], "muted"), N("rest", "남은 예산", "3", C[1], R[2], "muted"), N("req", "요청 하나", "실제 처리 3", C[0], R[2], "accent"), N("id", "요청 식별자", "계획·진행·출력", C[0], R[3], "accent"), N("miss", "기록 어긋남", "넣었다고 12", C[1], R[3], "warn")], edges: [{ from: "req", to: "id" }, { from: "id", to: "miss", dashed: true }], highlight: ["id", "miss"] },
      takeaway: "**요청 식별자**가 어긋남을 막는다",
      narration: "요청 하나의 입력 12개를 다 넣었다고 적고 실제로 3개만 처리한 것이 기록 어긋남이다. 다음 계획이 9개를 건너뛴다. 계획량, 실제 진행, 확정 출력을 같은 요청 식별자로 잇는 이유다.",
      mentions: ["요청 하나", "요청 식별자", "기록 어긋남"],
    },
  ],
};

/* 5절 why-scheduler */
export const VS_CAP: ShortExplainerSpec = {
  id: "vs-cap",
  tag: "5절 독점",
  question: "순서면 충분할까?",
  scenes: [
    {
      label: "순서만",
      title: "먼저 온 긴 입력이 예산을 다 가져간다",
      subtitle: "이미 답 받는 쪽이 기다린다",
      diagram: { nodes: [N("req", "요청 하나", "긴 입력 먼저", C[0], R[0], "accent"), N("all", "예산 전부", "긴 입력에", C[1], R[0], "warn"), N("cap", "요청별 상한", "없음", C[0], R[1], "muted")], edges: [{ from: "req", to: "all" }], pulses: [{ from: "req", to: "all", kind: "request" }] },
      takeaway: "**예산 전부**를 주면 답 받는 사용자가 멈춘다",
      narration: "도착한 순서대로만 고르고 긴 입력에 예산 전부를 주면, 이미 답을 받는 사용자가 기다리게 된다.",
      mentions: ["예산 전부"],
    },
    {
      label: "4로 제한",
      title: "4로 막아도 기존 둘을 먼저 주면 3이 남는다",
      subtitle: "순서·요청별·전체 상한",
      diagram: { nodes: [N("req", "요청 하나", "긴 입력", C[0], R[0], "accent"), N("all", "예산 전부", "전체는 5", C[1], R[0], "muted"), N("cap", "요청별 상한", "4", C[0], R[1]), N("old", "진행 중 요청", "1+1 먼저", C[1], R[1]), N("got", "실제 몫", "3", C[0], R[2], "store")], edges: [{ from: "cap", to: "got" }], pulses: [{ from: "cap", to: "got", kind: "payload" }], highlight: ["old", "got"] },
      takeaway: "**실제 몫**은 순서와 두 상한이 함께 정한다",
      narration: "요청별 상한을 4로 두어도 진행 중 요청을 먼저 배정하면 요청 하나의 실제 몫은 3이다. 순서와 요청별 상한, 전체 상한을 함께 봐야 한다.",
      mentions: ["요청별 상한", "실제 몫", "진행 중 요청", "요청 하나"],
    },
    {
      label: "공간",
      title: "앞 요청이 공간에서 막히면 골라야 한다",
      subtitle: "멈출까, 건너뛸까",
      diagram: { nodes: [N("req", "요청 하나", "긴 입력", C[0], R[0], "accent"), N("all", "예산 전부", "전체는 5", C[1], R[0], "muted"), N("cap", "요청별 상한", "4", C[0], R[1], "muted"), N("old", "진행 중 요청", "1+1 먼저", C[1], R[1], "muted"), N("got", "실제 몫", "3", C[0], R[2], "muted"), N("space", "공간 부족", "앞 요청 못 듦", C[1], R[2], "warn"), N("pick", "멈춤·건너뜀", "정책이 고름", C[1], R[3], "accent")], edges: [{ from: "space", to: "pick" }], highlight: ["space", "pick"] },
      takeaway: "**공간 부족**이면 **멈춤·건너뜀**을 골라야 한다",
      narration: "앞 요청은 공간 부족이고 뒤의 작은 요청은 들어갈 수 있으면 멈춤·건너뜀 가운데 정책이 골라야 한다. 건너뛰기가 반복되면 큰 앞 요청이 시작하지 못할 수도 있다.",
      mentions: ["공간 부족", "멈춤·건너뜀"],
    },
  ],
};

/* 6절 queue-batching */
export const VS_BOUNDARY: ShortExplainerSpec = {
  id: "vs-boundary",
  tag: "6절 두 결정",
  question: "때와 순서는 같을까?",
  scenes: [
    {
      label: "고정 묶음",
      title: "묶음을 고정하면 먼저 끝난 자리가 빈다",
      subtitle: "끝까지 함께 간다",
      diagram: { nodes: [N("req", "요청 하나", "묶음 바깥", C[0], R[0], "accent"), N("fixed", "고정 묶음", "함께 시작", C[1], R[0]), N("idle", "빈 자리", "끝난 뒤에도", C[1], R[1], "warn")], edges: [{ from: "fixed", to: "idle" }] },
      takeaway: "**고정 묶음**은 **빈 자리**를 그대로 둔다",
      narration: "고정 묶음은 함께 시작해 끝까지 가므로, 먼저 끝난 요청의 빈 자리가 남는다. 도착을 잠깐 모아 만드는 방식도 만든 뒤에 고정하면 마찬가지다.",
      mentions: ["고정 묶음", "빈 자리"],
    },
    {
      label: "경계마다",
      title: "실행 경계마다 묶음을 다시 짠다",
      subtitle: "continuous batching",
      diagram: { nodes: [N("req", "요청 하나", "들어올 기회", C[0], R[0], "accent"), N("fixed", "고정 묶음", "비교 대상", C[1], R[0], "muted"), N("idle", "빈 자리", "채울 수 있음", C[1], R[1]), N("edge", "실행 경계", "매번 다시 고름", C[0], R[1], "accent")], edges: [{ from: "edge", to: "idle" }], highlight: ["edge"] },
      takeaway: "**실행 경계**가 빈 자리를 다시 채울 때를 준다",
      narration: "실행 경계마다 구성을 바꾸면 끝난 빈 자리에 새 요청을 넣을 수 있다. 여기까지는 언제 묶음을 바꾸느냐의 이야기다.",
      mentions: ["실행 경계", "빈 자리"],
    },
    {
      label: "누구를",
      title: "누구를 먼저 볼지는 대기 순서가 정한다",
      subtitle: "FCFS · priority",
      diagram: { nodes: [N("req", "요청 하나", "WAITING", C[0], R[0], "accent"), N("fixed", "고정 묶음", "비교 대상", C[1], R[0], "muted"), N("idle", "빈 자리", "채울 수 있음", C[1], R[1], "muted"), N("edge", "실행 경계", "RUNNING 뒤", C[0], R[1]), N("order", "대기 순서", "FCFS·priority", C[0], R[2]), N("gate", "자원 검사", "예산·공간", C[1], R[2], "warn")], edges: [{ from: "order", to: "gate" }], pulses: [{ from: "order", to: "gate", kind: "request" }], highlight: ["order", "gate"] },
      takeaway: "**대기 순서**가 앞서도 **자원 검사**가 남는다",
      narration: "WAITING의 요청 하나는 대기 순서에 따라 검토되지만, 앞섰다고 바로 들어오지는 않는다. 예산과 공간을 보는 자원 검사를 통과해야 한다.",
      mentions: ["요청 하나", "대기 순서", "자원 검사"],
    },
  ],
};

/* 7절 schedule-method */
export const VS_METHOD: ShortExplainerSpec = {
  id: "vs-method",
  tag: "7절 1·1·3",
  question: "위치는 어떻게 바뀌나?",
  scenes: [
    {
      label: "남은 양",
      title: "목표에서 계산한 위치를 뺀다",
      subtitle: "R1은 9−8=1",
      diagram: { nodes: [N("r", "R1·R2", "각각 1 남음", C[0], R[0]), N("req", "요청 하나", "12 남음", C[1], R[0], "accent"), N("sum", "합계", "배정 전", C[0], R[1], "muted")] },
      takeaway: "**R1·R2**는 1씩, **요청 하나**는 12가 남았다",
      narration: "R1의 남은 양은 9−8=1이고 R2도 1이다. 요청 하나인 P는 입력 12가 고스란히 남아 있다. 가정이다.",
      mentions: ["R1·R2", "요청 하나"],
    },
    {
      label: "배정",
      title: "5를 1·1·3으로 쓰면 요청 3개다",
      subtitle: "P는 상한 4, 잔여 3",
      diagram: { nodes: [N("r", "R1·R2", "1씩 배정", C[0], R[0]), N("req", "요청 하나", "3 배정", C[1], R[0], "accent"), N("sum", "합계", "1+1+3=5", C[0], R[1], "store")], edges: [{ from: "r", to: "sum" }], highlight: ["sum"] },
      takeaway: "**합계**가 5를 넘지 않게 **요청 하나**는 3만 받는다",
      narration: "요청 하나는 남은 입력 12, 요청별 상한 4, 전체 잔여 3이라는 세 조건을 받아 3을 배정받는다. 합계는 1+1+3=5다.",
      mentions: ["합계", "요청 하나"],
    },
    {
      label: "갱신",
      title: "P의 위치는 3→6→9→12로 간다",
      subtitle: "마지막 뒤에 첫 출력",
      diagram: { nodes: [N("r", "R1·R2", "다음 출력", C[0], R[0]), N("req", "요청 하나", "위치 3", C[1], R[0], "accent"), N("sum", "합계", "1+1+3=5", C[0], R[1]), N("next", "다음 실행", "남은 9", C[1], R[1], "store")], edges: [{ from: "req", to: "next" }], pulses: [{ from: "req", to: "next", kind: "payload" }], highlight: ["next"] },
      takeaway: "**다음 실행**은 바뀐 위치에서 시작한다",
      narration: "계산이 끝나면 R1·R2는 다음 출력을 얻고 요청 하나는 위치 3이 된다. 다음 실행은 남은 9에서 출발해 같은 조건이면 6, 9, 12로 간다.",
      mentions: ["R1·R2", "요청 하나", "다음 실행"],
    },
  ],
};

/* 8절 scheduler-source */
export const VS_SOURCE: ShortExplainerSpec = {
  id: "vs-source",
  tag: "8절 원문",
  question: "어디서 줄어드나?",
  scenes: [
    {
      label: "두 번 줄임",
      title: "남은 9를 상한 4로, 다시 잔여 3으로",
      subtitle: "scheduler.py 516–523행",
      diagram: { nodes: [N("req", "요청 하나", "남은 9", C[0], R[0], "accent"), N("cap", "요청별 상한", "4", C[1], R[0]), N("rest", "잔여 예산", "3", C[1], R[1])], edges: [{ from: "req", to: "cap" }, { from: "cap", to: "rest" }], pulses: [{ from: "req", to: "cap", kind: "payload" }] },
      takeaway: "**요청별 상한** 다음에 **잔여 예산**이 걸린다",
      narration: "원문은 남은 양에 요청별 상한, 전체 잔여 예산을 순서대로 적용한다. 요청 하나가 RUNNING이면 9가 4를 거쳐 3이 된다. 처음 WAITING에서 받는 경로는 따로 잔여 예산을 검사한다.",
      mentions: ["요청 하나", "요청별 상한", "잔여 예산"],
    },
    {
      label: "기록",
      title: "배정량을 적고 전체 예산에서 뺀다",
      subtitle: "631–638행",
      diagram: { nodes: [N("req", "요청 하나", "3 배정", C[0], R[0], "accent"), N("cap", "요청별 상한", "4", C[1], R[0], "muted"), N("rest", "잔여 예산", "차감", C[1], R[1]), N("note", "배정 기록", "예정 토큰 수", C[0], R[1], "store")], edges: [{ from: "rest", to: "note" }], highlight: ["note"] },
      takeaway: "**배정 기록**은 선점되면 되돌려야 할 수 있다",
      narration: "계획한 양은 배정 기록(num_scheduled_tokens)에 적히고 잔여 예산에서 빠진다. 뒤에 선점되면 이미 배정한 양을 되돌리는 분기도 있다.",
      mentions: ["배정 기록", "잔여 예산"],
    },
    {
      label: "경계",
      title: "계산 위치는 GPU 완료의 증명이 아니다",
      subtitle: "조건이 더 붙는 실제 상태",
      diagram: { nodes: [N("req", "요청 하나", "3 배정", C[0], R[0], "accent"), N("cap", "요청별 상한", "4", C[1], R[0], "muted"), N("rest", "잔여 예산", "차감", C[1], R[1], "muted"), N("note", "배정 기록", "예정 토큰 수", C[0], R[1]), N("count", "계산 위치", "앞서 갱신 가능", C[0], R[2], "accent"), N("gpu", "GPU 완료", "따로 확인", C[1], R[2], "warn")], edges: [{ from: "count", to: "gpu", dashed: true, dir: "none" }], highlight: ["count", "gpu"] },
      takeaway: "**계산 위치**와 **GPU 완료**를 같다고 읽지 않는다",
      narration: "비동기 진행에서는 계산 위치가 앞서 갱신될 수 있어 GPU 완료의 증명으로 쓰지 않는다. 후보 토큰·블록 정렬 같은 추가 조건은 이 사례에서 작동하지 않는다고 가정했다.",
      mentions: ["계산 위치", "GPU 완료"],
    },
  ],
};

/* 10절 priority-order */
export const VS_PRIORITY: ShortExplainerSpec = {
  id: "vs-priority",
  tag: "10절 순서",
  question: "앞서면 다 되나?",
  scenes: [
    {
      label: "비교",
      title: "값이 작은 P가 늦게 와도 먼저다",
      subtitle: "같으면 먼저 온 쪽",
      diagram: { nodes: [N("req", "요청 하나", "P: 값 1, 늦음", C[0], R[0], "accent"), N("q", "요청 Q", "값 2, 먼저", C[1], R[0]), N("order", "검토 순서", "P → Q", C[0], R[1], "store")], edges: [{ from: "req", to: "order" }], pulses: [{ from: "req", to: "order", kind: "request" }] },
      takeaway: "**검토 순서**는 값이 먼저, 도착이 다음이다",
      narration: "priority 값이 P는 1, Q는 2라면 P가 늦게 왔어도 검토 순서에서 앞선다. 두 값이 같으면 원문은 request_id와 객체 id까지 차례로 비교한다. 가정이다.",
      mentions: ["검토 순서"],
      textOnly: ["요청 Q"], // 본문에는 "Q"로만 적는다.
    },
    {
      label: "재삽입",
      title: "선점한 요청이 늘 맨 앞은 아니다",
      subtitle: "FCFS와 priority가 다르다",
      diagram: { nodes: [N("req", "요청 하나", "선점됨", C[0], R[0], "accent"), N("q", "요청 Q", "값 2", C[1], R[0], "muted"), N("order", "검토 순서", "정책이 정함", C[0], R[1]), N("fcfs", "FCFS 대기열", "맨 앞에 넣음", C[0], R[2]), N("heap", "우선순위 힙", "값대로 정렬", C[1], R[2])], edges: [{ from: "order", to: "fcfs" }], highlight: ["fcfs", "heap"] },
      takeaway: "**FCFS 대기열**과 **우선순위 힙**의 prepend는 다르다",
      narration: "FCFS 대기열은 새 요청을 뒤에, 선점한 요청을 앞에 넣는다. 우선순위 힙에서는 prepend라는 이름이어도 같은 정렬 규칙으로 다시 넣는다.",
      mentions: ["FCFS 대기열", "우선순위 힙"],
      textOnly: ["요청 Q"],
    },
    {
      label: "공간",
      title: "앞 할당이 실패하면 뒤도 기다릴 수 있다",
      subtitle: "빈 200, 앞 500, 뒤 20",
      diagram: { nodes: [N("req", "요청 하나", "순서는 앞", C[0], R[0], "muted"), N("q", "요청 Q", "순서는 뒤", C[1], R[0], "muted"), N("order", "검토 순서", "앞부터", C[0], R[1]), N("free", "빈 블록", "200개", C[1], R[1], "store"), N("fcfs", "FCFS 대기열", "맨 앞에 넣음", C[0], R[2], "muted"), N("heap", "우선순위 힙", "값대로 정렬", C[1], R[2], "muted"), N("stop", "순회 중단", "앞 500·뒤 20", C[0], R[3], "warn")], edges: [{ from: "order", to: "free" }], highlight: ["free", "stop"] },
      takeaway: "**순회 중단** 경로에서는 뒤 요청도 기다린다",
      narration: "빈 블록이 200개인데 앞 요청은 500, 뒤 요청은 20이 필요하다고 하자. 앞 할당 실패에서 순회 중단이 일어나면 둘 다 기다리지만, 건너뛰는 분기도 있어 모든 대기가 이 경로는 아니다.",
      mentions: ["빈 블록", "순회 중단"],
    },
  ],
};

/* 14절 scheduler-limits */
export const VS_LIMITS: ShortExplainerSpec = {
  id: "vs-limits",
  tag: "14절 설정",
  question: "무엇을 함께 볼까?",
  scenes: [
    {
      label: "평균",
      title: "평균 길이가 같아도 몰리면 달라진다",
      subtitle: "지연과 저장 압박",
      diagram: { nodes: [N("avg", "평균 길이", "두 부하 동일", C[0], R[0]), N("burst", "긴 입력 몰림", "지연·KV 압박", C[1], R[0], "warn"), N("dist", "길이 분포", "그대로 보존", C[0], R[1], "store")], edges: [{ from: "avg", to: "burst", dashed: true, dir: "none" }] },
      takeaway: "**평균 길이**만으로는 **긴 입력 몰림**이 안 보인다",
      narration: "평균 길이가 같은 두 부하라도 긴 입력 몰림이 있으면 지연과 저장 공간 압박이 달라진다. 길이 분포와 도착 간격, 사용자·우선순위 구성을 보존해야 한다.",
      mentions: ["평균 길이", "긴 입력 몰림", "길이 분포"],
    },
    {
      label: "굶주림",
      title: "낮은 순위는 조건을 갖춰도 오래 기다린다",
      subtitle: "맨 앞 하나만 보지 않는다",
      diagram: { nodes: [N("avg", "평균 길이", "두 부하 동일", C[0], R[0], "muted"), N("burst", "긴 입력 몰림", "지연·KV 압박", C[1], R[0], "muted"), N("dist", "길이 분포", "그대로 보존", C[0], R[1], "muted"), N("req", "요청 하나", "낮은 순위", C[1], R[1], "accent"), N("age", "대기 나이 분포", "뒤에 밀린 것", C[1], R[2], "store")], edges: [{ from: "req", to: "age" }], highlight: ["req", "age"] },
      takeaway: "**대기 나이 분포**까지 봐야 밀린 요청이 보인다",
      narration: "자원 조건을 채운 낮은 순위의 요청 하나도 높은 순위가 계속 들어오면 오래 기다릴 수 있다. 맨 앞의 나이 하나가 아니라 대기 나이 분포를 본다.",
      mentions: ["요청 하나", "대기 나이 분포"],
    },
    {
      label: "함께 기록",
      title: "설정을 바꾸면 여러 값을 같이 남긴다",
      subtitle: "첫 출력·간격·KV·재계산·CPU",
      diagram: { nodes: [N("avg", "평균 길이", "두 부하 동일", C[0], R[0], "muted"), N("burst", "긴 입력 몰림", "지연·KV 압박", C[1], R[0], "muted"), N("dist", "길이 분포", "같은 부하", C[0], R[1]), N("req", "요청 하나", "낮은 순위", C[1], R[1], "muted"), N("age", "대기 나이 분포", "뒤에 밀린 것", C[1], R[2], "muted"), N("knob", "설정 값", "예산·수·상한", C[0], R[2], "accent"), N("rec", "함께 기록", "지연·KV·CPU", C[0], R[3], "accent")], edges: [{ from: "knob", to: "rec" }], highlight: ["knob", "rec"] },
      takeaway: "**설정 값**을 바꾸면 **함께 기록**할 것이 늘어난다",
      narration: "설정 값을 바꿀 때마다 첫 출력과 간격 분포, KV 사용량, 재계산, CPU 비용을 함께 기록한다. CPU 시간이 요청 수에 늘 비례하는 것도 아니니 실제 선택·할당·조회 시간을 잰다.",
      mentions: ["설정 값", "함께 기록"],
    },
  ],
};
