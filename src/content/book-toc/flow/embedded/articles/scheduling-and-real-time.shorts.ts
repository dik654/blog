// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 names, 7 tasks, 8 timeline,
// 장면 9 utilization, 10 blocking, 11 source-selection, 12 source-wake, 13 source-inherit, 14 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: embedded/scheduling-and-real-time. 4권 2장 "마감과 복구"의 "마감" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 "센서 작업" 하나(C0·R0)이고 role만 바뀐다.
 * 숫자(1·2·3·4·5·7 ms, 10·50 ms, 46%, 23·27 ms, 우선순위 3·2·1, 0·3·10·12 tick)는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["임베디드", "마감과 복구", "마감"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const S = (role: string, tone: Tone = "accent") => N("sen", "센서 작업", role, C[0], R[0], tone);
const CTL = (role: string, tone: Tone = "base") => N("ctl", "제어 작업", role, C[1], R[0], tone);
const LOG = (role: string, tone: Tone = "base") => N("log", "로그 작업", role, C[0], R[1], tone);
const DL = (role: string, tone: Tone = "warn") => N("dl", "센서 마감", role, C[1], R[1], tone);
const A = (label: string, role: string, tone: Tone = "base") => N("a", label, role, C[0], R[2], tone);
const B = (label: string, role: string, tone: Tone = "base") => N("b", label, role, C[1], R[2], tone);
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-art-sched",
  tag: "마감",
  question: "한가한데 왜 늦을까?",
  scenes: [
    {
      label: "한가해도",
      title: "CPU가 한가해도 결과는 늦을 수 있다",
      subtitle: "1절 · 문제",
      diagram: {
        nodes: [S("결과를 낸다"), CTL("제어 신호"), LOG("기록 저장"), DL("넘길 수 있음")],
        edges: [go("sen", "dl", { dashed: true })],
        zoom: ZOOM,
        highlight: ["sen"],
      },
      takeaway: "평균이 절반 미만이어도 **센서 작업**은 늦을 수 있다",
      narration: "장치 하나가 제어 작업과 센서 작업, 로그 작업을 돌린다. 평균 CPU 시간이 절반에 못 미쳐도 센서 결과는 센서 마감을 넘길 수 있다.",
      mentions: ["센서 작업", "제어 작업", "로그 작업", "센서 마감"],
    },
    {
      label: "입력과 결과",
      title: "준비된 일과 마감을 넣으면 순서가 나온다",
      subtitle: "2절 · 검은 상자",
      diagram: {
        nodes: [S("준비됨"), CTL("준비됨"), LOG("준비됨"), DL("끝낼 시각"), A("시간 배정", "하나씩 실행", "accent"), B("완료 시각", "마감과 비교")],
        edges: [go("log", "a"), go("a", "b")],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**시간 배정**은 지금 실행할 작업 하나를 정한다",
      narration: "준비된 작업을 시간 배정에 넣으면 한 번에 하나씩 실행된다. 각 작업의 완료 시각을 센서 마감 같은 끝낼 시각과 비교한다.",
      mentions: ["시간 배정", "완료 시각", "센서 마감"],
    },
    {
      label: "3 ms",
      title: "제어 뒤에 센서를 돌리면 3 ms에 끝난다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [S("1–3 ms"), CTL("0–1 ms"), LOG("3 ms 필요", "muted"), DL("4 ms")],
        edges: [go("ctl", "sen")],
        zoom: ZOOM,
        highlight: ["sen", "ctl"],
      },
      takeaway: "**센서 작업**은 3 ms에 끝나 마감까지 1 ms가 남는다",
      narration: "(가정) 셋이 0 ms에 준비되면 제어 작업이 0–1 ms, 센서 작업이 1–3 ms를 쓴다. 센서 마감은 4 ms다.",
      mentions: ["센서 작업", "제어 작업", "센서 마감"],
    },
    {
      label: "잠든 일",
      title: "잠든 일은 실행 후보에서 빠진다",
      subtitle: "4절 · 이름 없는 그림",
      diagram: {
        nodes: [S("자원 기다림"), CTL("먼저 실행"), LOG("자원을 가짐"), DL("4 ms"), A("공유 자원", "로그가 잡음", "store")],
        edges: [go("log", "a")],
        zoom: ZOOM,
        highlight: ["a"],
      },
      takeaway: "**공유 자원**을 기다리는 일은 가진 쪽이 끝내야 돌아온다",
      narration: "센서 작업이 공유 자원을 기다려 잠들면 실행 후보에서 빠진다. 자원을 가진 로그 작업이 일을 끝내 줘야 다시 후보가 된다.",
      mentions: ["센서 작업", "공유 자원", "로그 작업"],
    },
    {
      label: "총량과 창",
      title: "남은 27 ms와 4 ms는 다른 셈이다",
      subtitle: "5절 · 왜 따로 셀까",
      diagram: {
        nodes: [S("한 번 2 ms"), CTL("50 ms에 10회"), LOG("50 ms에 1회"), DL("준비 뒤 4 ms"), A("CPU 일", "23 ms"), B("남는 시간", "27 ms", "accent")],
        zoom: ZOOM,
        highlight: ["a", "b", "dl"],
      },
      takeaway: "**남는 시간** 27 ms가 센서의 4 ms 안에 모인 것은 아니다",
      narration: "50 ms 동안 CPU 일은 23 ms이고 남는 시간은 27 ms다. 센서 작업이 매번 쓸 수 있는 시간은 센서 마감까지의 4 ms뿐이다.",
      mentions: ["CPU 일", "남는 시간", "센서 작업", "센서 마감"],
    },
    {
      label: "이름",
      title: "주기·실행 시간·마감·응답에 이름",
      subtitle: "6절 · 용어",
      diagram: {
        nodes: [S("우선순위 2"), CTL("우선순위 3"), LOG("우선순위 1"), DL("상대 마감 D"), A("P와 C", "10 ms·2 ms", "accent"), B("응답 R", "3 ms", "accent")],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "센서는 **P와 C**가 10·2 ms, **응답 R**이 3 ms다",
      narration: "주기 P와 실행 시간 C, 상대 마감 D, 응답 R을 따로 부른다. 대기가 없던 센서 작업의 응답 R은 3 ms이고 우선순위는 2다. 기억할 것은 P와 C가 서로 다른 값이라는 점이다.",
      mentions: ["P와 C", "응답 R", "센서 작업"],
    },
    {
      label: "세 작업",
      title: "세 작업은 주기와 마감이 서로 다르다",
      subtitle: "7절 · 작업 표",
      diagram: {
        nodes: [S("10·2·4 ms"), CTL("5·1·5 ms"), LOG("50·3·50 ms"), DL("4 ms"), A("목표 시각", "주기 눈금", "accent")],
        edges: [go("a", "log", { dashed: true })],
        zoom: ZOOM,
        highlight: ["sen", "ctl", "log"],
      },
      takeaway: "주기·실행·마감을 작업마다 **따로** 적는다",
      narration: "제어 작업은 5·1·5 ms, 센서 작업은 10·2·4 ms, 로그 작업은 50·3·50 ms다. 주기 작업은 이전 목표 시각을 기준으로 잠든다.",
      mentions: ["제어 작업", "센서 작업", "로그 작업", "목표 시각"],
    },
    {
      label: "시간표",
      title: "로그는 5 ms에 제어에 밀린다",
      subtitle: "8절 · 시간표",
      diagram: {
        nodes: [S("1–3 ms"), CTL("0–1, 5–6"), LOG("3–5, 6–7"), DL("3 ≤ 4 ms", "store")],
        edges: [go("ctl", "log", { dashed: true })],
        zoom: ZOOM,
        highlight: ["ctl", "log"],
      },
      takeaway: "**센서 마감**은 지켰고 로그 작업은 7 ms에 끝난다",
      narration: "센서 작업은 3 ms에 끝나 센서 마감을 지킨다. 로그 작업은 3 ms부터 일하다 5 ms에 다시 온 제어 작업에 밀려 7 ms에 끝난다.",
      mentions: ["센서 작업", "센서 마감", "로그 작업", "제어 작업"],
    },
    {
      label: "46%",
      title: "평균 46%는 마감을 말해 주지 않는다",
      subtitle: "9절 · 점유율",
      diagram: {
        nodes: [S("2/10 = 20%"), CTL("1/5 = 20%"), LOG("3/50 = 6%"), DL("따로 확인"), A("평균 점유율", "46%", "accent")],
        edges: [go("log", "a")],
        zoom: ZOOM,
        highlight: ["a"],
      },
      takeaway: "**평균 점유율** 46%로 4 ms 마감을 보장할 수 없다",
      narration: "세 몫을 더하면 평균 점유율은 46%다. 이 값에는 센서 마감을 지키는지가 담겨 있지 않다.",
      mentions: ["평균 점유율", "센서 마감"],
    },
    {
      label: "뮤텍스",
      title: "뮤텍스를 기다리면 5 ms에 끝난다",
      subtitle: "10절 · 자원 대기",
      diagram: {
        nodes: [S("3–5 ms", "warn"), CTL("0–1 ms"), LOG("1–3 ms"), DL("1 ms 초과"), A("뮤텍스", "2 ms 남음", "store")],
        edges: [go("log", "a")],
        zoom: ZOOM,
        highlight: ["a", "dl"],
      },
      takeaway: "**뮤텍스**를 2 ms 기다려 센서 마감을 1 ms 넘긴다",
      narration: "(가정) 로그 작업이 뮤텍스를 쥔 채 시작한다. 센서 작업은 1 ms에 요청해도 못 얻고 3–5 ms에 일해 센서 마감을 넘긴다.",
      mentions: ["뮤텍스", "로그 작업", "센서 작업", "센서 마감"],
    },
    {
      label: "준비 목록",
      title: "커널은 높은 목록부터 본다",
      subtitle: "11절 · FreeRTOS 원문",
      diagram: {
        nodes: [S("목록 2"), CTL("목록 3"), LOG("목록 1"), DL("4 ms", "muted"), A("커널 선택", "3부터 본다", "accent")],
        zoom: ZOOM,
        highlight: ["a", "ctl"],
      },
      takeaway: "**커널 선택**은 비어 있지 않은 가장 높은 목록이다",
      narration: "커널 선택은 목록 3부터 내려온다. 0 ms에는 제어 작업을 고르고, 잠든 작업은 어느 준비 목록에도 없다.",
      mentions: ["커널 선택", "제어 작업"],
    },
    {
      label: "다음 목표",
      title: "다음 목표는 지난 목표에서 만든다",
      subtitle: "12절 · xTaskDelayUntil",
      diagram: {
        nodes: [S("지난 목표 0"), CTL("우선순위 3", "muted"), LOG("우선순위 1", "muted"), DL("4 ms", "muted"), A("다음 목표", "0+10=10", "accent"), B("현재 3 tick", "7 tick 대기")],
        edges: [go("b", "a")],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "**다음 목표**는 현재 3이 아니라 지난 목표 0에서 나온다",
      narration: "센서 작업의 다음 목표는 0+10=10이다. 현재 3 tick이면 7 tick을 기다리고, 현재가 12면 기다리지 않는다.",
      mentions: ["센서 작업", "다음 목표", "현재 3 tick"],
    },
    {
      label: "상속",
      title: "우선순위를 올려도 2 ms는 남는다",
      subtitle: "13절 · 우선순위 상속",
      diagram: {
        nodes: [S("우선순위 2"), CTL("우선순위 3"), LOG("1 → 2", "accent"), DL("5 ms 완료"), A("뮤텍스", "2 ms 남음", "store")],
        edges: [go("sen", "log"), go("log", "a")],
        zoom: ZOOM,
        highlight: ["log"],
      },
      takeaway: "상속은 순위를 올릴 뿐 **뮤텍스** 시간은 줄이지 않는다",
      narration: "센서 작업이 요청하면 로그 작업의 우선순위가 2로 올라간다. 그래도 뮤텍스를 돌려주려면 2 ms가 필요해 센서는 5 ms에 끝난다.",
      mentions: ["센서 작업", "로그 작업", "뮤텍스"],
    },
    {
      label: "한계",
      title: "응답에는 대기 시간도 들어간다",
      subtitle: "14절 · 확인할 것",
      diagram: {
        nodes: [S("응답 R"), CTL("겹침 조건", "muted"), LOG("겹침 조건", "muted"), DL("상한 필요"), A("버스 대기", "I²C·IRQ", "warn"), B("기록 비교", "준비·완료", "accent")],
        zoom: ZOOM,
        highlight: ["a", "b"],
      },
      takeaway: "보장에는 실행과 **버스 대기**의 상한이 모두 필요하다",
      narration: "실제 응답 R에는 버스 대기와 인터럽트 지연이 더해진다. 기록 비교로 가장 불리한 겹침을 시험해야 센서 마감을 말할 수 있다.",
      mentions: ["버스 대기", "기록 비교", "센서 마감"],
    },
  ],
};
