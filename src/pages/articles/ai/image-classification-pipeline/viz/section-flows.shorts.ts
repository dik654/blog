import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/image-classification-pipeline의 절 머리 흐름 그림. 절 안의 기존 그림이 없는 identity·release 절에만 둔다.
 * 구체물은 글의 상품 product-17(원본과 crop 파일)과 product-42다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* identity 절 */
export const IC_IDENTITY: ShortExplainerSpec = {
  id: "ic-identity",
  tag: "2절 겹침 검사",
  question: "같은 상품이 양쪽에?",
  scenes: [
    {
      label: "열쇠",
      title: "파일마다 실제 상품 번호를 붙인다",
      subtitle: "product ID",
      diagram: { nodes: [N("req", "요청 하나", "파일 네 장", C[0], R[0], "accent"), N("key", "상품 번호", "product-17", C[1], R[1])], edges: [{ from: "req", to: "key" }], pulses: [{ from: "req", to: "key", kind: "payload" }] },
      takeaway: "**상품 번호**가 파일을 평가 단위에 잇는다",
      narration: "요청 하나인 상품 사진 파일 네 장에 상품 번호를 붙인다. 이 번호는 label과 점수를 보기 전에 수집 구조에서 정한다.",
      mentions: ["요청 하나", "상품 번호"],
    },
    {
      label: "모음",
      title: "분할마다 상품 번호의 집합을 만든다",
      subtitle: "train과 validation",
      diagram: { nodes: [N("req", "요청 하나", "파일 네 장", C[0], R[0]), N("key", "상품 번호", "product-17", C[1], R[1]), N("tr", "학습 집합", "product-17", C[0], R[2]), N("va", "검증 집합", "product-42", C[1], R[2])], edges: [{ from: "key", to: "tr" }, { from: "key", to: "va", dashed: true }], highlight: ["tr", "va"] },
      takeaway: "**학습 집합**과 **검증 집합**을 따로 모은다",
      narration: "학습 집합에는 product-17을, 검증 집합에는 product-42를 모은다. 같은 상품의 파일은 함께 움직인다.",
      mentions: ["학습 집합", "검증 집합"],
    },
    {
      label: "교집합",
      title: "두 집합이 겹치지 않아야 평가한다",
      subtitle: "겹친 수 0",
      diagram: { nodes: [N("req", "요청 하나", "파일 네 장", C[0], R[0], "muted"), N("key", "상품 번호", "product-17", C[1], R[1], "muted"), N("tr", "학습 집합", "product-17", C[0], R[2]), N("va", "검증 집합", "product-42", C[1], R[2]), N("cap", "교집합", "0개여야 통과", C[0], R[3], "accent")], edges: [{ from: "tr", to: "cap" }, { from: "va", to: "cap" }], highlight: ["cap"] },
      takeaway: "**교집합**이 비어야 새 상품의 점수를 읽는다",
      narration: "교집합이 0개인지 검사한다. 정확히 같은 파일뿐 아니라 crop·resize·압축 사본도 함께 찾는다. 시간이나 장치 변화가 핵심이면 따로 holdout 축을 둔다.",
      mentions: ["교집합"],
    },
  ],
};

/* release 절 */
export const IC_RELEASE: ShortExplainerSpec = {
  id: "ic-release",
  tag: "4절 통과 조건",
  question: "언제 다음으로 가나?",
  scenes: [
    {
      label: "분할",
      title: "겹친 group과 출처 없는 파일이 0이어야 한다",
      subtitle: "group overlap 0",
      diagram: { nodes: [N("data", "데이터 세대", "gen-04", C[0], R[0], "accent"), N("split", "분할 검사", "겹침 0", C[1], R[1])], edges: [{ from: "data", to: "split" }] },
      takeaway: "**데이터 세대**는 **분할 검사**부터 통과한다",
      narration: "데이터 세대 gen-04는 분할 검사에서 겹친 group 0, 출처 없는 파일 0이어야 한다.",
      mentions: ["데이터 세대", "분할 검사"],
    },
    {
      label: "재현",
      title: "class 대응과 전처리를 다시 재생한다",
      subtitle: "같은 checkpoint",
      diagram: { nodes: [N("data", "데이터 세대", "gen-04", C[0], R[0]), N("split", "분할 검사", "겹침 0", C[1], R[1]), N("replay", "재현 검사", "logits 일치", C[0], R[2], "accent")], edges: [{ from: "data", to: "split" }, { from: "split", to: "replay" }], pulses: [{ from: "split", to: "replay", kind: "request" }], highlight: ["replay"] },
      takeaway: "**재현 검사**는 같은 logits를 다시 내는지 본다",
      narration: "class mapping과 전처리 재생이 같은지 보고, 같은 checkpoint를 다시 불러 raw logits와 분모가 일치하는지 재현 검사를 한다.",
      mentions: ["재현 검사"],
    },
    {
      label: "갈림",
      title: "실패하면 data 생성으로 되돌아간다",
      subtitle: "tuning을 계속하지 않는다",
      diagram: { nodes: [N("data", "데이터 세대", "gen-04", C[0], R[0]), N("split", "분할 검사", "겹침 0", C[1], R[1]), N("replay", "재현 검사", "logits 일치", C[0], R[2]), N("next", "백본 실험", "통과하면", C[1], R[2], "accent")], edges: [{ from: "replay", to: "next" }, { from: "replay", to: "data", dashed: true }], pulses: [{ from: "replay", to: "next", kind: "request" }], highlight: ["next"] },
      takeaway: "통과해야 **백본 실험**으로 넘어간다",
      narration: "모두 통과하면 백본 실험으로 넘어간다. 하나라도 실패하면 데이터 세대 생성부터 다시 한다.",
      mentions: ["백본 실험", "데이터 세대"],
    },
  ],
};
