import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(본문 절 4개 가운데 1절 overview는 h2 바로 아래에 이미 절 전체를 보이는 AdapterScopeMap이 있어 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 같은 틀을 모든 절이 쓴다. 장면은 절마다 3개다.
 * 값은 모두 본문에 있는 것이다: diffusers 예제의 projection 네 종류 to_q·to_k·to_v·to_out.0, rank 16과 spatial attention의 projection 네 개,
 * LTX-2 설정의 영상·음성·cross-modal attention 모두 match. 숫자 예시는 따로 만들지 않았다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const IMAGE_SCOPE_HEAD_SHORT: ShortExplainerSpec = { id: "ivla-head-image", ...head("이미지 범위", "이미지 모델의 어느 부품, 어느 module에 붙일까?", [
  ["이미지 모델", "세 부품"],
  ["압축 부품", "autoencoder"],
  ["denoiser", "기본 출발점"],
  ["문장 인코더", "필요할 때만"],
  ["module 목록", "이름과 수 확인"],
], [
  [3, "출발점", "loss가 직접 지나가는 denoiser에서 시작한다", "이미지 · 세 부품", "**denoiser**가 학습의 기본 출발점이다", "이미지 모델은 그림을 압축하는 autoencoder, 문장을 수치로 바꾸는 text encoder, 잡음 섞인 latent를 복원하는 denoiser로 이루어진다. 매 step의 예측 loss가 직접 지나가는 부품이 denoiser라서 대상이나 화풍을 맞추는 적응 학습은 여기서 시작한다."],
  [4, "문장 쪽", "문장 인코더는 새 이름을 배워야 할 때만 함께 연다", "이미지 · 선택 범위", "**문장 인코더**는 필요할 때만 함께 학습한다", "text encoder(문장 인코더)는 새 token이나 이름, prompt 표현 자체를 바꿔야 할 때만 학습 범위에 넣는다. 항상 켜는 기본값이 아니고, 추가 memory와 language drift는 따로 평가한다."],
  [5, "목록 확인", "설정 문자열을 복사하기 전에 module 목록부터 출력한다", "이미지 · 실제 module", "**module 목록**을 출력하고 나서 붙인다", "U-Net과 DiT, Q·K·V를 합친 모델과 따로 둔 모델은 module 이름과 배치가 다르다. Diffusers 예제의 to_q, to_k, to_v, to_out.0은 출발점일 뿐이므로 module 목록과 실제 학습되는 parameter 수를 출력해 확인한다."],
]) };

export const VIDEO_SCOPE_HEAD_SHORT: ShortExplainerSpec = { id: "ivla-head-video", ...head("영상 범위", "같은 projection 이름이 영상에서는 무엇을 읽을까?", [
  ["영상 clip", "frame이 이어짐"],
  ["공간 경로", "frame 한 장 안"],
  ["시간 경로", "frame 사이"],
  ["교차 경로", "음성과 영상"],
  ["이름 패턴", "to_q가 셋 다"],
], [
  [3, "공간과 시간", "frame 안은 공간 경로가, frame 사이는 시간 경로가 읽는다", "영상 · 두 경로", "**공간 경로**는 모양을, **시간 경로**는 움직임을 맡는다", "영상 clip은 여러 frame이 이어진 입력이라 한 frame 안의 모양을 읽는 공간 경로와 frame 사이의 변화를 읽는 시간 경로가 나뉠 수 있다. 어느 쪽을 학습하느냐에 따라 어댑터는 겉모습 또는 움직임을 배운다."],
  [4, "교차 경로", "음성과 영상을 잇는 교차 경로까지 열면 입 모양 맞추기도 학습 범위에 든다", "영상 · 매체 사이", "**교차 경로**를 열면 입 모양 맞추기도 update 범위에 든다", "cross-modal(서로 다른 매체를 잇는) 교차 경로는 음성 query가 영상 key와 value를 읽는 attention이다. 여기에 LoRA를 붙이면 입 모양을 소리에 맞추는 조건화도 update 범위에 들어가지만, 영상만 적응시킬 때는 불필요한 capacity와 drift를 만들 수 있다."],
  [5, "이름 패턴", "짧은 이름 패턴 하나가 영상·음성·교차 attention에 모두 일치할 수 있다", "영상 · 일치 범위", "**이름 패턴** 하나가 세 attention에 모두 일치할 수 있다", "짧은 to_q pattern은 영상·음성·cross-modal attention에 모두 match할 수 있어서 영상만 학습하려는데 음성 경로까지 붙을 수 있다. LTX-2의 공개 설정은 음성과 영상을 함께 만들려는 목적의 권장값이며 다른 backbone의 규칙은 아니다."],
]) };

export const TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "ivla-head-train", ...head("학습과 평가", "무엇을 고정하고 무엇으로 판정할까?", [
  ["학습 입력", "그림과 설명문"],
  ["clip 샘플", "FPS·길이 포함"],
  ["붙인 범위", "목록을 저장"],
  ["평가 항목", "화질과 움직임"],
  ["첫 frame만", "시간 실패를 가림", "warn"],
], [
  [3, "고정할 것", "영상 샘플은 FPS까지 포함하고 붙인 범위는 학습 전에 정한다", "학습 · 고정", "**clip 샘플**과 **붙인 범위**를 학습 전에 고정한다", "영상 샘플은 그림과 설명문에 더해 clip 길이, FPS, 해상도 bucket, crop과 조건 구간을 포함한다. 같은 영상을 다른 FPS로 읽으면 모델이 보는 움직임의 속도가 달라지므로 이 값은 단순한 loader 옵션이 아니다. target module과 학습될 parameter 목록도 학습 전에 저장한다."],
  [4, "평가 항목", "화질과 움직임을 서로 다른 항목으로 둔다", "학습 · 평가", "**평가 항목**은 화질과 움직임을 따로 둔다", "학습 뒤에는 따로 떼어 둔 prompt에서 frame 품질, prompt 충실도, 대상과 화풍의 재현도를 본다. 영상이면 여기에 시간 일관성과 motion 재현도를 따로 더한다."],
  [5, "첫 frame만", "첫 frame만 보고 성공으로 판정하면 시간 경로의 실패가 가려진다", "학습 · 함정", "**첫 frame만** 보면 시간 경로의 실패를 놓친다", "첫 frame만 예쁘게 뽑아 성공으로 판정하면 시간 경로의 실패가 드러나지 않는다. 그래서 같은 rank 16이라도 붙인 범위가 다른 run은 clip 전체에서 따로 비교한다."],
]) };
