import type { ShortExplainerSpec, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: six-forms(같은 방을 저장하는 여섯 종류). 표의 내용은 3D 복원 장의 공통 정리이며 수치는 없다(해상도 2배 → 칸 8배는 2³).
 */
function form(label: string, name: string, role: string, store: string, doing: string, cannot: string, takeaway: string, narration: string): ShortScene {
  return {
    label,
    title: `${name}는 이런 모양으로 저장한다`,
    subtitle: "같은 방을 저장한다면",
    diagram: {
      nodes: [
        { id: "form", label: name, role, x: C[0], y: R[0], w: 284, tone: "accent" },
        { id: "store", label: "적어 두는 것", role: store, x: C[0], y: R[1], w: 284, tone: "store" },
        { id: "do", label: "잘하는 일", role: doing, x: C[0], y: R[2], w: 284, tone: "base" },
        { id: "no", label: "못하는 일", role: cannot, x: C[0], y: R[3], w: 284, tone: "warn" },
      ],
      edges: [{ from: "form", to: "store" }, { from: "store", to: "do" }, { from: "do", to: "no", dashed: true }],
      highlight: ["form"],
    },
    takeaway,
    narration,
    mentions: [name, "적어 두는 것", "잘하는 일", "못하는 일"],
  };
}

export const SCENE_FORMS_SHORT: ShortExplainerSpec = {
  id: "reconstruction-forms",
  tag: "3D 복원 · 표현",
  question: "같은 방을 저장하는 방식은 왜 여섯 종류나 되나?",
  scenes: [
    form("점 구름", "점 구름", "기하를 저장", "점의 위치와 색 목록", "측량과 정합", "점 사이가 비어 구멍", "점 사이가 **비어** 가까이 가면 구멍이 난다", "점 구름이 적어 두는 것은 점의 위치와 색 목록이다. 잘하는 일은 측량과 정합이고, 못하는 일은 점 사이가 비어 가까이 가면 구멍이 나는 것이다."),
    form("메시", "메시", "기하를 저장", "꼭짓점·삼각형·텍스처", "게임 엔진·충돌·편집", "머리카락·유리·연기", "면이 **아닌 것**은 담지 못한다", "메시가 적어 두는 것은 꼭짓점과 삼각형과 텍스처 그림이다. 잘하는 일은 게임 엔진과 충돌 계산과 편집이고, 못하는 일은 머리카락과 유리처럼 면이 아닌 것을 담는 것이다."),
    form("복셀", "복셀", "기하를 저장", "칸마다 값 하나", "차 있나 비었나 판정", "해상도 2배면 칸 8배", "해상도를 올리면 칸이 **세제곱**으로 는다", "복셀이 적어 두는 것은 정육면체 칸마다의 값이다. 잘하는 일은 차 있는지 비었는지 판정하는 것이고, 못하는 일은 해상도를 2배로 올릴 때 칸이 8배가 되는 것을 감당하는 것이다."),
    form("거리 함수", "거리 함수", "기하를 저장", "표면까지의 거리", "매끄러운 표면·메시 뽑기", "반투명·얇은 구조", "표면이 **하나**여야 한다", "거리 함수가 적어 두는 것은 한 점에서 가장 가까운 표면까지의 거리다. 잘하는 일은 매끄러운 표면과 메시 뽑기이고, 못하는 일은 반투명하거나 얇은 구조를 담는 것이다."),
    form("방사장", "방사장", "보이는 색을 저장", "점·방향에서 밀도와 색", "사진 같은 새 시점", "표면 없음·느림", "모양은 **부산물**이다", "방사장이 적어 두는 것은 점과 방향을 넣으면 밀도와 색을 내는 함수다. 잘하는 일은 사진 같은 새 시점이고, 못하는 일은 명시적인 표면을 내놓는 것이며 렌더도 느리다."),
    form("가우시안", "가우시안", "보이는 색을 저장", "반투명 타원체 수백만 개", "실시간 새 시점", "표면 흐림·파일 큼", "그리기는 빠르고 파일은 **크다**", "가우시안이 적어 두는 것은 반투명 타원체 수백만 개다. 잘하는 일은 실시간 새 시점이고, 못하는 일이라면 표면이 흐리고 파일이 크며 조명을 바꿀 수 없다는 점이다."),
  ],
};
