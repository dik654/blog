// 장면 1 overview, 장면 2 case, 장면 3 schema, 장면 4 encode-decode, 장면 5 merkleize, 장면 6 multiproof, 장면 7 implementation, 장면 8 failure-boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림에서 이어받은 "예제의 값"이다. 모든 장면에서 같은 자리와 색을 지킨다.
function view(value: string, boxes: readonly Box[]): ShortDiagram {
  const all: Box[] = [["예제의 값", value, 0, 0], ...boxes];
  const nodes: ShortNode[] = all.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row], tone: i === 0 ? "accent" : "base",
  }));
  const edges = all.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "1부 시간과 상태", "1장 자료 읽기"], origin: { x: 222, y: 99 } },
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: ["n" + (all.length - 1)],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc124",
  tag: "자료의 모양",
  question: "같은 값은 몇 가지 모습일까?",
  scenes: [
    {
      label: "두 결과",
      title: "값 하나가 바이트와 Root가 된다",
      subtitle: "예제의 값 → 값의 표현",
      diagram: view("DemoRecord", [["전송 바이트", "보낼 표현", 1, 0, 0], ["Root", "요약값", 0, 1, 0]]),
      takeaway: "**예제의 값** 하나에서 표현 두 가지가 나온다",
      narration: "같은 값을 보낼 때는 전송 바이트로 쓰고, 가리킬 때는 32바이트 Root로 요약한다.",
      mentions: ["예제의 값", "전송 바이트", "Root"],
    },
    {
      label: "항목",
      title: "예제에는 세 항목이 있다",
      subtitle: "설명용 DemoRecord",
      diagram: view("DemoRecord", [["slot", "1", 1, 0, 0], ["validators", "[10, 20]", 1, 1, 0], ["epoch", "3", 0, 1, 0]]),
      takeaway: "**validators**만 길이가 변할 수 있다",
      narration: "slot은 1, validators는 10과 20, epoch는 3이다. 이 값을 끝까지 따라간다.",
      mentions: ["slot", "validators", "epoch"],
    },
    {
      label: "서식",
      title: "서식이 두 계산의 자리를 정한다",
      subtitle: "schema 하나를 함께 쓴다",
      diagram: view("DemoRecord", [["서식", "순서·폭·한도", 1, 0, 0], ["바이트 자리", "offset", 0, 1, 1], ["Tree 자리", "leaf 순서", 1, 1, 1]]),
      takeaway: "**서식** 하나가 바이트 자리와 Tree 자리를 정한다",
      narration: "field의 순서와 폭, 목록의 한도를 적은 서식을 양쪽이 미리 나눠 가진다.",
      mentions: ["서식", "바이트 자리", "Tree 자리"],
    },
    {
      label: "바이트",
      title: "32바이트 안에 자리를 잡는다",
      subtitle: "고정 16 + 가변 16",
      diagram: view("DemoRecord", [["고정 부분", "16바이트", 1, 0, 0], ["offset", "16", 1, 1, 1], ["가변 부분", "10과 20", 0, 1, 2]]),
      takeaway: "**offset** 16은 가변 내용이 시작되는 자리다",
      narration: "16바이트인 고정 부분에 offset 16을 적고, 그 뒤 가변 부분에 10과 20을 잇는다. 전체는 32바이트다.",
      mentions: ["고정 부분", "offset", "가변 부분"],
    },
    {
      label: "Root",
      title: "field마다 만든 칸을 쌓는다",
      subtitle: "32바이트 조각 → Root",
      diagram: view("DemoRecord", [["slot root", "칸 4", 1, 0, 0], ["목록 root", "길이 2 포함", 1, 1, 0], ["epoch root", "칸 6", 0, 1, 0], ["Root", "9dfd…32cc", 0, 2, 3]]),
      takeaway: "**목록 root**에는 실제 길이 2도 섞인다",
      narration: "slot root, 목록 root, epoch root를 field 순서로 놓고 빈 칸 하나를 채워 Root를 계산한다.",
      mentions: ["slot root", "목록 root", "epoch root", "Root"],
    },
    {
      label: "증명",
      title: "한 항목만 골라 확인한다",
      subtitle: "gindex 5와 옆 칸 두 개",
      diagram: view("DemoRecord", [["validators", "칸 5", 1, 0, 0], ["옆 칸 둘", "64바이트", 1, 1, 1], ["Root", "같은지 비교", 0, 1, 2]]),
      takeaway: "**옆 칸 둘**로 Root를 다시 계산한다",
      narration: "validators가 놓인 칸 5에서 올라가며 옆 칸 둘을 더해 계산한 값이 믿는 Root와 같은지 본다.",
      mentions: ["validators", "옆 칸 둘", "Root"],
    },
    {
      label: "코드",
      title: "규칙과 코드의 판을 고정한다",
      subtitle: "규격 → 생성기 → 실행 코드",
      diagram: view("DemoRecord", [["규격", "v1.6.1", 1, 0, 0], ["생성기", "932cc738", 1, 1, 1], ["Prysm", "v7.3.1", 0, 1, 2]]),
      takeaway: "**Prysm**의 동작은 판본을 함께 적어 말한다",
      narration: "규격은 consensus-specs v1.6.1, 생성기는 methodical-ssz 932cc738, 실행 코드는 Prysm v7.3.1이다.",
      mentions: ["규격", "생성기", "Prysm"],
    },
    {
      label: "범위",
      title: "표현이 맞아도 합의 검증은 남는다",
      subtitle: "값의 표현 → 다음 계층",
      diagram: view("DemoRecord", [["값의 표현", "바이트·Root", 1, 0, 0], ["포함 증명", "field 확인", 1, 1, 1], ["합의 검증", "서명·전이", 0, 1, 2]]),
      takeaway: "**합의 검증**은 SSZ 바깥에서 한다",
      narration: "값의 표현과 포함 증명이 맞아도 그 Root가 chain에서 유효한지는 합의 검증이 따로 판정한다.",
      mentions: ["값의 표현", "포함 증명", "합의 검증"],
    },
    {
      label: "근거",
      title: "규칙과 코드를 나눠 본다",
      subtitle: "표현 규격 · 읽은 코드",
      diagram: view("DemoRecord", [["표현 규격", "표현 규칙", 1, 0, 0], ["읽은 코드", "코드 확인", 1, 1, 0]]),
      takeaway: "**표현 규격**의 규칙을 **읽은 코드**에서 읽었다.",
      narration: "표현 규격은 표현 규칙이고 읽은 코드은 코드 확인 대상이다.",
      mentions: ["표현 규격", "읽은 코드"],
    },
    {
      label: "확인",
      title: "위치와 증명을 읽을 수 있을까?",
      subtitle: "offset 뜻 · 포함 증명",
      diagram: view("DemoRecord", [["offset 뜻", "길이인가?", 1, 0, 0], ["포함 증명", "어디까지?", 1, 1, 0]]),
      takeaway: "**offset 뜻**과 **포함 증명**의 뜻을 다시 묻는다.",
      narration: "offset 뜻을 길이로 읽지 않는 이유와 포함 증명의 범위를 묻는다.",
      mentions: ["offset 뜻", "포함 증명"],
    },
  ],
};
