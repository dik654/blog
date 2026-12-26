// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-two, 장면 5 names, 장면 6 trace, 장면 7 source, 장면 8 operations, 장면 9 limits
import type { ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-incident-response(2권 17장). 장 층(chapter:datacenter-operations)의 "장애 대응" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 "배터리 작업"(2025년 국정자원 랙 8개)은 C0·R0에 있고 역할 문구만 바뀐다. 사람의 손·연락은 분홍 원(request), 기록·값은 하늘색 네모(payload)다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영", "장애 대응"], origin: { x: 222, y: 173 } } as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  subjectRole: string,
  boxes: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  kind: ShortPulseKind = "request",
) {
  const nodes: ShortNode[] = [{ id: "job", label: "배터리 작업", role: subjectRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([name, role, tone], i) => nodes.push({ ...SLOTS[i], label: name, role, tone: tone ?? "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "job" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dc-incident",
  tag: "17장 장애 대응",
  question: "순서는 왜 안 지켜졌나?",
  scenes: [
    scene("화재 밤", "순서는 종이에 있었고 지켜지지 않았다", "1절 · 2025년 대전", "랙 8개 이전",
      [["정해진 순서", "전원 모두 끊기"], ["실제 작업", "본체·1번만", "warn"]],
      "**정해진 순서**와 **실제 작업**이 달랐다",
      "배터리 작업에는 정해진 순서가 있었지만 실제 작업은 장치 본체와 1번 랙만 끊었다.",
      ["배터리 작업", "정해진 순서", "실제 작업"]),
    scene("네 장면", "사람은 네 장면을 오간다", "2절 · 평소에서 복구까지", "계획 작업",
      [["평소", "상주와 순회"], ["계획 작업", "대본대로"], ["비상", "갈림길"], ["복구", "다시 켜기"]],
      "**계획 작업**에서 **비상**으로 넘어가는 자리가 위험하다",
      "배터리 작업은 평소 다음의 계획 작업이었다. 도중에 비상으로 바뀌고 복구로 이어진다.",
      ["배터리 작업", "평소", "계획 작업", "비상", "복구"]),
    scene("18칸", "열여덟 칸 중 두 칸만 채워졌다", "3절 · 확인 칸(해석)", "칸으로 나눔",
      [["확인 칸", "18개", "store"], ["채운 칸", "2개", "warn"], ["살아 있던 랙", "7개", "warn"]],
      "**채운 칸**은 2개, **살아 있던 랙**은 7개였다",
      "배터리 작업을 한 동작씩 나눈 확인 칸은 18개다. 채운 칸은 2개이고 살아 있던 랙은 7개였다. 칸 나누기는 이 글의 해석이다.",
      ["배터리 작업", "확인 칸", "채운 칸", "살아 있던 랙"], "payload"),
    scene("둘로", "확인과 신고를 나누고 도구를 두 곳에", "4절 · 2022년 판교", "판교에서 배움",
      [["두 사람", "확인과 신고"], ["첫 신고", "14분 뒤", "warn"], ["도구 두 곳", "깨우는 손"]],
      "한 사람이 차례로 하면 **첫 신고**가 늦고, **도구 두 곳**이 깨울 손을 남긴다",
      "배터리 작업의 두 번째 서명처럼 두 사람으로 나눈다. 판교 첫 신고는 14분 뒤였고, 깨우는 도구는 도구 두 곳에 둔다.",
      ["배터리 작업", "두 사람", "첫 신고", "도구 두 곳"]),
    scene("이름", "작업 대본과 비상 순서에 이름이 있다", "5절 · 업계 이름", "대본을 가짐",
      [["MOP", "작업 대본"], ["EOP", "비상 순서"], ["DR", "넘겨 돌리기"]],
      "**MOP**, **EOP**, **DR**이 이 뒤의 말이다",
      "배터리 작업의 18칸이 MOP이고, 불이 나면 EOP, 서비스를 다른 곳에서 돌리면 DR이다.",
      ["배터리 작업", "MOP", "EOP", "DR"]),
    scene("불 뒤", "물은 약 3시간 뒤, DR은 7개만 넘어갔다", "6절 · 709개의 복구", "5번 랙 발화",
      [["첫 물", "2시간 57분", "warn"], ["DR 보유", "54/709"], ["실제 절체", "7개", "warn"], ["전체 복구", "95일", "store"]],
      "갖춘 54개 중 **실제 절체**는 7개였다",
      "배터리 작업에서 난 불 뒤 첫 물까지 2시간 57분이 걸렸다. DR 보유는 709개 중 54개, 실제 절체는 7개, 전체 복구는 95일이다.",
      ["배터리 작업", "첫 물", "DR 보유", "실제 절체", "전체 복구"], "payload"),
    scene("원문", "통계, 감사, 고시가 말하는 것은 다르다", "7절 · 출처의 경계", "근거를 확인",
      [["업계 통계", "사람 요인"], ["감사·수사", "빈칸"], ["보호지침", "최소선"]],
      "**보호지침**은 최소선이고 칸은 조직이 채운다",
      "배터리 작업의 판단은 업계 통계, 감사·수사, 보호지침에 기댄다.",
      ["배터리 작업", "업계 통계", "감사·수사", "보호지침"], "payload"),
    scene("장치", "교대, 기록, 훈련이 칸을 채운다", "8절 · 매일의 운영", "다음엔 막으려",
      [["교대표", "밤의 자격자"], ["단계 기록", "0V를 재고"], ["훈련", "분기마다"]],
      "**단계 기록**은 예상과 다르면 작업을 멈춘다",
      "배터리 작업 같은 일은 교대표, 단계 기록, 훈련으로 칸을 채운다.",
      ["배터리 작업", "교대표", "단계 기록", "훈련"]),
    scene("경계", "원인을 끝내 모르는 불도 있다", "9절 · 2021년 OVH", "남은 질문",
      [["원인 미확정", "SBG2 화재", "warn"], ["차단 절차", "소방과 함께"], ["밟아 본 순서", "지난 분기", "store"]],
      "문서보다 **밟아 본 순서**를 묻는다",
      "배터리 작업과 달리 원인 미확정인 불도 있다. 차단 절차를 소방과 만들고, 밟아 본 순서인지 확인한다.",
      ["배터리 작업", "원인 미확정", "차단 절차", "밟아 본 순서"]),
  ],
};
