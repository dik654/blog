import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(axes, serving, evidence). overview는 AxisViz, configuration은 LayerStackViz가 h2 바로 아래에 있다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: MLA 24층, token 하나당 27KiB, 1M 문맥 27GiB, KDA state 약 414MiB, 가중치 1,561GB, TP16과 DCP16, 약 2.5×.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], layout: "chain" | "axes" | "memory" = "chain"): Omit<ShortExplainerSpec, "id"> {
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
      if (layout === "axes") {
        // 마지막 칸은 세 질문의 요약이다.
        links = [[0, 1], [0, 2], [0, 3]];
        if (nodes[4]) nodes[4].x = (C[0] + C[1]) / 2;
      } else if (layout === "memory") {
        // 가중치는 요청과 별도로 둔다. 배치할 때 두 종류의 기록을 각각 나눈다.
        nodes[2].x = C[0];
        if (nodes[3]) nodes[3].y = R[2];
        if (nodes[4]) nodes[4] = { ...nodes[4], x: C[1], y: R[1] };
        links = [[0, 1], [0, 2], [1, 4], [2, 4]];
      }
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges
          .filter(({ to }) => layout === "axes" || to === nodes[use - 1].id || (layout === "memory" && use === 3))
          .map((edge) => ({ ...edge, kind: "payload" })),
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

export const AXES_HEAD_SHORT: ShortExplainerSpec = { id: "k3-head-axes", ...head("세 축의 질문", "한 토큰이 지나는 세 방향에 각각 어떤 질문을 던질까?", [
  ["토큰 하나", "질문의 입력"],
  ["과거 축", "저장 대 압축"],
  ["층 축", "직전 대 선택"],
  ["전문가 축", "전체 폭 대 축소"],
  ["전체 구조", "세 축을 함께 봄"],
], [
  [3, "과거와 층", "과거 축과 층 축에 각각 질문 하나를 던진다", "1절 · sequence와 depth", "**과거 축**은 저장할까 압축할까, **층 축**은 직전 층만 받을까 골라 읽을까를 묻는다", "토큰 하나가 과거 토큰을 읽는 방향이 과거 축이다. 이 축은 과거 token 전체를 저장할지 고정 state로 압축할지를 묻고, 이전 층을 읽는 층 축은 현재 layer가 직전 layer만 받을지 이전 block을 골라 읽을지를 묻는다."],
  [4, "전문가", "전문가 계산을 full width로 할지 routed path만 줄일지 묻는다", "1절 · latent MoE", "**전문가 축**에서는 계산 폭을 어떻게 정할지 묻는다", "expert를 고르는 방향이 전문가 축이다. 전문가 계산을 full width로 할지, routed path만 줄일지를 묻고 latent MoE 글이 답한다. 과거를 보는 범위와 전문가가 계산하는 폭은 따로 정한다."],
  [5, "조합", "세 질문을 합치면 토큰이 지나는 구조가 보인다", "1절 · 과거와 층, 전문가", "**전체 구조**를 읽을 때는 세 축의 역할을 구분한다", "한 토큰에서 세 질문을 던진다. 과거 축은 어떤 기록을 읽을지, 층 축은 어느 층의 정보를 받을지, 전문가 축은 어떤 폭으로 계산할지를 다룬다."],
], "axes") };

export const SERVING_HEAD_SHORT: ShortExplainerSpec = { id: "k3-head-serving", ...head("서빙 메모리", "길이에 따라 커지는 몫과 고정인 몫을 어떻게 나눠 셀까?", [
  ["요청 하나", "1M token 문맥"],
  ["MLA KV", "토큰당 27KiB"],
  ["KDA state", "요청당 약 414MiB"],
  ["가중치", "저장 크기 1,561GB"],
  ["rank 배치", "TP 복제·DCP 분할"],
], [
  [3, "두 몫", "문맥 길이에 비례하는 몫은 MLA KV뿐이고 KDA state는 고정이다", "3절 · 길이에 따른 몫", "길이에 **비례하는** 몫과 요청마다 **고정인** 몫을 따로 센다", "요청 하나가 최대 문맥 1,048,576토큰을 채울 때 MLA 24층의 MLA KV는 토큰당 27KiB씩 총 27GiB다. KDA 69층의 KDA state는 token이 늘어도 커지지 않는 request당 몫이며 약 414MiB다. 두 값은 MLA KV를 BF16, KDA state를 float32로 가정한 계산이다."],
  [4, "가중치", "장비 수는 가중치가 먼저 정한다", "3절 · 디스크 기준 크기", "**가중치**는 길이와 무관하게 먼저 자리를 차지한다", "공식 MXFP4 체크포인트의 가중치 저장 크기는 1,561GB라서 GPU 8장(768GB)에는 들어가지 않는다. 이 크기는 디스크 기준이라 실제 VRAM 상주량과 조금 다를 수 있다."],
  [5, "rank", "TP만 쓰면 MLA KV가 복제되고 DCP를 켜면 token으로 나뉜다", "3절 · 16장에 놓기", "**TP와 DCP**가 rank마다의 MLA KV 몫을 바꾼다", "rank 배치에서 MLA cache는 KV head 1개로 등록되어 TP16이면 rank마다 같은 27GiB가 복제된다. DCP16을 켜면 token을 16장에 나눠 rank마다 약 1.7GiB가 되고, KDA state는 head를 TP로 나눈다."],
], "memory") };

export const EVIDENCE_HEAD_SHORT: ShortExplainerSpec = { id: "k3-head-evidence", ...head("근거의 층", "같은 숫자도 어떤 근거 층에서 나왔는지 어떻게 가를까?", [
  ["근거 층", "다섯 층으로 나눔"],
  ["구성 사실", "공식 config"],
  ["부품 실험", "제한된 비교"],
  ["통합 결과", "약 2.5× 보고"],
  ["단독 귀속", "KDA만의 2.5× 아님", "warn"],
], [
  [3, "구성", "공식 config는 재현 사실이고 부품 실험은 제한된 비교다", "4절 · 첫째와 둘째 층", "**구성 사실**은 다시 확인하고 **부품 실험**은 제한해 읽는다", "근거 층은 공식 config에서 benchmark까지 나뉜다. 첫째 층인 구성 사실은 공개 config로 다시 확인할 수 있고, 작은 model의 부품 실험은 제한된 비교로만 읽는다."],
  [4, "통합", "2.5×는 architecture·data·training을 합친 전체 결과다", "4절 · 셋째 층", "**통합 결과**는 부품 하나의 효과가 아니다", "K3는 같은 loss에 약 2.5× 적은 compute를 보고했다. 이 통합 결과는 architecture, data, training을 합친 값이고 부품 하나를 따로 잰 값이 아니다."],
  [5, "귀속", "2.5×를 KDA 단독 속도 향상으로 바꾸지 않는다", "4절 · 경계", "약 2.5×를 **단독 귀속**하지 않는다", "통합 결과를 KDA 단독 2.5× 속도 향상으로 옮기는 단독 귀속은 근거 층을 섞는다. 읽을 때는 공식 config, 방법, ablation, 통합 scaling, benchmark를 층별로 따로 둔다."],
]) };
