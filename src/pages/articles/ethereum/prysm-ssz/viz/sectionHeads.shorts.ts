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

export const CASE: ShortExplainerSpec = {
  id: "ssz-case", tag: "예제", question: "예제의 값에는 무엇이 담겼나?",
  scenes: steps([
    { label: "첫 항목", title: "첫 번째 항목은 slot이다", subtitle: "DemoRecord field 0", add: [["예제의 값", "DemoRecord", 0, 1], ["slot", "값 1", 1, 0, 0]], takeaway: "**예제의 값**의 첫 항목 slot은 1이다", narration: "설명용 type의 값 하나를 고른다. 첫 항목 slot의 type은 uint64다.", mentions: ["예제의 값", "slot"] },
    { label: "목록", title: "두 번째 항목은 길이가 변한다", subtitle: "DemoRecord field 1", add: [["validators", "[10, 20]", 1, 1, 0]], takeaway: "**validators**에는 원소 두 개가 있다", narration: "validators는 최대 네 개까지 담는 uint64 목록이고 지금은 10과 20이 들어 있다.", mentions: ["validators"] },
    { label: "셋째", title: "세 번째 항목까지 놓는다", subtitle: "DemoRecord field 2", add: [["epoch", "값 3", 1, 2, 0]], takeaway: "**epoch**까지 세 항목이 정해진 순서로 놓인다", narration: "epoch의 type은 uint32이고 값은 3이다. 이 세 항목이 뒤의 모든 계산에 그대로 쓰인다.", mentions: ["epoch"] },
  ]),
};

export const SCHEMA: ShortExplainerSpec = {
  id: "ssz-schema", tag: "서식", question: "서식은 어떤 자리를 정할까?",
  scenes: steps([
    { label: "서식", title: "값보다 먼저 서식을 나눠 가진다", subtitle: "순서·폭·한도", add: [["예제의 값", "DemoRecord", 0, 0], ["서식", "순서와 폭", 1, 1, 0]], takeaway: "**서식**은 보내는 쪽과 받는 쪽이 미리 안다", narration: "예제의 값을 읽으려면 field의 순서와 폭, 목록의 한도를 적은 서식이 필요하다.", mentions: ["서식", "예제의 값"] },
    { label: "바이트", title: "서식이 바이트 자리를 정한다", subtitle: "가변 내용의 시작", add: [["바이트 자리", "offset 16", 0, 2, 1]], takeaway: "**바이트 자리**는 고정 폭을 더해 정한다", narration: "slot 8바이트, offset 4바이트, epoch 4바이트를 놓으면 목록 내용은 16에서 시작한다.", mentions: ["바이트 자리", "offset"] },
    { label: "나무", title: "같은 서식이 Tree 자리도 정한다", subtitle: "field 순서대로 leaf", add: [["Tree 자리", "field 순서", 1, 2, 1]], takeaway: "**Tree 자리**에도 field 순서가 그대로 쓰인다", narration: "세 field의 root를 순서대로 leaf에 놓고 목록의 한도 4와 실제 길이 2를 함께 반영한다.", mentions: ["Tree 자리", "field"] },
  ]),
};

export const IMPLEMENTATION: ShortExplainerSpec = {
  id: "ssz-impl", tag: "판본", question: "규칙과 코드는 어디에 있을까?",
  scenes: steps([
    { label: "규격", title: "규칙은 규격 문서가 정한다", subtitle: "consensus-specs v1.6.1", add: [["예제의 값", "DemoRecord", 0, 0], ["규격", "v1.6.1", 1, 1, 0]], takeaway: "**규격**이 type과 표현 규칙의 기준이다", narration: "예제의 값에 적용한 type, encoding, Merkleization 규칙은 consensus-specs v1.6.1을 따른다.", mentions: ["규격", "v1.6.1"] },
    { label: "생성", title: "읽고 쓰는 method는 생성기가 만든다", subtitle: "methodical-ssz", add: [["생성기", "932cc738", 1, 2, 1]], takeaway: "**생성기**의 판은 commit으로 고정돼 있다", narration: "methodical-ssz의 932cc738이 Marshal, Unmarshal, HashTreeRoot method를 만든다.", mentions: ["생성기", "932cc738"] },
    { label: "실행", title: "Prysm은 그 위에서 계산한다", subtitle: "Prysm v7.3.1", add: [["Prysm", "v7.3.1", 0, 2, 2]], takeaway: "**Prysm**의 판까지 함께 적어야 동작을 짚는다", narration: "Prysm v7.3.1의 실행 코드는 목록의 root, SSZ query, proof를 계산하고 protocol에서 사용한다.", mentions: ["Prysm", "v7.3.1"] },
  ]),
};

export const SCOPE: ShortExplainerSpec = {
  id: "ssz-scope", tag: "범위", question: "SSZ를 통과하면 끝일까?",
  scenes: steps([
    { label: "표현", title: "읽기와 root 계산은 표현을 다룬다", subtitle: "바이트 → 값 → 요약", add: [["값 읽기", "서식·길이", 0, 0], ["Root 계산", "32바이트", 1, 1, 0]], takeaway: "**값 읽기**와 요약은 값의 모양을 확인한다", narration: "값 읽기는 서식과 길이를 확인하고, Root 계산은 그 값을 32바이트로 요약한다.", mentions: ["값 읽기", "Root 계산"] },
    { label: "포함", title: "증명은 포함 여부만 답한다", subtitle: "주어진 root 안의 field", add: [["포함 증명", "field 확인", 1, 2, 1]], takeaway: "**포함 증명**은 주어진 root를 기준으로 한다", narration: "포함 증명은 어떤 field가 주어진 root에 들어 있는지를 확인한다.", mentions: ["포함 증명", "root"] },
    { label: "합의", title: "chain에서 유효한지는 다음 계층이 본다", subtitle: "서명·상태 전이·선택", add: [["합의 검증", "서명·전이", 0, 2, 2]], takeaway: "**합의 검증**이 남아 있다", narration: "root를 chain의 사실로 받으려면 signature, state transition, fork choice를 따지는 합의 검증이 더 필요하다.", mentions: ["합의 검증"] },
  ]),
};

export const SOURCE_HEAD: ShortExplainerSpec = {
  id: "bc124-src",
  tag: "근거",
  question: "어디까지 확인한 것일까?",
  scenes: [
    {
      label: "규칙",
      title: "표현의 기준",
      subtitle: "consensus-specs v1.6.1이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "spec v1.6.1", role: "5fa6edcc", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "직렬화", role: "bytes", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "Merkle화", role: "root·증명", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**직렬화**와 root의 규칙은 spec이 정한다.",
      narration: "spec v1.6.1에서 직렬화와 Merkle화 규칙을 확인했다.",
      mentions: ["spec v1.6.1", "직렬화", "Merkle화"],
    },
    {
      label: "구현",
      title: "코드와 생성기",
      subtitle: "속도는 재지 않았다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "Prysm v7.3.1", role: "96d418cd", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "생성 method", role: "methodical-ssz", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "재지 않음", role: "처리량·메모리", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**재지 않음**: 처리량과 메모리는 모른다.",
      narration: "Prysm v7.3.1과 생성 method를 읽었고 처리량은 재지 않음에 속한다.",
      mentions: ["Prysm v7.3.1", "생성 method", "재지 않음"],
    },
    {
      label: "계산",
      title: "예제 값의 출처",
      subtitle: "따로 계산한 값이다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "DemoRecord", role: "32 byte", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "SHA-256", role: "따로 계산", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "production", role: "재지 않음", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**production** 성능은 재지 않았다.",
      narration: "DemoRecord의 SHA-256 root는 따로 계산했고 production 처리량은 모른다.",
      mentions: ["DemoRecord", "SHA-256", "production"],
    },
  ],
};

export const QUIZ_HEAD: ShortExplainerSpec = {
  id: "bc124-check",
  tag: "확인",
  question: "무엇을 다시 설명해야 할까?",
  scenes: [
    {
      label: "위치",
      title: "16은 길이일까?",
      subtitle: "offset은 시작 위치다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "offset 16", role: "시작 위치", tone: "accent" }, { id: "n1", x: C[1], y: R[1], label: "다음 끝", role: "payload 끝", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "list 길이", role: "차이÷원소 폭", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n0"],
      },
      takeaway: "**offset 16**은 길이가 아니다.",
      narration: "offset 16에서 다음 끝까지를 원소 폭으로 나눠 list 길이를 얻는다.",
      mentions: ["offset 16", "다음 끝", "list 길이"],
    },
    {
      label: "증명",
      title: "맞으면 chain의 값일까?",
      subtitle: "proof는 root 안의 포함만 말한다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "proof", role: "root에 포함", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "root 신뢰", role: "별도 검증", tone: "accent" }, { id: "n2", x: C[0], y: R[2], label: "finality", role: "fork choice 뒤", tone: "base" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**root 신뢰**는 proof 밖에서 정한다.",
      narration: "proof가 맞아도 root 신뢰와 finality는 따로 확인한다.",
      mentions: ["proof", "root 신뢰", "finality"],
    },
    {
      label: "좌표",
      title: "왜 gindex 5일까?",
      subtitle: "폭 4의 나무에서 센다.",
      diagram: {
        nodes: [{ id: "n0", x: C[0], y: R[0], label: "field 3개", role: "폭 4", tone: "base" }, { id: "n1", x: C[1], y: R[1], label: "위치 1", role: "0부터 셈", tone: "base" }, { id: "n2", x: C[0], y: R[2], label: "gindex 5", role: "4+1", tone: "accent" }],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**gindex 5**는 4+1이다.",
      narration: "field 3개의 나무 폭은 4이고 위치 1을 더해 gindex 5가 된다.",
      mentions: ["field 3개", "위치 1", "gindex 5"],
    },
  ],
};
