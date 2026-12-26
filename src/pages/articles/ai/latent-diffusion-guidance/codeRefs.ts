import type { CodeRef } from "@/components/code/types";
import attentionNagPy from "./codebase/nag/nag/attention_nag.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "nag-guidance-branch": {
    path: "nag/nag/attention_nag.py",
    code: attentionNagPy,
    lang: "python",
    highlight: [13, 78],
    desc: "문제: CFG의 εu+w(εc−εu) 외삽을 어텐션 출력 수준으로 옮기면 어떤 꼴이 되는지, CFG가 few-step·distilled 모델에서 무너지는(collapse) 문제를 어떻게 막는지 확인해야 한다.\n\n해결: NAGAttnProcessor2_0이 긍정·부정 어텐션 출력에 CFG와 같은 꼴의 외삽을 적용한 뒤, L1 노름 기반 clamp(τ)와 원래 값과의 섞기(blend, α)로 그 결과를 다시 눌러 준다.",
    annotations: [
      { lines: [31, 34], color: "amber", note: "origin_batch_size 계산은 2× 안내(순수 CFG 확장)에서는 원래 배치 크기와 같다. 3×/4× 확장은 파이프라인이 hidden_states를 이미 부분 확장해 둔 경우를 위한 것으로 보이며, 이 글은 2× 경우만 다룬다." },
      { lines: [50, 54], color: "emerald", note: "CFG의 εu+w(εc−εu)와 대수적으로 같은 외삽이다. 긍정·부정 어텐션 출력에 적용한다." },
      { lines: [56, 63], color: "rose", note: "글 본문의 CFG에는 없는 NAG 고유 장치다. L1 노름 기반 clamp로 외삽이 원래 노름의 τ배를 넘지 못하게 제한한다." },
      { lines: [65, 68], color: "violet", note: "글 본문의 CFG에는 없는 NAG 고유 장치다. clamp된 안내 결과와 원래 긍정 출력을 α로 섞는다." },
    ],
  },
};
