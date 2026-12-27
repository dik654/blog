/** 본문 대응: #prompt-roles — 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SYS = N("sys", "system", "고정 규칙", C[0], R[0]);
const USR = N("usr", "user", "이번 입력", C[1], R[0]);
const REQ = N("req", "request", "함께 전송", C[1], R[1]);

export const FS_ROLES_SHORT: ShortExplainerSpec = {
  id: "fs-roles",
  tag: "메시지 역할",
  question: "어디에 무엇을 넣나?",
  scenes: [
    {
      label: "system",
      title: "고정 규칙은 요청마다 다시 실린다",
      subtitle: "화면에는 보이지 않는다",
      diagram: {
        nodes: [{ ...SYS, tone: "accent" }, { ...REQ, tone: "accent" }],
        edges: [{ from: "sys", to: "req" }],
        pulses: [{ from: "sys", to: "req", kind: "payload" }],
        highlight: ["sys", "req"],
      },
      takeaway: "**system**은 대화 내내 유지되는 고정 규칙이다",
      narration: "system 메시지는 화면에 보이지 않지만 request마다 다시 전송되는 고정 규칙을 담는다.",
      mentions: ["system", "request", "고정 규칙"],
    },
    {
      label: "user",
      title: "이번 turn의 입력은 user에 담는다",
      subtitle: "request마다 바뀐다",
      diagram: {
        nodes: [SYS, { ...USR, tone: "accent" }, REQ],
        edges: [{ from: "sys", to: "req" }, { from: "usr", to: "req" }],
        pulses: [{ from: "usr", to: "req", kind: "payload" }],
        highlight: ["usr"],
      },
      takeaway: "**user**는 그때그때 바뀌는 입력이다",
      narration: "user 메시지는 그 turn에서 처리할 질문이나 데이터를 담아 system과 함께 request가 된다.",
      mentions: ["user", "system", "request"],
    },
    {
      label: "예시",
      title: "예시 대화쌍은 user turn 곁에 끼운다",
      subtitle: "보통 앞뒤에 둔다",
      diagram: {
        nodes: [SYS, USR, REQ, N("demo", "예시 쌍", "입력 → 출력", C[1], R[2], "accent")],
        edges: [{ from: "sys", to: "req" }, { from: "usr", to: "req" }, { from: "demo", to: "req" }],
        pulses: [{ from: "demo", to: "req", kind: "payload" }],
        highlight: ["demo"],
      },
      takeaway: "**예시 쌍**은 request에 함께 실려 간다",
      narration: "few-shot의 예시 쌍은 보통 user turn 앞뒤에 대화쌍으로 끼워 넣는다.",
      mentions: ["예시 쌍", "user"],
    },
  ],
};
