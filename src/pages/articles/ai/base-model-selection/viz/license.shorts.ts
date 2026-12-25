import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: license-read(3절)와 derivative(4절). 세 행동(내 서비스 안, 남에게 제공, 출력으로 다른 모델 학습)을 라이선스 원문이 각각 어떻게 다루는지 읽는 그림이다.
 * 라이선스 사례는 2026-12-25에 원문을 열어 확인한 것이고 조항 이름은 본문과 같다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const LICENSE = N("lic", "라이선스", "LICENSE 원문", C[0], R[0], "store");
const INSIDE = (tone: ShortNode["tone"] = "accent"): ShortNode => N("inside", "내 서비스", "안에서 쓰기", C[1], R[0], tone);
const GIVE = N("give", "남에게", "모델·API 제공", C[0], R[1], "warn");
const TRAIN = N("train", "출력 학습", "다른 모델에", C[1], R[1], "warn");
const DERIV = N("deriv", "파생 모델", "어댑터도 포함?", C[0], R[2], "accent");
const NAME = N("name", "이름·표시", "접두·문구", C[1], R[2], "accent");

export const MODEL_LICENSE_SHORT: ShortExplainerSpec = {
  id: "model-license-actions",
  tag: "2장 · 이용 조건 읽기",
  question: "공개 모델의 라이선스 원문에서 무엇을 찾아 읽어야 할까?",
  scenes: [
    {
      label: "내 서비스",
      title: "내 서비스 안에서 쓰는 것부터 확인합니다",
      subtitle: "대개 가장 넓게 허용되는 행동입니다",
      diagram: {
        nodes: [LICENSE, INSIDE()],
        edges: [{ from: "lic", to: "inside" }],
        pulses: [{ from: "lic", to: "inside", kind: "request" }],
        marks: [{ x: 144, y: 96, text: "상업 목적 사용을 허용하나?", anchor: "middle", tone: "accent" }],
        highlight: ["inside"],
      },
      takeaway: "상업 목적 사용이 **허용되는지**가 첫 질문입니다",
      narration: "라이선스 원문에서 내 서비스에 모델을 넣어 쓰는 것이 상업 목적이어도 되는지부터 찾습니다. 비상업 전용 라이선스는 여기서 걸립니다.",
      mentions: ["라이선스", "내 서비스"],
    },
    {
      label: "제공",
      title: "모델을 남에게 제공하면 조건이 달라집니다",
      subtitle: "API로 팔거나 제품에 넣어 납품하는 경우입니다",
      diagram: {
        nodes: [LICENSE, INSIDE(), GIVE],
        edges: [{ from: "lic", to: "inside" }, { from: "lic", to: "give", label: "별도?" }],
        pulses: [{ from: "lic", to: "give", kind: "request" }],
        highlight: ["give"],
      },
      takeaway: "제3자 제공은 **별도 계약**을 요구하기도 합니다",
      narration: "내 서비스 안에서 쓰는 것은 허용하면서 남에게 API로 열거나 납품할 때는 별도 상업 라이선스를 요구하는 라이선스가 있습니다. 내 사업이 어느 쪽인지 적어 둡니다.",
      mentions: ["남에게"],
    },
    {
      label: "출력",
      title: "모델의 출력으로 다른 모델을 학습하는 일도 봅니다",
      subtitle: "증류와 합성 자료가 여기에 걸립니다",
      diagram: {
        nodes: [LICENSE, INSIDE(), GIVE, TRAIN],
        edges: [{ from: "lic", to: "inside" }, { from: "lic", to: "give" }, { from: "give", to: "train", label: "출력", dir: "none" }],
        highlight: ["train"],
      },
      takeaway: "출력으로 **경쟁 모델**을 만드는 것을 막는 곳이 있습니다",
      narration: "모델이나 출력으로 경쟁하는 모델을 개발하거나 개선하는 일을 금지하는 라이선스가 있어서, 큰 모델의 답을 출력 학습에 쓸 계획이면 이 조항을 찾아 읽어야 합니다.",
      mentions: ["출력 학습"],
    },
    {
      label: "파생",
      title: "내 어댑터가 파생 모델에 드는지 정의를 읽습니다",
      subtitle: "미세조정판과 어댑터를 파생에 넣는 곳이 있습니다",
      diagram: {
        nodes: [LICENSE, INSIDE(), GIVE, TRAIN, DERIV],
        edges: [{ from: "give", to: "deriv", label: "따라옴" }],
        pulses: [{ from: "give", to: "deriv", kind: "request" }],
        highlight: ["deriv"],
      },
      takeaway: "파생 모델의 **정의**가 내 LoRA에 닿는지 확인합니다",
      narration: "파생 모델을 어떻게 정의하느냐에 따라 내가 학습한 어댑터에도 같은 조건이 붙습니다. 정의에 미세조정판이 들어 있으면 위의 세 조건이 내 결과물까지 따라옵니다.",
      mentions: ["파생 모델"],
    },
    {
      label: "표시",
      title: "이름과 표시 의무는 배포할 때 걸립니다",
      subtitle: "파생 모델 이름 접두와 서비스 표시 문구입니다",
      diagram: {
        nodes: [LICENSE, INSIDE(), GIVE, TRAIN, DERIV, NAME],
        edges: [{ from: "deriv", to: "name" }],
        pulses: [{ from: "deriv", to: "name", kind: "payload" }],
        highlight: ["name"],
      },
      takeaway: "배포하는 순간 **이름 접두**와 표시 문구가 붙습니다",
      narration: "파생 모델을 배포하거나 서비스에 쓰면 이름·표시 조건, 곧 모델 이름 앞의 접두와 표시 문구를 붙이라는 조건이 걸립니다. 내부에서만 쓸 때는 안 걸리기도 하니 원문으로 가려 읽습니다.",
      mentions: ["이름·표시", "파생 모델"],
    },
  ],
};
