import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(본문 절 전부: distribution, discriminator, objective, boundary). h2 바로 아래, 첫 문단 앞에 둔다.
 * 각 장면에서 새로 쓰는 상자를 더하고, 같은 입력으로 따로 계산하는 항목에서는 화살표가 갈라진다.
 * 값은 모두 본문에 있는 것이다: 배치 32의 z∈ℝ², 32×3×64×64 이미지, 진짜 점수 0.8·가짜 점수 0.2,
 * p_data=0.6·p_g=0.2일 때 D*=0.75, D=0.01에서 로짓 기울기 크기 약 0.01(기존 손실)과 약 0.99(−log D).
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], layout: "chain" | "loss" = "chain"): Omit<ShortExplainerSpec, "id"> {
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
      let links = nodes.slice(1).map((_, i) => [i, i + 1]);
      if (layout === "loss") {
        // 같은 D(G(z))에서 두 손실을 비교한다.
        links = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5]];
      }
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id).map((edge) => ({ ...edge, kind: "payload" })),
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

export const DISTRIBUTION_HEAD_SHORT: ShortExplainerSpec = { id: "gan-head-dist", ...head("표본 분포", "z에서 어떻게 표본의 분포가 생길까?", [
  ["잠재 벡터", "z∈ℝ², 32개"],
  ["만드는 쪽", "같은 함수 G"],
  ["생성 표본", "32×3×64×64"],
  ["표본 분포", "p_g, 확률 없음"],
  ["빠진 것", "밀도·역변환", "warn"],
], [
  [3, "변환", "같은 함수가 z 32개를 이미지 묶음으로 옮긴다", "00절 · 잠재 벡터에서 표본으로", "**만드는 쪽**이 잠재 벡터를 **생성 표본**으로 옮긴다", "잠재 벡터는 쉽게 뽑을 수 있는 2차원 값이고 배치에는 32개가 들어 있다. 만드는 쪽이 같은 함수 G를 모든 z에 적용하면 32×3×64×64 크기의 생성 표본이 나온다."],
  [4, "분포", "옮겨 쌓인 질량이 표본의 분포가 된다", "00절 · 푸시포워드", "옮겨져 쌓인 질량이 **표본 분포**이다", "z의 질량이 같은 함수로 옮겨져 쌓인 결과가 생성 표본의 분포 p_g이다. 이미지마다 확률을 식으로 계산한 값이 아니라 옮기는 과정이 분포를 정한다."],
  [5, "한계", "표본은 얻지만 밀도와 역변환은 따라오지 않는다", "00절 · 만들 수 있는 것과 없는 것", "**빠진 것**은 밀도와 역변환이다", "표본은 만들 수 있어도 정규화된 밀도 p_g(x), 표본에서 z로 되돌아가는 인코더, 가능도는 자동으로 주어지지 않는다."],
]) };

export const DISCRIMINATOR_HEAD_SHORT: ShortExplainerSpec = { id: "gan-head-disc", ...head("점수 비교", "진짜와 가짜를 어떻게 같은 잣대로 비교할까?", [
  ["생성 표본", "G(z), 가짜"],
  ["가려내는 쪽", "진짜와도 비교"],
  ["점수", "0.8 대 0.2"],
  ["이상적 점수", "0.6/(0.6+0.2)"],
  ["확인 한계", "0.5로는 모름", "warn"],
], [
  [3, "점수", "진짜 0.8 대 가짜 0.2면 둘을 쉽게 나눈 것이다", "01절 · 점수 한 쌍", "**가려내는 쪽**이 두 묶음을 **점수**로 나눈다", "가려내는 쪽 D는 한 표본이 지금의 진짜 묶음에서 왔다고 보는 정도를 0과 1 사이 점수로 낸다. 진짜 표본에 0.8, 생성 표본에 0.2를 주면 지금의 D가 두 묶음을 쉽게 나눈 상태이다."],
  [4, "이상값", "밀도가 0.6과 0.2인 x에서 점수는 0.75이다", "01절 · 이상적인 D*의 분수", "**이상적 점수**는 진짜 몫 0.6을 합 0.8로 나눈 0.75이다", "G를 고정하고 D가 충분히 최적화되었다고 가정하면, 같은 x에서 진짜 밀도 p_data=0.6, 생성 밀도 p_g=0.2일 때 D*=0.6/(0.6+0.2)=0.75이다. 분모는 x를 만들 수 있는 두 출처의 전체 질량이다."],
  [5, "한계", "점수 0.5만으로 두 분포가 같다고 하지 못한다", "01절 · 학습이 덜 된 D의 반례", "**확인 한계**: 실제 신경망의 0.5는 두 분포가 같다는 증명이 아니다", "학습이 덜 된 D나 상수를 내는 D도 0.5를 낼 수 있다. 그래서 이상적인 점수에 대한 정리와 유한한 신경망의 점수를 구분하고, 후자를 보정된 밀도비로 읽지 않는다."],
]) };

export const OBJECTIVE_HEAD_SHORT: ShortExplainerSpec = { id: "gan-head-obj", ...head("생성 신호", "점수가 낮을 때 만드는 쪽은 어떻게 신호를 받을까?", [
  ["판별 점수", "D(G(z))=0.01"],
  ["기존 손실", "log(1−D)"],
  ["약한 신호", "기울기 약 0.01"],
  ["−log D", "바꾼 생성 손실"],
  ["G로 전달", "D 가중치는 고정"],
  ["보장 밖", "수렴·범위", "warn"],
], [
  [3, "기존", "생성 표본의 판별 점수가 0.01이면 기존 손실의 신호는 약하다", "02절 · log(1−D)", "**기존 손실**은 D=0.01에서 **약한 신호**만 남긴다", "판별 점수 D가 0.01이면 판별기는 생성 표본이 진짜일 가능성을 낮게 본다. 이때 log(1−D)를 줄이는 기존 손실은 로짓 기울기 크기가 약 0.01이라 신호가 거의 없다."],
  [4, "바꾼 손실", "−log D로 바꾸면 같은 점에서 신호가 강하다", "02절 · −log D(G(z))", "**−log D**의 로짓 기울기 크기는 같은 점에서 약 0.99다", "생성 손실을 가짜 표본의 진짜 점수를 높이는 −log D(G(z))로 바꾸면 같은 D=0.01에서 로짓 기울기 크기가 약 0.99이다. 낮은 점수에 큰 비용을 주므로 초기 신호가 강하다."],
  [5, "전달", "신호는 가려내는 쪽을 지나 만드는 쪽으로 돌아간다", "02절 · 가중치는 고정, 입력 기울기는 통과", "**G로 전달**할 때 D의 가중치는 고정하고 입력 기울기는 통과시킨다", "만드는 쪽을 고치는 단계에서는 판별기의 가중치를 고정한다. 그래도 입력에 대한 기울기는 통과하므로 신호가 판별기를 지나 G의 매개변수까지 닿는다."],
  [6, "한계", "한 번의 기울기가 강해도 수렴은 보장하지 않는다", "02절 · 보장 밖", "**보장 밖**은 수렴과 mode를 덮는 정도이다", "한 번의 갱신에서 기울기가 나아진다는 것이지 전역 수렴이나 mode를 다 덮는 정도가 보장되는 것은 아니다. 다음 글은 이 신호가 두 optimizer 사이를 오가는 과정을 다룬다."],
], "loss") };

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "gan-head-bound", ...head("얻는 것과 못 얻는 것", "표본 계약 말고 무엇을 아직 얻지 못했을까?", [
  ["잠재 벡터", "배치 32의 z"],
  ["만드는 쪽", "정방향 한 번"],
  ["빠른 생성", "얻는 것"],
  ["가능도", "얻지 못함", "warn"],
  ["z 역추적", "얻지 못함", "warn"],
  ["수렴·범위", "판단 못 함", "warn"],
], [
  [3, "얻는 것", "z에서 데이터 표본으로 가는 빠른 정방향 경로를 얻는다", "03절 · 얻는 것", "**빠른 생성**이 얻은 것이다", "잠재 벡터를 만드는 쪽에 한 번 통과시키면 데이터 표본이 나온다. 반복 계산이나 마르코프 체인이 필요 없는 정방향 경로가 이 글에서 얻은 계약이다."],
  [4, "가능도", "정확한 가능도는 자동으로 얻지 못한다", "03절 · 밀도 계약", "**가능도**는 자동으로 주어지지 않는다", "잠재 차원이 작거나 여러 z가 같은 표본이 되는 사상이면 일반적인 변수 변환으로 밀도를 구하기 어렵다. 그래도 표본을 뽑는 일은 여전히 가능하다."],
  [5, "역추적", "표본에서 z를 찾는 역변환도 보장되지 않는다", "03절 · 역변환 계약", "**z 역추적**은 자동으로 되지 않는다", "기본 GAN에는 표본에서 z로 돌아가는 인코더가 없어서 임의의 표본에 대응하는 잠재 코드를 알 수 없다."],
  [6, "판단", "학습이 수렴했는지와 mode를 덮는지는 별도로 확인한다", "03절 · 수렴 계약", "**수렴·범위**는 아직 판단하지 못한다", "학습이 수렴했는지와 목표 mode를 다 덮는지는 이 글만으로 판단하지 못한다. 다음 글이 두 신경망을 번갈아 갱신하는 절차와 실패 진단으로 이어서 다룬다."],
]) };
