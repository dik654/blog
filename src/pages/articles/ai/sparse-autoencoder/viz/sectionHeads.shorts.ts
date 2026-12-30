import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 6개(overview는 InterpretationContractViz가 h2 바로 아래에 있다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 1~2개를 더한다.
 * 이 글에는 고유한 숫자 예가 없어서 숫자는 본문 그림의 가정(12층 보기, m>d)과 같은 수준으로만 쓰고 새 값을 만들지 않는다.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], paths?: { slots: number[]; links: [number, number][] }): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        ...SLOTS[paths?.slots[i] ?? i],
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const edges = paths
        ? paths.links.filter(([a, b]) => a < use && b < use).map(([a, b]) => ({ from: `n${a}`, to: `n${b}` }))
        : nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === `n${use - 1}`).map((edge) => ({ ...edge, kind: "payload" as const })),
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

export const RESIDUAL_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-residual", ...head("측정 위치", "어디서 뽑은 값인지 어떻게 고정할까?", [
  ["측정 위치", "hook 이름까지"],
  ["토큰 자리", "벡터 한 개"],
  ["기록표", "모델·말뭉치"],
  ["사전 방향", "decoder 열 하나"],
  ["번호 비교", "그대로 쓰지 않음", "warn"],
], [
  [3, "위치", "12층이라는 말만으로는 위치가 모자란다", "2절 · hook 지점과 기록표", "**측정 위치**와 **기록표**가 있어야 다시 만들 수 있다", "resid_pre, attention 출력, MLP 출력, resid_post는 서로 다른 계산을 담고 있다. 12층 feature라고만 쓰면 어디에 학습한 SAE인지 알 수 없다. 한 sample은 보통 토큰 자리 하나의 벡터이고, 기록표에는 체크포인트와 토크나이저, 층과 hook, 말뭉치 sampling을 남긴다."],
  [4, "방향", "사전 방향은 그 SAE 안에서만 좌표이다", "2절 · decoder 열 하나", "**사전 방향**은 넓은 사전의 decoder 열 하나이다", "hidden 차원이 d이면 사전 폭 m은 보통 d보다 크다. 이 overcomplete 사전에서 decoder 열 하나를 feature 방향이라 부른다. Gemma Scope가 층과 sublayer마다 SAE를 따로 공개한 것도 사전 하나가 모든 위치를 대표하지 못하기 때문이다."],
  [5, "번호", "같은 번호라도 같은 feature가 아니다", "2절 · 번호로 비교하지 않는다", "**번호 비교**는 체크포인트나 seed가 다르면 틀린다", "체크포인트나 seed가 다르면 같은 feature 번호의 열이 재배열되거나 갈라질 수 있다. 그래서 번호만으로 feature를 비교하지 않고 방향과 활성 사례로 비교한다."],
]) };

export const POLY_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-poly", ...head("겹쳐 저장", "축보다 많은 방향을 어떻게 담을까?", [
  ["뜻이 섞임", "여러 입력에 켜짐"],
  ["neuron 축", "두 좌표로 읽음"],
  ["넓은 방향", "축보다 많음"],
  ["소수 켜짐", "나머지는 0"],
  ["분해 여러 개", "하나로 안 정해짐", "warn"],
], [
  [3, "축", "neuron 축만 보면 이름을 붙이기 어렵다", "3절 · polysemantic neuron", "**neuron 축**을 읽으면 뜻이 섞여 보이므로 방향을 본다", "polysemantic neuron은 관련 없어 보이는 여러 입력에서 켜진다. 같은 activation을 neuron 축 두 개로 읽으면 두 좌표가 모두 커서 축 하나에 이름을 붙이기 어렵다. 그래서 축이 아니라 activation space의 넓은 방향을 분석하는 편이 자연스럽다."],
  [4, "방향", "소수 방향의 가중합으로 다시 쓴다", "3절 · overcomplete dictionary", "**소수 켜짐**이 겹쳐 저장된 방향을 가른다", "sparse한 feature가 neuron 차원보다 많으면 모델이 feature를 거의 직교한 방향에 겹쳐 저장할 수 있다는 것이 toy model의 결과이다. 사전은 넓은 방향을 두고 sample마다 소수만 켜서 값을 근사한다."],
  [5, "분해", "같은 값을 다른 두 방향으로도 쓸 수 있다", "3절 · 유일하지 않은 분해", "**분해 여러 개** 중 무엇을 고를지는 objective와 data가 정한다", "m이 d보다 크다고 정보가 새로 생기는 것은 아니다. 같은 벡터를 소수만 켜지는 더 넓은 좌표계로 다시 쓸 뿐이고 그런 분해는 하나로 정해지지 않는다. SAE가 원래 개념을 복원했다는 결론도 이 식에서는 나오지 않는다."],
]) };

export const ARCH_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-arch", ...head("두 항의 손실", "복원과 희소성을 한 손실에서 어떻게 맞출까?", [
  ["복원 오차", "못 되살린 양"],
  ["희소 벌점", "켜진 크기의 합"],
  ["두 항의 합", "L1 방식"],
  ["품질 지표", "FVE·L0 등"],
  ["죽은 latent", "한 번도 안 켜짐", "warn"],
], [
  [3, "손실", "L1 방식은 복원 오차와 희소 벌점을 더한다", "4절 · 넓은 사전에서 켤 특징을 고르는 방법", "L1 방식의 손실은 **두 항의 합**이다", "복원 오차만 줄이면 많은 특징을 켜서 원래 값을 그대로 복사할 수 있다. 희소 벌점만 줄이면 대부분을 0으로 만들어 정보를 잃을 수 있다. L1 방식에서는 희소 벌점에 계수를 곱해 복원 오차에 더한다. JumpReLU는 학습한 문턱을 쓰고 Top-K는 점수가 높은 K개만 남긴다."],
  [4, "지표", "특징을 얼마나 켜고 얼마나 잘 복원했는지 함께 본다", "4절 · 같은 조건에서 비교하기", "**품질 지표**는 같은 조건에서 나란히 본다", "품질 지표 중 FVE는 원래 값의 분산을 얼마나 되살렸는지, L0는 입력 하나에서 몇 개의 특징을 켰는지 나타낸다. 값을 복원한 뒤 언어 모델의 손실이 얼마나 회복되는지도 잰다. 켠 특징의 수나 복원 성능 중 하나를 맞추고 다른 쪽을 비교한다."],
  [5, "죽음", "한 번 죽은 latent는 스스로 되살아나지 않는다", "4절 · dead latent", "**죽은 latent**가 많으면 명시한 폭보다 유효 폭이 작다", "encoder가 어떤 activation에도 반응하지 않으면 그 latent의 decoder 열은 gradient를 받지 못한다. 재초기화하거나 auxiliary loss로 gradient를 되돌려 줄 수 있지만 되살린 latent가 해석 가능한 feature를 배웠는지는 따로 확인해야 한다."],
], { slots: [3, 1, 2, 5, 4], links: [[0, 2], [1, 2], [2, 3], [3, 4]] }) };

export const STEER_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-steer", ...head("라벨 검증", "붙인 라벨을 어떻게 확인할까?", [
  ["예시 라벨", "상위 사례 가설"],
  ["대조군", "반례·held-out"],
  ["방향 개입", "α만큼 더함"],
  ["강도 α", "정상 범위와 비교"],
  ["feature 수", "개념 수가 아님", "warn"],
], [
  [3, "라벨", "라벨은 대조군을 거쳐 개입까지 간다", "5절 · 관찰에서 개입으로", "**예시 라벨**은 가설이므로 **방향 개입**으로 시험한다", "상위 activation 사례로 붙인 예시 라벨은 설명 후보일 뿐이다. held-out 사례와 거의 켜지지 않는 사례, 비슷한 token의 대조군으로 확인한 뒤, 원 activation에 decoder 방향을 α만큼 더하고 이후 층을 실행해 예측한 변화가 나오는지 본다."],
  [4, "강도", "α는 정상 분포와 비교해 정한다", "5절 · dose–response", "**강도 α**를 여러 값으로 비교해야 한다", "α=0 기준과 여러 강도를 함께 비교한다. 큰 α에서 생긴 변화는 정상 범위 밖의 corruption일 수 있으므로 강도에 따른 변화와 capability 부작용을 같이 기록한다. Golden Gate Bridge 시연의 극적인 결과도 정상 분포에서의 역할과 구분한다."],
  [5, "개수", "latent 수를 개념 수로 바꿔 말하지 않는다", "5절 · feature 수", "**feature 수**는 해석된 개념 수가 아니다", "OpenAI의 GPT-4 연구는 1,600만 latent SAE를 다뤘다. 폭이 커지면 feature splitting이 생기고 일부 latent는 해석되지 않거나 죽을 수 있어서 latent 수는 독립 개념 수가 아니다."],
]) };

export const LIMIT_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-limit", ...head("한계", "SAE를 어디까지 믿을 수 있을까?", [
  ["복원 잔차", "작아도 중요할 수"],
  ["좁은 주장", "hook·α까지"],
  ["갈라짐·합침", "폭·seed 변화"],
  ["방향 비교", "cosine·활성 겹침"],
  ["회로 증거", "patching 필요"],
], [
  [3, "범위", "높은 FVE만으로 품질을 확정할 수 없다", "6절 · 남은 잔차와 주장의 범위", "**좁은 주장**으로 기록해야 검증할 수 있다", "복원 잔차는 크기가 작아도 behavior에 중요한 성분을 담을 수 있다. 그래서 모델이 기만을 생각했다고 쓰기보다 이 체크포인트의 이 hook에서 feature j가 이 prompt 집합에 켜졌고 정한 α에서 rubric 점수가 변했다는 좁은 주장으로 적는다. 폭이나 seed가 바뀌면 갈라짐·합침도 생긴다."],
  [4, "비교", "번호가 아니라 방향과 활성으로 비교한다", "6절 · split과 merge", "**방향 비교**는 cosine과 활성 겹침을 함께 쓴다", "같은 held-out activation에서 width와 seed만 바꾼 SAE를 여럿 학습해 decoder 방향의 cosine 유사도와 예시별 활성 겹침을 나란히 본다. 한 feature가 두 방향으로 갈라지면 split, 여러 feature가 하나로 모이면 merge이다."],
  [5, "회로", "feature에서 회로로 가려면 증거가 더 필요하다", "6절 · crosscoder와 transcoder", "**회로 증거**는 SAE만으로 나오지 않는다", "crosscoder와 transcoder는 여러 층이나 블록 입출력 사이의 feature를 연결하려 하지만 ground-truth 회로를 자동으로 주지는 않는다. SAE로 후보를 찾고 activation patching과 attribution으로 계산 경로를 좁힌다."],
]) };

export const PAPER_HEAD_SHORT: ShortExplainerSpec = { id: "sae-head-paper", ...head("논문 읽기", "논문마다 무엇을 보였고 무엇을 보이지 않았을까?", [
  ["근거 층", "논문마다 다름"],
  ["문제", "논문이 풀려는 것"],
  ["가정", "체크포인트·hook"],
  ["실험 범위", "사례와 평가"],
  ["일반화 금지", "범위 밖 결론", "warn"],
], [
  [3, "가정", "결과보다 가정을 먼저 읽는다", "7절 · 문제와 가정", "**가정**이 달라지면 같은 결과가 아니다", "Toy 모델 논문은 독립적으로 제어한 toy feature 분포와 정해진 bottleneck을 가정한다. SAE 논문들은 고정한 activation 분포와 hook point, compute budget을 전제로 한다. 같은 말이라도 근거 층과 가정이 다르면 따로 읽어야 한다."],
  [4, "범위", "실험이 닿은 범위만 결과이다", "7절 · 실험 범위", "**실험 범위**는 쓴 체크포인트와 말뭉치까지이다", "Toy 모델은 작은 모델의 phase change와 geometry를 다루고, SAE 논문들은 논문이 쓴 체크포인트와 activation 말뭉치, SAE scale에서의 결과이다. Claude 3 Sonnet의 steering 사례도 정해진 평가 절차 안의 case study이다."],
  [5, "금지", "범위 밖으로 넓히지 않는다", "7절 · 일반화 금지", "**일반화 금지**가 각 논문의 마지막 줄이다", "모든 polysemantic neuron의 원인이 superposition이라거나 SAE 분해가 유일하다고 결론 내리지 않는다. Top-K가 어디서나 우월하다거나 높은 복원이 곧 인과적 해석 가능성이라고도 말하지 않는다."],
]) };
