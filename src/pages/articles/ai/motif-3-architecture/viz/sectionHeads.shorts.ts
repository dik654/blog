import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 6개(본문 절 전부: overview, gdla, mhc, polynorm, post-training, evidence).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 1~2개를 더한다.
 * 값은 모두 본문에 있는 것이다: 314B와 13.2B, 53층(dense 2 + 희소 51), routed 384개 중 8개와 shared 1개, 합 9개,
 * query head 80 = signal 64 + noise 16(g=4), KV head 16, mHC 네 stream과 4×4 행렬의 행·열 합 1,
 * 1·2·3차 항과 계수 0~1, bias −0.5~0.5, 일곱 teacher(GRPO 여섯 + SFT 하나)와 ICE-POP 비율 0.5~5.0.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-overview", ...head("두 장부", "314B 가운데 토큰 하나는 얼마나 계산할까?", [
  ["전체 314B", "올려 둔 가중치"],
  ["활성 13.2B", "토큰당 계산"],
  ["희소층 51", "나머지 dense 2"],
  ["전문가 8개", "384개 중 선택"],
  ["공유 1개", "항상 계산"],
], [
  [3, "장부", "올려 둔 가중치와 계산에 쓰는 가중치는 다른 숫자다", "0절 · 두 장부와 53층", "**전체 314B**와 **활성 13.2B**는 서로 다른 것을 센다", "전체 314B는 메모리에 올려 두는 가중치의 양이고, 활성 13.2B는 토큰 하나가 계산에 쓰는 양이다. 어느 쪽도 VRAM이나 지연 시간, 품질과 같은 값은 아니다. 53층 가운데 희소층 51은 전문가를 고르고 나머지 dense 2층은 모든 토큰이 그대로 지난다."],
  [4, "선택", "희소층에서 router가 전문가 8개를 고른다", "0절 · 384개 중 8개", "**전문가 8개**만 골라 보낸다", "희소층 51개에서는 router가 routed 전문가 384개 가운데 토큰마다 8개를 고른다. 어느 8개가 켜질지는 router가 정한다."],
  [5, "공유", "공유 전문가 1개는 모든 토큰이 지난다", "0절 · 8 + 1 = 9개", "**전문가 8개**와 **공유 1개**를 합쳐 한 층에서 9개를 계산한다", "router가 고른 8개에 항상 계산하는 공유 1개를 더하면 한 층에서 계산하는 전문가는 9개다. 나머지 376개는 이 토큰에서 계산하지 않는다."],
]) };

export const GDLA_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-gdla", ...head("GDLA", "MLA와 GDA는 어텐션 하나에서 어떻게 만날까?", [
  ["MLA", "K·V 압축 저장"],
  ["GDA", "신호·잡음 차분"],
  ["GDLA", "공유 latent"],
  ["λ와 gate", "토큰별 조절"],
  ["추가 비용", "복원·계산"],
], [
  [3, "결합", "MLA와 GDA가 두 query 경로로 한 latent를 읽는다", "1절 · 저장 폭과 선택성", "**GDLA**는 **MLA**의 압축 KV를 **GDA**의 두 경로가 함께 읽게 한 설계다", "MLA는 K·V를 작은 latent로 압축해 decode가 옮기는 기록 크기를 줄이고, GDA는 signal head를 더 많이 두고 noise head의 출력을 반복해 뺀다. GDLA에서는 두 query 경로가 같은 latent에서 펼친 KV head 16개를 읽으므로 noise용 KV cache를 따로 만들지 않는다."],
  [4, "차분", "noise 출력에 λ를 곱해 빼고 gate를 건다", "1절 · 토큰별 0~1", "**λ와 gate**로 토큰마다 빼는 양을 조절한다", "noise 출력을 signal 모양으로 반복한 뒤 signal head마다 현재 토큰에서 계산한 0~1의 λ를 곱해 뺀다. 차분한 값에는 output gate를 걸어 query에 따라 다시 조절한다."],
  [5, "비용", "더한 장치만큼 계산이 늘어난다", "1절 · MLA 상위호환은 아님", "**추가 비용**이 따르므로 MLA의 상위호환은 아니다", "latent 하나를 signal·noise 두 경로가 각각 복원해야 하고 토큰별 λ와 output gate 계산도 더해진다. 서로 다른 병목을 한 블록에서 조합한 설계이지 모든 면에서 앞선다는 뜻은 아니다."],
]) };

export const MHC_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-mhc", ...head("mHC", "네 줄의 잔차는 층 하나를 지나며 어떻게 바뀔까?", [
  ["네 줄", "잔차 4줄"],
  ["H_pre", "하나로 줄임"],
  ["계산 F", "어텐션·FFN"],
  ["H_post", "네 줄에 분배"],
  ["H_res", "줄끼리 섞음"],
  ["다음 층", "네 줄 완성"],
], [
  [3, "읽기", "네 줄을 하나로 줄여 sublayer에 넣는다", "2절 · H_pre", "**H_pre**가 네 줄을 하나로 줄여 **계산 F**에 넣는다", "일반 residual은 줄 하나에 update를 더하지만 mHC는 네 줄을 둔다. H_pre가 네 줄을 토큰별 비중으로 하나로 줄이면 그것이 어텐션이나 FFN인 F의 입력이 된다."],
  [4, "쓰기", "F의 출력은 네 줄에 다시 나뉘어 쓰인다", "2절 · H_post", "**H_post**가 F의 출력을 네 줄에 나눠 쓴다", "F가 낸 update는 H_post의 비율에 따라 네 줄에 다시 쓰인다. 줄마다 받는 양이 다르다."],
  [6, "섞기", "기존 네 줄도 합이 1인 행렬로 섞는다", "2절 · H_res와 합", "**H_res**로 섞은 값에 update를 더하면 **다음 층**의 네 줄이 된다", "기존 네 줄은 모든 행과 열의 합이 1인 4×4 행렬 H_res로 섞는다. 섞은 값에 H_post로 받은 update를 더한 값이 다음 층의 네 줄이다."],
]) };

export const POLYNORM_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-polynorm", ...head("PolyNorm", "전문가마다 활성 함수의 모양이 다르다면 무엇이 다를까?", [
  ["입력 z", "전문가의 입력"],
  ["1·2·3차", "z, z², z³"],
  ["RMS 나눔", "차수별 크기"],
  ["계수 a", "0~1 비중"],
  ["bias b", "−0.5~0.5"],
], [
  [3, "세 항", "입력에서 1·2·3차 항을 만들고 크기를 맞춘다", "3절 · 다항식 기저", "**1·2·3차** 항을 각각 **RMS 나눔**으로 정규화한다", "모든 전문가가 같은 SiLU gate를 쓰는 대신 입력 z에서 1차·2차·3차 항을 만든다. 값의 크기가 폭주하지 않도록 각 항을 그 항의 RMS로 먼저 나누며, RMS는 token별 hidden 차원에서 계산한다."],
  [4, "계수", "전문가마다 세 항의 비중을 따로 학습한다", "3절 · sigmoid", "전문가마다 **계수 a**가 다르다", "정규화한 세 항을 전문가별 계수 a로 합친다. a는 sigmoid로 0과 1 사이에 둔다."],
  [5, "bias", "bias는 −0.5와 0.5 사이로 자른다", "3절 · 전문가별 bias", "**bias b**도 전문가마다 따로 두되 범위를 제한한다", "세 항의 합에 전문가별 bias b를 더해 활성 함수를 완성한다. b는 −0.5와 0.5 사이로 자른 값이다."],
]) };

export const POST_TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-posttrain", ...head("MOPD", "일곱 specialist의 능력은 어떻게 한 모델로 모일까?", [
  ["teacher 7", "GRPO 6·SFT 1"],
  ["student", "일반 SFT 모델"],
  ["선택 토큰", "rollout에서 뽑힘"],
  ["방향 d", "로그 비율"],
  ["ICE-POP", "범위 밖 버림"],
  ["update", "student가 갱신"],
], [
  [3, "분업", "teacher가 일곱, student가 하나다", "4절 · specialist를 먼저 만듦", "**teacher 7**이 student의 **선택 토큰**을 평가한다", "여섯 domain teacher는 GRPO로, software-engineering teacher 하나는 SFT로 만든다. 그다음 일반 SFT 모델인 student가 rollout을 만들고, prompt의 domain에 맞는 teacher가 그 rollout에서 실제로 뽑힌 선택 토큰마다 log probability를 준다."],
  [5, "방향", "teacher가 더 지지하면 올리고 덜 지지하면 내린다", "4절 · d = log(π_T / π_old)", "**방향 d**의 부호가 확률을 올릴지 내릴지 정한다", "teacher의 확률과 직전 student의 확률을 로그 비율로 비교한 값이 방향 d다. 양수면 그 토큰의 확률을 올리는 쪽으로, 음수면 내리는 쪽으로 student가 움직인다."],
  [6, "필터", "비율이 범위 밖인 토큰은 update에서 뺀다", "4절 · 0.5~5.0", "**ICE-POP**은 비율이 0.5~5.0 밖인 토큰의 weight를 0으로 만든다", "생성할 때의 정책과 old 정책의 importance ratio가 0.5~5.0 밖이면 ICE-POP이 그 토큰을 버린다. 남은 토큰으로만 student의 update를 만든다."],
]) };
export const EVIDENCE_HEAD_SHORT: ShortExplainerSpec = { id: "m3-head-evidence", ...head("근거", "어느 결과가 어느 모델에서 나온 것일까?", [
  ["공개 config", "구성 사실"],
  ["10B 비교", "부품 하나씩"],
  ["9.2% 적게", "loss 3.2까지"],
  ["314B 점수", "통합 모델"],
  ["12.5T 학습", "함께 들어감"],
  ["후처리", "함께 들어감"],
], [
  [3, "부품 비교", "GDLA는 loss 3.2까지 token을 9.2% 적게 썼다", "5절 · 약 10B 통제 모델", "**9.2% 적게**는 **10B 비교**의 값이다", "공개 config가 알려 주는 것은 구성이고, 부품의 효과는 약 10B 통제 모델에서 따로 쟀다. GDLA가 loss 3.2에 닿을 때 MLA보다 token을 9.2% 적게 썼다는 결과와 PolyNorm의 effective-rank 비교가 여기서 나왔다."],
  [4, "통합 점수", "benchmark 점수는 314B 통합 모델에서 쟀다", "5절 · 통합 모델", "**314B 점수**는 10B 비교와 다른 모델의 값이다", "314B Motif 3의 benchmark는 부품 하나가 아니라 통합 모델 전체를 잰 값이다."],
  [6, "함께 든 것", "314B 점수에는 학습과 후처리가 함께 들어 있다", "5절 · 점수에 든 것", "**12.5T 학습**과 **후처리**가 점수에 함께 들어 있다", "314B 점수에는 architecture, 12.5T pretraining, system optimization, 후처리가 모두 들어 있다. 그래서 점수 하나로는 어느 부품의 효과인지 가를 수 없다."],
]) };
