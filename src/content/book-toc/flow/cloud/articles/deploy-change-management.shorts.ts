// 장면 1 overview, 2 black-box, 3 small-case, 4 why-two, 5 names,
// 장면 6 trace, 7 source, 8 operations, 9 limits (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/deploy-change-management. 장 흐름 "커밋은 어떻게 사용자에게 갈까"의 단계 배포 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 변경 하나(C0·R0)다. 왼쪽 칸은 변경이 겪는 일, 오른쪽 칸은 그 일을 지키는 장치다.
 * 숫자(5%, 500건, 20%, 1%, 10%, 200건, 41%)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_devops-change_contract.md
 */
const ZOOM = { path: ["배포의 길", "바꾸고 배포", "단계 배포"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, 0, 0, tone);
const CAN = (role: string, tone: Tone = "base") => N("can", "일부 먼저", role, 1, 0, tone);
const WATCH = (role: string, tone: Tone = "base") => N("watch", "떼어 보기", role, 1, 1, tone);
const FAST = (role: string, tone: Tone = "muted") => N("fast", "빠른 길", role, 0, 1, tone);
const ACT = (role: string, tone: Tone = "base") => N("act", "넓힘·되돌림", role, 0, 2, tone);
const TAB = (role: string, tone: Tone = "store") => N("tab", "표 구조", role, 1, 2, tone);
const SRC = (role: string, tone: Tone = "base") => N("src", "원문 근거", role, 0, 3, tone);
const GATE = (role: string, tone: Tone = "base") => N("gate", "같은 문", role, 1, 3, tone);

const SEND: ShortEdge = { from: "req", to: "can" };
const SEE: ShortEdge = { from: "can", to: "watch" };
const DECIDE: ShortEdge = { from: "watch", to: "act" };
const SKIP: ShortEdge = { from: "req", to: "fast", dashed: true };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dcm",
  tag: "배포 글",
  question: "이 변경은 누가 맞을까?",
  scenes: [
    {
      label: "사고",
      title: "파일 하나가 전 세계로 갔다",
      subtitle: "1절 · 건너뛴 길",
      diagram: {
        nodes: [REQ("규칙 파일"), CAN("타지 않음", "muted"), FAST("전 네트워크로", "warn")],
        edges: [SKIP],
        pulses: [ask("req", "fast")],
        zoom: ZOOM,
        highlight: ["fast"],
      },
      takeaway: "**변경 하나**가 **일부 먼저** 가는 길을 타지 않았다",
      narration: "규칙 파일이라는 변경 하나는 일부 먼저 가는 길을 타지 않고, 빠른 길을 따라 전 네트워크로 퍼졌다.",
      mentions: ["변경 하나", "일부 먼저", "빠른 길", "전 네트워크로"],
    },
    {
      label: "네 걸음",
      title: "만들고, 일부에게, 떼어 보고, 정한다",
      subtitle: "2절 · 네 걸음",
      diagram: {
        nodes: [REQ("만든 것"), CAN("먼저 보낸다", "accent"), WATCH("그 몫만 본다", "accent"), FAST("건너뛰는 길"), ACT("넓히거나 물림", "accent")],
        edges: [SEND, SEE, DECIDE],
        pulses: [ask("req", "can"), { ...ask("watch", "act"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["can", "watch", "act"],
      },
      takeaway: "**일부 먼저**, **떼어 보기**, **넓힘·되돌림** 순서로 간다",
      narration: "만든 것을 일부 먼저 보내고 떼어 보기로 그 몫만 본 뒤 넓힘·되돌림을 정한다. 코드 밖의 변경은 건너뛰는 길로 새곤 한다.",
      mentions: ["일부 먼저", "떼어 보기", "넓힘·되돌림", "건너뛰는 길"],
    },
    {
      label: "희석",
      title: "20% 실패가 전체에서는 1%다",
      subtitle: "3절 · 묽어지는 오류",
      diagram: {
        nodes: [REQ("새 버전"), CAN("5%·500건"), WATCH("20% 대 0%", "accent"), FAST("건너뛰는 길"), ACT("넓히거나 물림")],
        edges: [SEND, SEE, DECIDE],
        pulses: [ask("can", "watch")],
        marks: [{ x: 222, y: 140, text: "전체는 1%", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["watch"],
      },
      takeaway: "**떼어 보기**를 해야 20%가 보인다. 전체로는 **1%**다",
      narration: "요청 5%·500건에서 100건이 실패하면 전체는 1%라 조용하다. 떼어 보기로 새 버전만 보면 20% 대 0%가 드러난다.",
      mentions: ["떼어 보기", "5%·500건", "20% 대 0%", "전체는 1%"],
    },
    {
      label: "빠른 길",
      title: "빨라야 할 이유가 옆길을 만든다",
      subtitle: "4절 · 빠른 길과 사고",
      diagram: {
        nodes: [REQ("설정·데이터"), CAN("코드는 이 길"), WATCH("그 몫만 본다"), FAST("한 번에 전부", "warn"), ACT("넓히거나 물림")],
        edges: [SEND, SEE, DECIDE, SKIP],
        pulses: [ask("req", "fast")],
        zoom: ZOOM,
        highlight: ["fast"],
      },
      takeaway: "**빠른 길**은 정당한 이유로 생겨서 더 위험하다",
      narration: "설정·데이터는 공격 대응처럼 급한 이유로 빠른 길을 타고 한 번에 전부에게 간다. 코드는 이 길인 단계 배포를 지나는 것과 다르다.",
      mentions: ["빠른 길", "설정·데이터", "한 번에 전부", "코드는 이 길"],
    },
    {
      label: "이름",
      title: "걸음마다 현장의 이름이 있다",
      subtitle: "5절 · 이름 붙이기",
      diagram: {
        nodes: [REQ("변경"), CAN("카나리", "accent"), WATCH("대조군 비교", "accent"), FAST("플래그로 끔"), ACT("롤백도 변경", "accent"), TAB("확장→축소", "store")],
        edges: [SEND, SEE, DECIDE],
        zoom: ZOOM,
        highlight: ["can", "tab"],
      },
      takeaway: "**카나리**와 **대조군 비교**, 표는 **확장→축소**로 나눈다",
      narration: "일부는 카나리, 나머지와 견주는 일은 대조군 비교다. 되돌리는 롤백도 변경이고 표 구조는 확장→축소로 순서를 나눈다.",
      mentions: ["카나리", "대조군 비교", "확장→축소", "롤백도 변경", "표 구조"],
    },
    {
      label: "추적",
      title: "새 칸을 더하고 1%부터 넓힌다",
      subtitle: "6절 · 한 릴리스",
      diagram: {
        nodes: [REQ("새 버전"), CAN("1%→10%"), WATCH("새 버전 20%", "warn"), FAST("플래그로 끔"), ACT("비율 0%", "accent"), TAB("새 칸만 더함", "accent")],
        edges: [SEND, SEE, DECIDE],
        pulses: [ask("watch", "act")],
        marks: [{ x: 222, y: 140, text: "약 200건", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["act", "tab"],
      },
      takeaway: "**비율 0%**로 되돌려도 **새 칸만 더함**이라 안전하다",
      narration: "표에는 새 칸만 더함, 그리고 사용자 비율은 1%→10%로 넓힌다. 새 버전 20%가 보이면 비율 0%로 돌리며, 그 전 실패는 약 200건이다.",
      mentions: ["새 칸만 더함", "1%→10%", "새 버전 20%", "비율 0%", "약 200건"],
    },
    {
      label: "원문",
      title: "숫자마다 근거의 무게가 다르다",
      subtitle: "7절 · 원문 확인",
      diagram: {
        nodes: [REQ("새 버전"), CAN("1%→10%"), WATCH("새 버전 20%"), FAST("플래그로 끔"), ACT("비율 0%"), TAB("새 칸만 더함"), SRC("설문과 실측", "accent")],
        edges: [SEND, SEE, DECIDE],
        zoom: ZOOM,
        highlight: ["src"],
      },
      takeaway: "**원문 근거**는 **설문과 실측**을 갈라 읽어야 한다",
      narration: "원문 근거를 열면 70% 같은 경험치와 41% 같은 설문, 직접 잰 사고 기록이 섞여 있다. 설문과 실측을 갈라 읽는다.",
      mentions: ["원문 근거", "설문과 실측"],
    },
    {
      label: "운영",
      title: "설정과 표에도 같은 문을 세운다",
      subtitle: "8절 · 매일의 규칙",
      diagram: {
        nodes: [REQ("설정·표·명령"), CAN("1%→10%"), WATCH("자동 판정"), FAST("긴급 때만", "warn"), ACT("자동 되돌림"), TAB("lock_timeout"), SRC("설문과 실측"), GATE("확인되는 승인", "accent")],
        edges: [SEND, SEE, DECIDE],
        zoom: ZOOM,
        highlight: ["gate"],
      },
      takeaway: "**같은 문**을 세우고 승인은 **확인되는 승인**으로 옮긴다",
      narration: "설정·표·명령도 같은 문을 지난다. 빠른 길은 긴급 때만 남기고, 확인되는 승인으로 조건을 기계가 점검한다.",
      mentions: ["같은 문", "설정·표·명령", "빠른 길", "긴급 때만", "확인되는 승인"],
    },
    {
      label: "한계",
      title: "되돌리기가 닿지 않는 층이 있다",
      subtitle: "9절 · 경계",
      diagram: {
        nodes: [REQ("기기·앱 변경"), CAN("단계로 낸다"), WATCH("자동 판정"), FAST("긴급 때만"), ACT("원격 불가 층", "warn"), TAB("lock_timeout"), SRC("설문과 실측"), GATE("숫자는 가정", "warn")],
        edges: [SEND, SEE, DECIDE],
        zoom: ZOOM,
        highlight: ["act", "gate"],
      },
      takeaway: "**원격 불가 층**은 터진 뒤에 비율로 못 되돌린다",
      narration: "부팅이 안 되는 기기처럼 원격 불가 층은 비율 0%가 닿지 않는다. 계산에 쓴 분당 숫자는 가정이라는 점도 경계다.",
      mentions: ["원격 불가 층", "숫자는 가정"],
    },
  ],
};
