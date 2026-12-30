import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview — 고전 파이프라인의 네 공정이 한 번의 순전파로 바뀌는 그림.
 * 숫자(논문 보고, 2026-12-24 VGGT 논문에서 확인): 카메라 자세 정확도 AUC@30, RealEstate10K 기준 순전파만 85.3, 고전 조정을 더하면 93.5. 시간 0.2초 대 1.8초.
 */
const M = (tone: ShortNode["tone"], role = "사진 사이 같은 점"): ShortNode => ({ id: "m", label: "특징 매칭", role, x: C[0], y: R[0], tone });
const P = (tone: ShortNode["tone"]): ShortNode => ({ id: "p", label: "포즈 추정", role: "카메라 자리", x: C[0], y: R[1], tone });
const T = (tone: ShortNode["tone"]): ShortNode => ({ id: "t", label: "삼각측량", role: "3D 점", x: C[0], y: R[2], tone });
const B = (tone: ShortNode["tone"], role = "오차 줄이기"): ShortNode => ({ id: "b", label: "번들 조정", role, x: C[0], y: R[3], tone });
const NET: ShortNode = { id: "net", label: "트랜스포머", role: "사진 N장을 한 번에", x: C[1], y: R[0], tone: "accent" };
const OUT1: ShortNode = { id: "out1", label: "카메라 · 깊이", role: "사진마다", x: C[1], y: R[1], tone: "store" };
const OUT2: ShortNode = { id: "out2", label: "점 지도", role: "픽셀마다 3D", x: C[1], y: R[2], tone: "store" };
const REFINE: ShortNode = { id: "refine", label: "조정 한 번", role: "1.8초", x: C[1], y: R[3], tone: "accent" };
const CHAIN = [{ from: "m", to: "p", label: "점 짝" }, { from: "p", to: "t", label: "자세" }, { from: "t", to: "b", label: "3D 점" }] as const;

export const FEEDFORWARD_PIPELINE_SHORT: ShortExplainerSpec = {
  id: "feedforward-pipeline",
  tag: "피드포워드 3D 복원",
  question: "네 공정이 이어진 파이프라인을 상자 하나로 바꿀 수 있을까?",
  scenes: [
    {
      label: "고전",
      title: "고전 파이프라인은 네 공정이 줄줄이 이어진다",
      subtitle: "앞 결과가 뒤의 입력이다",
      diagram: { nodes: [M("base"), P("base"), T("base"), B("base")], edges: [...CHAIN], pulses: [{ from: "m", to: "p", kind: "payload" }], highlight: ["m"] },
      takeaway: "매칭, 포즈, 삼각측량, 조정이 **줄줄이** 이어진다",
      narration: "특징 매칭이 사진 사이 같은 점을 찾고, 포즈 추정이 카메라 자리를 풀고, 삼각측량이 3D 점을 만들고, 번들 조정이 오차를 줄인다. 앞 공정의 결과가 그대로 뒤 공정의 입력이 된다.",
      mentions: ["특징 매칭", "포즈 추정", "삼각측량", "번들 조정"],
    },
    {
      label: "취약",
      title: "앞이 틀리면 뒤로 번진다",
      subtitle: "사진이 거의 겹치지 않으면 매칭이 어렵다",
      diagram: { nodes: [M("warn", "겹침 적으면 실패"), P("warn"), T("warn"), B("base")], edges: [...CHAIN], highlight: ["m", "p", "t"] },
      takeaway: "**특징 매칭**이 실패하면 뒤의 공정이 모두 틀린다",
      narration: "사진 두세 장이 거의 겹치지 않으면 특징 매칭에서 엉뚱한 두 점을 짝지을 수 있다. 이 짝을 그대로 쓰면 카메라 포즈와 삼각측량으로 구한 점의 위치에도 오차가 생긴다.",
      mentions: ["특징 매칭"],
    },
    {
      label: "한 상자",
      title: "트랜스포머가 사진 N장을 한 번에 받는다",
      subtitle: "포즈도 내부 값도 필요 없다",
      diagram: { nodes: [M("muted"), P("muted"), T("muted"), B("muted"), NET], edges: [], highlight: ["net"] },
      takeaway: "**트랜스포머** 하나가 사진을 통째로 받는다",
      narration: "미리 학습한 트랜스포머가 사진 N장을 한 번에 받는다. 카메라 포즈나 내부 값은 따로 주지 않는다.",
      mentions: ["트랜스포머"],
    },
    {
      label: "출력",
      title: "카메라, 깊이, 점 지도가 한 번에 나온다",
      subtitle: "한 번의 순전파, 약 0.2초",
      diagram: { nodes: [M("muted"), P("muted"), T("muted"), B("muted"), NET, OUT1, OUT2], edges: [{ from: "net", to: "out1", label: "한 번" }, { from: "out1", to: "out2", dir: "none" }], pulses: [{ from: "net", to: "out1", kind: "payload" }], highlight: ["out1", "out2"] },
      takeaway: "**점 지도**와 카메라가 한 번의 순전파로 나온다",
      narration: "사진마다 카메라와 깊이가 나오고, 픽셀마다 3D 좌표를 적은 점 지도도 함께 나온다. 논문 보고로는 사진 여러 장에 약 0.2초가 걸린다.",
      mentions: ["점 지도"],
    },
    {
      label: "조정",
      title: "그 결과를 초깃값으로 조정을 한 번 얹는다",
      subtitle: "고전 최적화와 합쳐진다",
      diagram: { nodes: [M("muted"), P("muted"), T("muted"), B("muted"), NET, OUT1, OUT2, REFINE], edges: [{ from: "net", to: "out1" }, { from: "out1", to: "out2", dir: "none" }, { from: "out2", to: "refine", label: "초깃값" }], pulses: [{ from: "out2", to: "refine", kind: "payload" }], highlight: ["refine"] },
      takeaway: "순전파 결과를 **초깃값**으로 조정을 얹으면 더 정확해진다",
      narration: "순전파가 낸 카메라와 점을 초깃값으로 번들 조정을 한 번 돌리면 시간은 약 1.8초로 늘지만 자세 정확도는 더 오른다.",
      mentions: ["초깃값"],
    },
    {
      label: "수치",
      title: "카메라 자세 정확도가 85에서 93으로 오른다",
      subtitle: "RealEstate10K, AUC@30, 저자 보고",
      diagram: { nodes: [M("muted"), P("muted"), T("muted"), B("muted"), NET, OUT1, OUT2, { ...REFINE, role: "85.3 → 93.5" }], edges: [{ from: "net", to: "out1" }, { from: "out1", to: "out2", dir: "none" }, { from: "out2", to: "refine" }], highlight: ["refine"] },
      takeaway: "**조정 한 번**으로 자세 정확도가 85.3에서 93.5가 된다",
      narration: "순전파만 쓸 때 85.3이던 자세 정확도는 조정을 한 번 얹으면 93.5가 된다. 학습 모델은 고전 기하를 없앤 것이 아니라 좋은 초깃값을 빨리 주는 부품이 되었다.",
      mentions: ["조정 한 번"],
    },
  ],
};
