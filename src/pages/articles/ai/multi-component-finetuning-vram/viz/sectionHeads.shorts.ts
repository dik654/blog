import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 5개(본문 절 6개 가운데 1절 overview는 h2 바로 아래에 이미 절 전체를 보이는 ResidencyViz가 있어 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 같은 틀을 모든 절이 쓴다. 장면은 절마다 3개다.
 * 값은 모두 본문에 있는 설명용 예시 구성이다(특정 제품의 값이 아니다): text encoder 9.4 GB, denoiser 5.2 GB, autoencoder 0.17 GB, 합 약 14.8 GB, 24 GB 장치의 여유 약 9 GB, 사전계산으로 빠지는 약 9.6 GB.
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

export const RESIDENCY_HEAD_SHORT: ShortExplainerSpec = { id: "mcfv-head-resid", ...head("동결과 상주", "동결한 부품은 왜 장치에 올라가 있을까?", [
  ["학습 스크립트", "세 부품을 동결"],
  ["장치로 옮김", "계산에 참여"],
  ["매 스텝 호출", "forward마다 사용"],
  ["줄어드는 것", "gradient·state"],
  ["남는 것", "가중치·중간값", "warn"],
], [
  [3, "동결 뒤", "공식 스크립트는 세 부품을 동결한 직후 셋 다 장치로 옮긴다", "상주 · 동결과 상주", "**장치로 옮김**은 동결과 서로 독립이다", "동결은 gradient를 만들지 않겠다는 선언이고 장치로 옮김은 계산에 참여시키겠다는 선언이라 둘은 독립이다. 학습 스크립트는 세 부품을 동결한 직후 셋을 모두 장치로 옮기고, 학습 루프가 이 부품들을 스텝마다 부른다."],
  [4, "줄어드는 것", "동결이 덜어 내는 것은 gradient와 optimizer state뿐이다", "상주 · 줄어드는 것", "**줄어드는 것**은 두 가지뿐이다", "동결된 부품에서 줄어드는 것은 그 파라미터의 gradient와 optimizer state뿐이다. 학습 루프가 매 스텝 호출하는 부품은 가중치가 그대로 있어야 하므로 이 두 항만 장치에서 빠진다."],
  [5, "남는 것", "가중치와 activation은 동결해도 그대로 남는다", "상주 · 남는 것", "**남는 것**은 가중치와 activation이다", "가중치는 forward를 돌리는 데 필요하고, forward 중에 만들어진 중간 값(activation)도 역전파가 지나갈 경로에 있으면 남아야 한다. 그래서 학습 중 장치에는 동결 부품의 가중치가 전부 있다."],
]) };

export const BUDGET_HEAD_SHORT: ShortExplainerSpec = { id: "mcfv-head-budget", ...head("부품별 합", "부품마다 몇 GB를 어떻게 더할까?", [
  ["예시 구성", "설명용 가정"],
  ["문장 인코더", "9.4 GB"],
  ["denoiser", "5.2 GB"],
  ["가중치 합", "약 14.8 GB"],
  ["activation", "여유 약 9 GB"],
], [
  [3, "큰 부품", "설명용 예시 구성에서는 문장 인코더가 denoiser보다 크다", "예산 · 부품별 가중치", "**문장 인코더**가 가장 큰 부품일 수 있다", "설명용 예시 구성에서 문장 인코더(text encoder)는 4.7B 파라미터로 BF16 9.4 GB이고 denoiser는 2.6B에 5.2 GB이다. 특정 제품의 값이 아니고, 큰 문장 인코더를 쓰는 구성에서는 denoiser보다 이쪽이 클 수 있다."],
  [4, "합", "동결 여부와 관계없이 모든 부품의 가중치를 더한다", "예산 · 가중치 합", "**가중치 합**은 약 14.8 GB이다", "autoencoder 84M(0.17 GB)와 어댑터 10M(0.02 GB)까지 더하면 가중치 합은 약 14.8 GB이고, 문장 인코더 하나가 60%를 넘는다. 학습 대상에만 붙는 gradient·master·optimizer state 항은 1%가 되지 않는다."],
  [5, "여유", "가중치를 뺀 나머지 자리에 activation이 얹힌다", "예산 · 남는 여유", "**activation**에 쓸 여유는 9 GB 남짓이다", "24 GB 장치를 가정하면 가중치 14.8 GB를 빼고 activation에 쓸 여유가 9 GB 남짓이다. 이 항은 배치와 해상도, 영상이면 프레임 수에 따라 커지므로 계산보다 측정으로 구한다."],
]) };

export const ADAPTER_HEAD_SHORT: ShortExplainerSpec = { id: "mcfv-head-adapter", ...head("줄어드는 항", "어댑터는 어떤 항을 줄이고 무엇은 못 줄일까?", [
  ["학습 스크립트", "받는 것만 넘김"],
  ["optimizer", "어댑터만 받음"],
  ["줄어드는 항", "gradient·state"],
  ["base 가중치", "그대로 상주", "warn"],
  ["activation", "경로를 따라 남음", "warn"],
  ["양자화", "첫 번째 항만 줄임"],
], [
  [3, "optimizer", "gradient를 받는 텐서만 optimizer에 넘기면 두 번째 항이 줄어든다", "어댑터 · 줄어드는 항", "**줄어드는 항**은 gradient와 optimizer state이다", "학습 스크립트가 gradient를 받는 텐서만 골라 optimizer에 넘기는 한 줄이 경계이다. 그래서 gradient와 optimizer state가 어댑터 크기로 작아지고 체크포인트 크기도 어댑터 크기로 줄어든다."],
  [5, "남는 항", "base 가중치와 activation은 역전파 경로 때문에 그대로 남는다", "어댑터 · 남는 항", "**base 가중치**와 **activation**은 줄지 않는다", "base 가중치는 forward에 필요해서 상주하고, 기울기가 어댑터에 닿으려면 뒤쪽 base 블록을 지나야 하므로 그 경로의 activation도 저장한다. 어댑터가 중간에 끼어 있으면 앞뒤 계산이 모두 역전파 경로에 있다."],
  [6, "양자화", "base 가중치를 줄이려면 다른 손잡이가 필요하다", "어댑터 · 다른 손잡이", "**양자화**는 첫 번째 항만 줄이고 activation은 남긴다", "base 가중치를 줄이는 방법이 양자화이고, 양자화된 base 위에 어댑터를 학습하는 조합이 널리 쓰인다. 이때 줄어드는 것은 첫 번째 항이고 activation은 여전히 남는다."],
]) };

export const PRECOMPUTE_HEAD_SHORT: ShortExplainerSpec = { id: "mcfv-head-precomp", ...head("부품 내리기", "바뀌지 않는 계산을 매 스텝 다시 해야 할까?", [
  ["동결 부품", "학습하지 않음"],
  ["동결 출력", "스텝마다 같음"],
  ["사전계산", "학습 전에 저장"],
  ["부품 내림", "약 9.6 GB 빠짐"],
  ["대가", "디스크·설정 고정", "warn"],
], [
  [3, "같은 출력", "동결 부품의 출력은 학습이 진행돼도 변하지 않는다", "내리기 · 사전계산", "**사전계산**으로 학습 전에 한 번 구해 둔다", "같은 이미지와 캡션이면 첫 스텝의 결과와 마지막 스텝의 결과가 같다. 그래서 학습을 시작하기 전에 잠재 표현과 문장 임베딩을 전부 계산해 저장하는 사전계산이 가능하다."],
  [4, "부품 내림", "미리 계산해 두면 두 부품을 장치에서 내린다", "내리기 · 빠지는 크기", "**부품 내림**으로 약 9.6 GB가 빠진다", "설명용 예시 구성에서는 text encoder 9.4 GB와 autoencoder 0.17 GB를 합친 약 9.6 GB가 통째로 빠진다. 남는 것은 denoiser 5.2 GB와 어댑터 항, activation이어서 같은 장치에서 배치를 훨씬 크게 잡을 수 있다."],
  [5, "대가", "디스크와 설정 고정이 대가이다", "내리기 · 대가", "**대가**는 디스크 사용량과 고정된 전처리 설정이다", "잠재 표현과 문장 임베딩을 데이터셋 크기만큼 저장해야 하고, 미리 계산한 시점의 설정에 묶인다. 무작위 증강이나 캡션 드롭아웃, 인코더 동시 학습이 있으면 출력이 스텝마다 달라져 이 전제가 깨진다."],
]) };

export const GATE_HEAD_SHORT: ShortExplainerSpec = { id: "mcfv-head-gate", ...head("넘치는 항", "메모리 부족이 나면 무엇부터 줄일까?", [
  ["메모리 부족", "원인을 모름"],
  ["두 번 재기", "직후·한 스텝 뒤"],
  ["넘치는 항", "세 항 중 하나"],
  ["손잡이", "항마다 다름"],
  ["한 스텝 확인", "계산값은 하한", "warn"],
], [
  [3, "두 번 재기", "배치부터 줄이기 전에 모델 직후와 한 스텝 뒤를 잰다", "판정 · 두 번 재기", "**두 번 재기**로 **넘치는 항**을 가른다", "모델만 올린 직후의 사용량이 첫 번째 항이고, 한 스텝을 돌린 뒤의 증가분이 나머지이다. 이 두 숫자로 어느 항이 넘치는지 가려지므로 메모리 부족이 나도 배치부터 줄이지 않는다."],
  [4, "손잡이", "넘치는 항에 따라 효과 있는 손잡이가 다르다", "판정 · 손잡이", "**넘치는 항**마다 **손잡이**가 다르다", "넘치는 항마다 잡아야 할 손잡이가 다르다. 가중치 항이면 사전계산이나 양자화이고, activation 항이면 gradient checkpointing이나 배치·해상도 조정이며, 학습 대상 항이 문제라면 전체 미세조정 중이므로 어댑터 방식으로 바꾼다."],
  [5, "확인", "계산값은 하한이라 마지막에는 한 스텝을 돌려 본다", "판정 · 하한", "**한 스텝 확인**으로 들어가는지 판정한다", "여기서 센 것은 텐서 크기의 합이고 실제 사용량은 할당기 단편화와 통신 버퍼, 커널 작업 공간 때문에 더 크다. 그래서 계산값은 절대 안 들어간다를 판정하는 하한으로만 쓰고, 들어가는지는 한 스텝을 직접 돌려 확인한다."],
]) };
