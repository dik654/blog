import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 26장 ‘이미지·영상 모델 고쳐 쓰기’ 흐름. 6부(필요할 때 읽는 주제)는 순서 없는 부라 장을 계열 칸으로 묶고, 26장은 계열 `생성` 칸 C0·R1 안에 있다.
 * zoom.origin이 그 칸 가운데(66, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 이미지·영상 모델 고쳐 쓰기"이다.
 * 장면 i ↔ 본문 절(main): 26.1 image-video-lora-architecture, 26.2 multi-component-finetuning-vram, 26.3 in-context-lora (맨 앞 장면은 도입, target null).
 * 책 목차의 더 읽기·사례 여덟 편(image-lora-dataset-and-captions, generative-measurement-controls 외 여섯)은 본문 절이 아니라 장 그림 칸에 두지 않는다.
 * 숫자는 모두 해당 글에 있는 값이다: 26.1은 diffusers 예제의 projection 네 종류(to_q, to_k, to_v, to_out.0),
 * 26.2는 설명용 예시 구성의 가중치(denoiser 5.2 GB, text encoder 9.4 GB, autoencoder 0.17 GB, 어댑터 0.02 GB; 특정 제품의 값이 아니다),
 * 26.3은 reference에는 noise를 섞지 않고 target에만 섞는다는 규칙(수치 없음).
 * 주인공 ‘덧붙임 가중치’는 앞 장들의 분홍 원 점(궁금한 것 하나)을 이어받아 이 장에서 원래 모델에 붙이는 작은 어댑터가 된 것이다.
 * 무대 틀: 덧붙임 가중치 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1)에 처음부터 놓고, 켜진 칸만 accent로 남기며 이어진 선만 늘어난다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "이미지·영상 모델 고쳐 쓰기"], origin: { x: 66, y: 99 } } as const;
const LORA = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "lora", label: "덧붙임 가중치", role, x: C[0], y: R[0], tone });
const SCOPE = (tone: ShortNode["tone"] = "muted", role = "module 고르기"): ShortNode => ({ id: "scope", label: "붙일 자리", role, x: C[1], y: R[0], tone });
const VRAM = (tone: ShortNode["tone"] = "muted", role = "부품 합 세기"): ShortNode => ({ id: "vram", label: "VRAM 예산", role, x: C[1], y: R[1], tone });
const ICL = (tone: ShortNode["tone"] = "muted", role = "한 줄로 잇기"): ShortNode => ({ id: "icl", label: "IC-LoRA", role, x: C[0], y: R[1], tone });

export const IMAGE_MODEL_ADAPTATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-img-adapt",
  tag: "26장 고쳐 쓰기",
  question: "작은 가중치를 어디에 붙일까?",
  scenes: ([
    {
      label: "덧붙임 가중치",
      title: "원래 모델은 두고 작은 가중치만 덧붙인다",
      subtitle: "장의 흐름: 자리, 메모리, 조건",
      diagram: { nodes: [LORA("원래 모델 위"), SCOPE(), VRAM(), ICL()], zoom: ZOOM, highlight: ["lora"] },
      takeaway: "**덧붙임 가중치**의 자리와 크기를 정한다",
      narration: "이미지·영상 생성 모델을 처음부터 다시 학습하지 않고, 원래 가중치는 얼린 채 작은 가중치만 덧붙여 맞춘다. 이 장은 덧붙임이 닿는 붙일 자리, 학습할 때 장치에 올려야 하는 부품의 VRAM 예산, 참고 그림을 조건으로 넣는 IC-LoRA 방식을 차례로 본다.",
      mentions: ["덧붙임 가중치", "붙일 자리", "VRAM 예산", "IC-LoRA"],
    },
    {
      label: "붙일 자리",
      title: "같은 이름의 projection도 어느 경로인지 확인한다",
      subtitle: "26.1절 · 덧붙임이 닿는 module 범위",
      diagram: {
        nodes: [LORA("네 projection", "base"), SCOPE("accent", "세 경로 구분"), VRAM(), ICL()],
        edges: [{ from: "lora", to: "scope" }],
        pulses: [{ from: "lora", to: "scope", kind: "request" }],
        zoom: ZOOM,
        highlight: ["scope"],
      },
      takeaway: "**붙일 자리**는 실제 module 목록으로 정한다",
      narration: "diffusers 예제는 denoiser의 to_q, to_k, to_v, to_out.0 네 projection에 덧붙인다. 이 목록은 그 예제의 출발점일 뿐이고, 영상 모델에서는 같은 이름이 한 프레임 안의 공간 경로, 프레임 사이의 시간 경로, 소리와 영상을 잇는 교차 경로에 모두 걸릴 수 있다. 그래서 덧붙임 가중치를 학습하기 전에 module 이름과 학습되는 파라미터 수를 출력해 범위를 확정한다.",
      mentions: ["덧붙임 가중치", "붙일 자리"],
    },
    {
      label: "VRAM 예산",
      title: "어댑터 0.02 GB 곁에 얼린 5.2·9.4 GB가 올라간다",
      subtitle: "26.2절 · 얼린 부품도 계산에 참여한다",
      diagram: {
        nodes: [LORA("어댑터 0.02 GB", "base"), SCOPE(), VRAM("accent", "5.2·9.4 GB"), ICL()],
        edges: [
          { from: "lora", to: "scope" },
          { from: "scope", to: "vram" },
        ],
        pulses: [{ from: "scope", to: "vram", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["vram"],
      },
      takeaway: "**VRAM 예산**은 부품별 가중치부터 센다",
      narration: "예시 구성에서 denoiser는 5.2 GB, text encoder는 9.4 GB, autoencoder는 0.17 GB이고 어댑터는 0.02 GB다. 얼렸다는 말은 gradient를 만들지 않는다는 뜻이지 장치에서 내려도 된다는 뜻이 아니라서, 어댑터 크기로 전체를 어림하면 크게 틀린다. 미리 계산해 저장하면 text encoder와 autoencoder를 장치에서 내려 이 합을 줄일 수 있다.",
      mentions: ["VRAM 예산", "5.2", "9.4", "0.02"],
    },
    {
      label: "IC-LoRA",
      title: "참고 그림은 깨끗이, 만들 그림은 노이즈를 섞어 잇는다",
      subtitle: "26.3절 · self-attention 재사용",
      diagram: {
        nodes: [LORA("깨끗한 참고", "base"), SCOPE(), VRAM(), ICL("accent", "참고+목표")],
        edges: [
          { from: "lora", to: "scope" },
          { from: "scope", to: "vram" },
          { from: "vram", to: "icl" },
        ],
        pulses: [{ from: "vram", to: "icl", kind: "request" }],
        zoom: ZOOM,
        highlight: ["icl"],
      },
      takeaway: "**IC-LoRA**는 조건을 같은 sequence에 넣는다",
      narration: "IC-LoRA는 조건이 되는 reference와 생성할 target을 하나의 attention sequence로 이어 붙이고, 원래 모델의 self-attention이 둘의 대응을 찾게 한다. 학습 목적함수는 flow matching 그대로이며 target에만 노이즈를 섞고 reference는 노이즈 없이 둔다. 새로 학습하는 것은 덧붙임 가중치뿐이고, 어디에 붙일지는 26.1절의 module 범위를 전제로 한다.",
      mentions: ["IC-LoRA"],
    },
  ] satisfies ShortScene[]).map(withBranches("image-model-adaptation")),
};
