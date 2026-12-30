import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개(본문 절 전부: overview, rope-foundation, long-context-scope, extension-attempts, yarn-method, implementation, paper-reading-notes).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 1~2개를 더한다.
 * 값은 모두 본문에 있는 것이다: L=4096·L′=32768(s=8), d=128·base 10000, i=63의 27.1°·216.8°와 i=0의 약 652바퀴, PI 뒤 이웃 차 57.3°→약 7.2°,
 * b′≈82,685, β 1과 32, 0.1 ln 8+1≈1.21(logit 약 1.46배), 원래 길이 32768·factor 4·131072.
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-overview", ...head("길이와 품질", "길이를 늘리면 긴 문맥을 잘 쓰게 될까?", [
  ["학습 범위", "본 길이 확인"],
  ["위치 확장", "회전을 조정"],
  ["적응", "긴 입력으로 학습"],
  ["동작 검증", "짧은 입력까지"],
  ["서빙 비용", "따로 설계", "warn"],
], [
  [3, "확장", "학습 범위를 확인한 뒤 위치를 조정하고 적응시킨다", "1절 · 앞 세 칸", "**위치 확장**은 학습 범위를 확인하는 데서 시작한다", "checkpoint가 실제로 본 sequence length와 RoPE 설정을 먼저 확인한다. 그다음 학습 범위 밖의 회전을 완화하도록 위치 확장으로 position이나 frequency를 조정하고, 필요하면 긴 sequence로 적응시킨다."],
  [4, "검증", "perplexity만 보지 않고 짧은 입력까지 본다", "1절 · 네 번째 칸", "**동작 검증**에는 짧은 입력의 regression도 들어간다", "동작 검증에서는 perplexity뿐 아니라 retrieval·reasoning·짧은 입력 regression을 함께 본다. 128K 입력을 받아도 가운데 근거를 놓칠 수 있어서 실행된다는 사실만으로는 통과가 아니다."],
  [5, "비용", "위치를 바꿔도 계산량과 KV cache는 그대로다", "1절 · 서빙은 따로", "**서빙 비용**은 RoPE scaling으로 줄지 않는다", "RoPE scaling은 위치 표현을 바꾸는 기술이지 attention 계산량이나 KV cache를 줄이는 기술이 아니다. full attention의 계산량은 길이에 따라 빠르게 늘고 KV cache도 길이에 비례해 커지므로 서빙 비용은 별도로 설계한다."],
]) };

export const ROPE_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-rope", ...head("회전 위치", "두 위치의 차이가 내적에 어떻게 반영될까?", [
  ["좌표 쌍", "두 차원씩 묶음"],
  ["회전 mθ", "위치×속도"],
  ["norm 유지", "방향만 바뀜"],
  ["거리 n−m", "내적에 남음"],
  ["주파수 띠", "차원마다 속도"],
], [
  [3, "회전", "두 차원씩 묶어 위치 m만큼 돌린다", "2절 · query와 key", "**회전 mθ**는 길이를 두고 방향만 바꾼다", "head 차원을 좌표 쌍으로 나누고 위치 m의 query와 key를 각 쌍의 frequency θ에 따라 회전 mθ만큼 돌린다. 회전은 벡터의 길이를 바꾸지 않아 content의 norm 유지가 보장된다."],
  [4, "상대 거리", "내적의 회전각은 상대 위치로 정해진다", "2절 · 절대 위치가 사라짐", "두 벡터의 내적에 **거리 n−m**에 따른 회전이 반영된다", "위치 m의 query와 위치 n의 key를 내적하면 한쪽 회전을 되돌리고 다른 쪽을 돌린 결과가 되어 거리 n−m의 회전만 남는다. 절대 위치는 attention score에 나타나지 않는다."],
  [5, "주파수", "차원마다 도는 속도가 다르다", "2절 · 짧은 파장과 긴 파장", "**주파수 띠**마다 가까운 거리와 먼 거리를 나눠 맡는다", "inverse frequency θ를 base의 거듭제곱으로 낮춰 가므로 한 head 안에 짧은 파장과 긴 파장이 함께 생긴다. 이 주파수 띠마다 학습 범위 밖에서 움직이는 방식이 달라서 뒤 절의 방법이 갈린다."],
]) };

export const SCOPE_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-scope", ...head("길이와 각도", "길이를 8배로 늘리면 각도는 어디로 갈까?", [
  ["L=4096", "학습에서 본 길이"],
  ["L′=32768", "배율 s=8"],
  ["i=63", "가장 느린 차원"],
  ["216.8°", "27.1°만 본 차원", "warn"],
  ["메모리·평가", "따로 남는 문제"],
], [
  [3, "두 길이", "본 길이 L과 목표 길이 L′, 느린 차원을 구분한다", "3절 · 배율 s", "배율 **s=8**이 확장 정도를 나타낸다", "checkpoint가 실제로 학습에서 본 최대 길이가 native context length L=4096이고 밀어붙이려는 목표가 L′=32768이다. 배율 s=8이 확장 정도를 나타내며, 이 배율을 가장 느린 차원 i=63이 가장 먼저 느낀다."],
  [4, "느린 차원", "가장 느린 차원은 27.1°에서 216.8°로 간다", "3절 · i=63", "**216.8°**는 한 번도 본 적 없는 각도다", "d=128, base 10000에서 가장 느린 차원 i=63은 4096 동안 27.1°만 돈다. 조정 없이 32768까지 늘리면 216.8°가 되어 학습 때 본 0°에서 27° 범위를 벗어난다."],
  [5, "남는 문제", "위치 확장은 메모리와 평가를 풀지 못한다", "3절 · 세 문제", "**메모리·평가**는 위치 확장과 별개로 남는다", "attention 계산량은 길이의 제곱에 가깝게, KV cache는 길이에 비례해 커진다. 늘어난 길이가 실행된다는 사실과 근거를 찾아 쓰는 능력도 다른 질문이라 메모리·평가는 따로 확인한다."],
]) };

export const ATTEMPTS_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-attempts", ...head("PI와 NTK", "모든 위치를 줄이면 무엇을 잃을까?", [
  ["PI", "m을 m/s로"],
  ["27.1°", "i=63이 돌아옴"],
  ["이웃 차 7.2°", "57.3°에서 좁아짐", "warn"],
  ["NTK-aware", "base를 키움"],
  ["YaRN 출발점", "대역별로 나눔"],
], [
  [3, "압축", "위치를 s로 나누면 먼 곳은 돌아오고 이웃은 좁아진다", "4절 · Position Interpolation", "**PI**는 먼 위치를 되돌리는 대가로 근거리 해상도를 잃는다", "Position Interpolation은 새 위치 m을 m/s로 바꾼다. s=8이면 느린 차원이 216.8°에서 27.1°로 돌아오지만, 가장 빠른 차원에서 이웃한 두 토큰의 각도 차도 57.3°에서 약 7.2°로 좁아진다."],
  [4, "NTK", "위치 대신 base를 키운다", "4절 · NTK-aware scaling", "**NTK-aware**는 고주파를 덜 바꾸고 저주파를 더 늦춘다", "RoPE base를 키워 inverse frequency를 조정한다. d=128, base 10000, s=8이면 b′≈82,685이며 구현마다 static·dynamic convention이 다를 수 있다."],
  [5, "다음 질문", "차원마다 처리를 나누면 어떨까?", "4절 · YaRN의 출발점", "**YaRN 출발점**은 차원의 파장을 기준으로 나누는 것이다", "YaRN은 모든 frequency를 같은 비율로 줄이지도 않고 base 하나로 간접 조절하지도 않는다. 대신 각 차원의 파장이 원래 context에서 얼마나 관찰됐는지로 처리를 나눈다."],
]) };

export const YARN_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-yarn", ...head("대역과 크기", "차원마다 얼마나 줄이고 attention은 어떻게 보정할까?", [
  ["회전 수 r", "L÷파장"],
  ["비율 γ", "β 1과 32로 이음"],
  ["대역별 섞음", "큰 r은 유지"],
  ["logit 보정", "q·k 각 1.21배"],
  ["이중 적용", "라이브러리와 중복", "warn"],
], [
  [3, "대역", "회전 수 r로 비율 γ를 정해 대역별로 섞는다", "5절 · beta_slow=1, beta_fast=32", "**회전 수 r**이 크면 원래 주파수를 두고 작으면 줄인다", "학습 길이 L을 파장으로 나눈 회전 수 r은 그 차원이 pretraining 중 돈 횟수이다. 기본값 β 1과 32에서 r이 1 이하이면 비율 γ=0, 32 이상이면 γ=1이고 사이는 직선으로 이으며, 이 경계는 수학 상수가 아니라 논문에서 검증한 기본값이다."],
  [4, "크기 보정", "query와 key에 각각 1.21배를 곱한다", "5절 · attention scaling", "**logit 보정**은 두 벡터에 곱해 제곱으로 반영된다", "s=8이면 0.1 ln 8+1≈1.21을 query와 key에 곱하므로 logit은 약 1.46배가 된다. 이것이 YaRN의 두 번째 구성 요소이고 frequency 조정만이 전부가 아니다."],
  [5, "중복", "라이브러리가 이미 곱했다면 다시 곱하지 않는다", "5절 · attention_factor", "**이중 적용**은 같은 보정을 두 번 곱하는 일이다", "라이브러리에서는 이 보정을 attention_factor나 내부 mscale로 처리한다. 사용자가 attention score에 같은 값을 다시 곱하면 이중 적용될 수 있다."],
]) };

export const IMPLEMENTATION_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-impl", ...head("설정과 검증", "설정값을 어디서 읽고 무엇으로 채택할까?", [
  ["설정 읽기", "rope_type"],
  ["원래 길이", "32768"],
  ["factor 4", "131072까지"],
  ["중복 적용", "설정을 두 번 넣음", "warn"],
  ["채택 조건", "짧은 입력도 확인"],
], [
  [3, "factor", "원래 길이에 factor를 곱해 목표 길이를 얻는다", "6절 · 32K→128K", "원래 길이 **32768**에 **factor 4**면 131072이다", "배포에서는 rope_type, extension factor, 원래 context length, RoPE base와 rotary dimension을 먼저 읽는다. 원래 32768을 128K로 늘리면 factor는 4이지만 이 숫자는 계산의 출발점일 뿐 품질 보증이 아니다."],
  [4, "중복", "같은 설정을 두 번 넣으면 안 된다", "6절 · model config와 CLI", "**중복 적용**은 model config에 YaRN이 있을 때 override를 다시 넣는 일이다", "library마다 attention factor를 자동 계산하는지, CLI override가 model metadata를 덮는지가 다르다. 그래서 model revision과 runtime version을 함께 고정한다."],
  [5, "채택", "짧은 입력과 서빙 비용까지 비교한다", "6절 · 입력 수용이 아니라 활용", "**채택 조건**은 원래 길이 품질, 여러 위치의 개선, 메모리·지연 예산이다", "고정한 model·tokenizer·runtime에서 원래 context의 품질이 허용 범위 안이어야 한다. 목표 길이의 여러 위치와 task에서 base보다 나아지고 OOM·latency·concurrency 예산을 지킬 때만 채택한다."],
]) };

export const PAPERS_HEAD_SHORT: ShortExplainerSpec = { id: "yre-head-papers", ...head("논문과 문서", "각 근거는 어느 질문에 답하고 어디까지 말할까?", [
  ["RoFormer", "회전으로 상대 위치"],
  ["PI 논문", "위치를 선형 압축"],
  ["YaRN 논문", "대역별 + 크기 보정"],
  ["Transformers", "설정 항목 문서"],
  ["일반화 금지", "범위 밖 미보증", "warn"],
], [
  [3, "세 논문", "회전에서 압축으로, 대역별 조정으로 질문이 바뀐다", "7절 · 앞 세 근거", "**YaRN 논문**은 LLaMA 계열 조건에서 잰 결과다", "RoFormer는 query·key의 좌표 쌍을 회전해 상대 위치를 표현하고, PI 논문은 학습 범위 밖 위치를 선형 압축해 짧게 fine-tuning한다. YaRN 논문은 대역별 interpolation·extrapolation과 attention logit scale 보정을 섞는다."],
  [4, "설정 문서", "library 설정 항목을 확인한다", "7절 · 구현 근거", "**Transformers** 문서는 특정 checkpoint의 품질을 인증하지 않는다", "Transformers 문서는 지원하는 RoPE type과 config schema를 보여 준다. 배포할 때 설치한 version과 model config revision은 따로 고정해야 하고, 다른 runtime의 동일 구현을 보증하는 자료도 아니다."],
  [5, "한계", "각 논문이 답한 실험 범위를 넘겨 읽지 않는다", "7절 · 일반화 금지", "**일반화 금지**는 beta 값과 attention factor가 모든 architecture의 최적값이 아니라는 뜻이다", "RoPE가 학습 길이 밖의 모든 distance를 정확히 extrapolation하는 것은 아니고, PI가 fine-tuning 없이 모든 model에 통하는 것도 아니다. YaRN도 KV memory나 attention FLOP을 줄이지 않는다."],
]) };
