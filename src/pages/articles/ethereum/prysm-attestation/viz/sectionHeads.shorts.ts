// prysm-attestation 절 머리 그림. #attestation-creation, #aggregation, #pool-inclusion 순서.
// validator 17·slot 352·B352·J10→T11·bit {1,4,7}/{4,8}은 본문이 설명용으로 둔 값이다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  add: readonly Box[];
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

// 장면마다 상자를 더한다. from은 앞서 놓은 상자의 번호이고, 그 상자에서 선을 잇는다.
function steps(list: readonly Step[]): ShortScene[] {
  const boxes: Box[] = [];
  return list.map(({ add, ...scene }) => {
    const first = boxes.length;
    boxes.push(...add);
    const nodes = boxes.map(([label, role, column, row], i): ShortNode => ({
      id: "n" + i, label, role, x: C[column], y: R[row],
      tone: i === 0 ? "accent" : i >= first ? "store" : "base",
    }));
    const edges = boxes.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
    return { ...scene, diagram: { nodes, edges, highlight: nodes.slice(first).map((node) => node.id) } };
  });
}

export const SIGN_FLOW: ShortExplainerSpec = {
  id: "att-sign", tag: "서명", question: "표 한 장은 어떻게 만들까?",
  scenes: steps([
    { label: "임무", title: "먼저 맡은 임무를 확인한다", subtitle: "validator 17 · slot 352", add: [["맡은 임무", "slot 352", 0, 0], ["committee 2", "position 17", 0, 1, 0]], takeaway: "**맡은 임무**가 있어야 표를 만든다", narration: "validator 17은 slot 352, committee 2, position 17이라는 임무를 받는다.", mentions: ["맡은 임무", "slot 352", "committee 2", "position 17"] },
    { label: "관찰", title: "그때 본 블록을 적는다", subtitle: "head와 두 checkpoint", add: [["내가 본 블록", "B352", 1, 1, 1], ["두 지점", "J10→T11", 1, 2, 2]], takeaway: "**내가 본 블록**과 두 지점이 투표 내용이 된다", narration: "head는 B352이고, checkpoint는 J10에서 T11로 향한다.", mentions: ["내가 본 블록", "두 지점", "B352", "J10", "T11"] },
    { label: "확인", title: "과거 서명과 부딪치지 않는지 본다", subtitle: "slashing protection", add: [["충돌 확인", "제출 전", 0, 2, 3]], takeaway: "**충돌 확인**을 통과해야 표를 내보낸다", narration: "같은 key가 앞서 서명한 기록과 부딪치는 표는 내보내지 않는다.", mentions: ["충돌 확인"] },
    { label: "제출", title: "서명한 표를 노드에 넘긴다", subtitle: "BLS signature", add: [["서명한 표", "beacon node", 0, 3, 4]], takeaway: "**서명한 표**는 beacon node에 제출한다", narration: "BLS 서명이 붙은 표를 beacon node에 제출한다. 아직 블록에 실린 것은 아니다.", mentions: ["서명한 표", "beacon node"] },
  ]),
};

export const AGG_FLOW: ShortExplainerSpec = {
  id: "att-agg", tag: "집계", question: "표는 어디에서 모일까?",
  scenes: steps([
    { label: "통로", title: "표는 정해진 통로로 간다", subtitle: "committee 2 → subnet 2", add: [["서명한 표", "committee 2", 0, 0], ["subnet 2", "전파 통로", 0, 1, 0]], takeaway: "**subnet 2**가 이 표의 전파 통로다", narration: "slot 352의 committee 2에서 서명한 표는 64개 통로 가운데 subnet 2로 간다.", mentions: ["서명한 표", "subnet 2", "committee 2"] },
    { label: "선정", title: "몇 명이 표를 모으는 일을 맡는다", subtitle: "selection proof 추첨", add: [["집계 담당", "추첨으로 선정", 1, 1, 1]], takeaway: "**집계 담당**은 서명 hash로 추첨한다", narration: "집계 담당(aggregator)은 selection proof의 hash로 뽑는다. 목표는 committee마다 평균 16명이다.", mentions: ["집계 담당"] },
    { label: "합치기", title: "같은 내용의 표만 합친다", subtitle: "bit와 서명", add: [["모인 표", "bit와 서명", 1, 2, 2]], takeaway: "**모인 표**는 같은 AttestationData끼리만 만든다", narration: "투표 내용이 같은 표의 참여 bit와 BLS 서명을 합치면 모인 표 하나가 된다.", mentions: ["모인 표", "bit", "서명"] },
    { label: "방송", title: "모인 표를 다시 널리 보낸다", subtitle: "aggregate and proof", add: [["공용 topic", "전체 방송", 0, 2, 3]], takeaway: "**공용 topic**으로 집계 결과를 내보낸다", narration: "집계 담당은 자격 증명을 붙인 집계 결과를 공용 topic으로 방송한다.", mentions: ["공용 topic", "집계 담당"] },
  ]),
};

export const POOL_FLOW: ShortExplainerSpec = {
  id: "att-pool", tag: "포함", question: "모인 표는 언제 쓰일까?",
  scenes: steps([
    { label: "보관", title: "모인 표를 pool에 둔다", subtitle: "A의 bit 1·4·7", add: [["모인 표 A", "bit 1·4·7", 0, 0], ["후보 pool", "포함 대기", 0, 1, 0]], takeaway: "**후보 pool**에 있어도 아직 블록 밖이다", narration: "모인 표 A는 위치 1, 4, 7의 서명을 담고 후보 pool에서 기다린다.", mentions: ["모인 표 A", "후보 pool"] },
    { label: "겹침", title: "4가 겹치면 그대로 더하지 않는다", subtitle: "B의 bit 4·8", add: [["모인 표 B", "bit 4·8", 1, 0]], takeaway: "**모인 표 B**의 4는 A와 겹친다", narration: "모인 표 B는 새 위치 8을 담지만 4가 A와 겹친다. 두 서명을 더하면 4가 두 번 계산된다.", mentions: ["모인 표 B", "4", "8"] },
    { label: "선택", title: "제안자가 상한 안에서 고른다", subtitle: "새 참여자와 적시성", add: [["제안자", "후보 선택", 0, 2, 1]], takeaway: "**제안자**가 골라야 블록에 실린다", narration: "블록 제안자는 현재 fork의 상한 안에서 새 참여자를 더 덮고 제때인 후보를 고른다.", mentions: ["제안자"] },
    { label: "포함", title: "블록에 실려 합의의 입력이 된다", subtitle: "off-chain → 블록 본문", add: [["블록 본문", "합의 입력", 1, 2, 3]], takeaway: "**블록 본문**에 실린 표가 state를 바꾼다", narration: "블록 본문에 포함된 표는 상태 전이의 입력이 된다.", mentions: ["블록 본문"] },
  ]),
};
