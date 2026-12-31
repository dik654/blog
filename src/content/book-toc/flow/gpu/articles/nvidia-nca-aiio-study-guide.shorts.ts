// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: gpu/nvidia-nca-aiio-study-guide. 12장(시설에 올리고 검수한다)의 "검수" 칸에서 갈라지는 곁가지 글이다.
 * 주인공 "학습 작업"(두 노드)은 장 층과 같은 자리(C0·R0)에 있다. GPU 16개 사건은 (가정)이며 시험 값은 2026-11-02 확인 값이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CH = N("ch", "검수", "12장의 칸", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "시설·검수", "NCA-AIIO"], origin: { x: 222, y: 25 } } as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, a: ShortNode, b: ShortNode, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label, title, subtitle,
    diagram: {
      nodes: [N("req", "학습 작업", reqRole, 0, 0, "accent"), CH, a, b],
      edges: [{ from: "req", to: a.id }, { from: a.id, to: b.id }],
      pulses: [{ from: a.id, to: b.id, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [b.id],
    },
    takeaway, narration, mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-aiio",
  tag: "NCA-AIIO 준비",
  question: "자격으로 무엇을 증명할까?",
  scenes: [
    {
      label: "멈춤",
      title: "GPU 16개가 보이는데 작업은 시작하지 못한다",
      subtitle: "1절 · 검수 칸에서 갈라짐",
      diagram: {
        nodes: [N("req", "학습 작업", "두 노드 사용", 0, 0, "accent"), CH, N("me", "연결 멈춤", "GPU 16개 보임", 1, 1, "warn")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "me", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["me"],
      },
      takeaway: "**학습 작업**이 **연결 멈춤**으로 시작부터 막힌다",
      narration: "12장의 검수에서 두 노드에 걸친 학습 작업을 살펴본다. GPU 16개가 다 보여도 연결 멈춤 현상이 나타난다(가정).",
      mentions: ["검수", "학습 작업", "연결 멈춤"],
    },
    scene("네 구간", "작업 하나는 네 구간을 지난다", "2절 · 요구에서 운영까지", "준비부터 복구까지", N("a", "요구·기반", "정하고 준비", 0, 1), N("b", "배치·운영", "나눠 주고 복구", 1, 1, "accent"), "**요구·기반** 다음에 **배치·운영**이 온다", "학습 작업은 요구·기반 구간을 거쳐 배치·운영 구간으로 넘어간다. 앞 구간의 점검을 통과해도 다음 구간에서 막힐 수 있다.", ["학습 작업", "요구·기반", "배치·운영"]),
    scene("19·20·11", "공식 비중을 학습 칸으로 바꾼다", "3절 · 50칸 장부", "사건으로 공부", N("a", "공식 비중", "38·40·22%", 0, 1), N("b", "학습 장부", "19·20·11칸", 1, 1, "accent"), "**학습 장부**는 누락을 막는 배분표다", "공식 비중 38·40·22%를 50칸 학습 장부의 19·20·11칸으로 바꾼다.", ["공식 비중", "학습 장부"]),
    scene("세 문", "증상에 따라 첫 확인 문을 고른다", "4절 · 장치·배치·저장", "증상이 보임", N("a", "첫 증상", "무엇이 멈췄나", 0, 1), N("b", "첫 확인 문", "세 갈래", 1, 1, "accent"), "**첫 증상**으로 **첫 확인 문**을 고른다", "첫 증상이 장치 실패인지, GPU 흩어짐인지, 실행 뒤 지연인지에 따라 첫 확인 문이 셋으로 나뉜다.", ["첫 증상", "첫 확인 문"]),
    scene("두 증거", "합격과 수행 증거를 나눈다", "5절 · 폭과 깊이", "실무 수행 증거", N("a", "자격 합격", "설명의 폭", 0, 1), N("b", "실물 증거", "명령·원장", 1, 1, "accent"), "**자격 합격** 옆에 **실물 증거**를 붙인다", "자격 합격은 설명의 폭이고, 실무가 묻는 것은 명령 출력과 원장 같은 실물 증거까지다.", ["자격 합격", "실물 증거"]),
    scene("이름", "세 도구에 이름을 붙인다", "6절 · 청사진·지도·경계", "같은 사건", N("a", "증거 지도", "목표와 산출물", 0, 1), N("b", "역할 경계", "설명과 수행", 1, 1, "accent"), "**증거 지도**와 **역할 경계**를 긋는다", "시험 청사진에서 고른 목표를 증거 지도에 잇고, 역할 경계로 설명과 수행을 나눈다.", ["증거 지도", "역할 경계"]),
    scene("학습 고리", "목표 하나를 고리로 돌린다", "7절 · 설명·실행·복습", "GPU 16개 사건", N("a", "설명·실행", "명령 하나", 0, 1), N("b", "증거·복습", "원장에 연결", 1, 1, "accent"), "**설명·실행**이 **증거·복습**으로 남는다", "목표 하나를 설명·실행한 뒤 원본 출력을 증거·복습 칸에 남긴다.", ["설명·실행", "증거·복습"]),
    scene("첫 점검", "공식 문서를 실제 점검에 잇는다", "8절 · 네 가지 출력", "점검 대상", N("a", "Study Guide", "범위와 역할", 0, 1), N("b", "첫 점검 넷", "출력 넷", 1, 1, "accent"), "**첫 점검 넷**은 서로 다른 출력이다", "Study Guide의 범위를 GPU 노출, model 준비, 할당, health라는 첫 점검 넷으로 잇는다.", ["Study Guide", "첫 점검 넷"]),
    scene("다음", "Professional은 손으로 풀어야 한다", "9절 · 시험 범위", "실습으로 확장", N("a", "NCA-AIIO", "50문항 60분", 0, 1), N("b", "NCP 두 시험", "설치·lab", 1, 1, "accent"), "**NCP 두 시험**은 실제 도구 숙련을 본다", "NCA-AIIO가 객관식 50문항인 데 비해 NCP 두 시험은 설치·검증과 hands-on lab을 요구한다.", ["NCA-AIIO", "NCP 두 시험"]),
    scene("한계", "자격은 설계와 인수를 대신하지 않는다", "10절 · 말할 수 있는 범위", "범위를 적음", N("a", "설계·인수", "시험 밖", 0, 1, "warn"), N("b", "두 줄 분리", "검증·역설계", 1, 1, "accent"), "**설계·인수**는 시험 밖이라 **두 줄 분리**한다", "설계·인수 역량은 자격이 말해 주지 않으므로 검증한 것과 역설계한 것을 두 줄 분리로 적는다.", ["설계·인수", "두 줄 분리"]),
  ],
};
