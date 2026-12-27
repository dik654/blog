// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/classical-india-pramana-self-and-liberation(3권 1장 1.3).
 * 장 그림(ph-judgment)의 "앎의 경로" 칸(66,99)을 확대한다. 앞에서 받는 것은 "시장 소식 네 건", 넘기는 것은 "중복된 출처 여부"다.
 * 주인공 "주장 한 줄"(왼쪽 위)의 둘째 줄은 절마다 지금 따질 주장이며 결론이 아니다. 시장 기록과 원자료 되풀이는 글의 가정이다.
 */
const ZOOM = { path: ["3권 철학사", "고대의 판단", "앎의 경로"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [[C[1], R[0]], [C[1], R[1]], [C[0], R[1]]] as const;

/** 주장에서 시작해 오른쪽 → 아래 → 왼쪽으로 한 칸씩 따라가는 배치. */
function path(claim: string, boxes: readonly (readonly [label: string, role: string])[]) {
  const nodes: ShortNode[] = [
    { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
    ...boxes.map(([label, role], i): ShortNode => ({ id: `n${i}`, label, role, x: SLOTS[i][0], y: SLOTS[i][1] })),
  ];
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to], zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-pramana",
  tag: "앎의 경로",
  question: "무엇이 지식이 될까?",
  scenes: [
    {
      label: "첫 문장",
      title: "‘내일 시장이 열린다’를 본다",
      subtitle: "1절 · (가정) 강 건너 시장",
      diagram: path("내일 시장 열림", [["네 기록", "같은 결론"], ["프라마나", "지식의 통로"]]),
      takeaway: "**네 기록**이 같아 보여도 **프라마나**를 물어야 한다",
      narration: "주장 한 줄은 내일 시장이 열린다는 것이다. 네 기록이 같은 결론을 가리킬 수 있어도 어느 것을 프라마나로 셀지는 따로 묻는다.",
      mentions: ["주장 한 줄", "네 기록", "프라마나"],
    },
    {
      label: "네 구분",
      title: "본 것에서 삶의 목표까지",
      subtitle: "2절 · 통로와 검사",
      diagram: path("상인 말 믿을까", [["인식 사건", "보고 듣기"], ["오류 검사", "착각·거짓말"], ["삶의 목표", "학파마다 다름"]]),
      takeaway: "**인식 사건**은 **오류 검사**를 거치고 목표와 이어진다",
      narration: "인식 사건이 일어나면 통로를 묻고 오류 검사를 한다. 그 지식이 향하는 삶의 목표는 학파마다 다르다.",
      mentions: ["인식 사건", "오류 검사", "삶의 목표"],
    },
    {
      label: "넷과 둘",
      title: "같은 장부를 다르게 센다",
      subtitle: "3절 · (가정) 기록 네 건",
      diagram: path("근거가 넷인가", [["장부", "기록 4건"], ["나이야", "통로 4"], ["불교 인식론", "중심 통로 2"]]),
      takeaway: "**장부**는 넷이어도 학파의 통로 수는 다르다",
      narration: "설명용 장부의 기록은 네 건이다. 나이야는 네 통로로 나누고, 불교 인식론의 한 흐름은 두 통로를 중심에 둔다.",
      mentions: ["장부", "나이야", "불교 인식론"],
    },
    {
      label: "논쟁망",
      title: "서로 반박하며 정교해진다",
      subtitle: "4절 · 존재론의 차이",
      diagram: path("목록이면 충분?", [["불교", "무아·순간 존재"], ["상대 학파", "자아·보편자"], ["다른 설명", "수행 목표도"]]),
      takeaway: "**불교**와 **상대 학파**는 전제부터 달랐다",
      narration: "불교는 무아와 순간적 존재를 말했고 상대 학파는 지속하는 자아와 보편자를 인정했다. 그래서 다른 설명이 나왔다.",
      mentions: ["불교", "상대 학파", "다른 설명"],
    },
    {
      label: "착각",
      title: "직접 봤어도 검사한다",
      subtitle: "5절 · 밧줄과 뱀",
      diagram: path("직접 보면 끝?", [["직접 본 것", "어긋날 수 있음"], ["들은 말", "화자·전달"], ["수정 절차", "틀리면 고침"]]),
      takeaway: "**직접 본 것**도 **들은 말**도 검사에서 빠지지 않는다",
      narration: "직접 본 것은 밧줄을 뱀으로 보듯 어긋날 수 있고, 들은 말은 화자와 전달을 살핀다. 오류에는 수정 절차를 둔다.",
      mentions: ["직접 본 것", "들은 말", "수정 절차"],
    },
    {
      label: "이름",
      title: "넷과 둘의 문헌 근거",
      subtitle: "6절 · 1.1.3과 1.2ab",
      diagram: path("통로는 몇인가", [["니야야 수트라", "네 통로"], ["디그나가", "두 통로"], ["산스크리트본", "2005년 미발견"]]),
      takeaway: "**니야야 수트라**는 넷, **디그나가**는 둘을 적는다",
      narration: "니야야 수트라 1.1.3은 네 통로를, 디그나가의 저작은 두 통로를 적는다. 뒤의 산스크리트본은 2005년 기준 발견되지 않아 재구성본으로 확인했다.",
      mentions: ["니야야 수트라", "디그나가", "산스크리트본"],
    },
    {
      label: "독립성",
      title: "같은 원자료라면",
      subtitle: "7절 · (가정) 되풀이",
      diagram: path("네 배 확실한가", [["같은 원자료", "네 번 되풀이"], ["증거의 힘", "네 배 아님"], ["사후 확인", "오류 기록"]]),
      takeaway: "**같은 원자료**의 되풀이는 **증거의 힘**을 네 배로 만들지 않는다",
      narration: "네 가지 소식이 같은 원자료를 되풀이했다면 증거의 힘이 네 배가 된 것은 아니다. 시장에 다녀와 사후 확인으로 오류를 적는다.",
      mentions: ["같은 원자료", "증거의 힘", "사후 확인"],
    },
    {
      label: "긴 시간",
      title: "공통점은 합의가 아니다",
      subtitle: "8절 · Stanford 개관",
      diagram: path("모두 합의했나", [["Stanford 개관", "거의 20세기"], ["공통 관심", "지식의 출처"], ["남은 차이", "증언·해탈 등"]]),
      takeaway: "**공통 관심**이 있어도 **남은 차이**가 있다",
      narration: "Stanford 개관은 거의 스무 세기의 논쟁을 말한다. 지식의 출처라는 공통 관심 옆에 증언의 권위와 해탈을 둘러싼 남은 차이가 있다.",
      mentions: ["Stanford 개관", "공통 관심", "남은 차이"],
    },
    {
      label: "시기",
      title: "초기와 후대를 나눠 읽는다",
      subtitle: "9절 · 수백 년의 거리",
      diagram: path("초기와 같은가", [["초기 경전", "무상·무아"], ["후대 논리", "수백 년 뒤"], ["시간순 읽기", "섞지 않기"]]),
      takeaway: "**초기 경전**과 **후대 논리**를 한 문장으로 묶지 않는다",
      narration: "초기 경전의 무상·무아 설명과 수백 년 뒤의 후대 논리는 이어지면서도 다르므로 시간순 읽기가 필요하다.",
      mentions: ["초기 경전", "후대 논리", "시간순 읽기"],
    },
    {
      label: "남는 것",
      title: "목록 밖의 전승",
      subtitle: "10절 · 언어와 번역",
      diagram: path("학파 목록이면?", [["여러 언어", "지역의 전승"], ["후대 분류", "일부만 보임"], ["이 글", "입구까지"]]),
      takeaway: "**후대 분류** 밖에도 **여러 언어**의 논쟁이 있다",
      narration: "여러 언어와 지역의 전승이 있어 후대 분류만으로는 다 보이지 않는다. 이 글은 지식 통로 논쟁의 입구까지다.",
      mentions: ["후대 분류", "여러 언어", "이 글"],
    },
  ],
};
