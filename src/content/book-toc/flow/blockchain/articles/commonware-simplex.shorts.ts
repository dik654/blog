// 장면 1 overview, 장면 2 certificate-path, 장면 3 quorum, 장면 4 certification, 장면 5 journal, 장면 6 failure, 장면 7 evidence, 장면 8 self-check, 장면 9 return-map
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 합의", "3부 구현 대조", "7장 확정 저장"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc144",
  tag: "결정 기록",
  question: "지지표 뒤에 어떤 표가 필요할까?",
  scenes: [
    {
      label: "제안",
      title: "블록 원문은 인덱서에 남는다",
      subtitle: "앞서 저장을 확인한 Random(42)",
      diagram: trace([["블록 원문", "Random(42)"], ["인덱서", "보관 확인"], ["브리지", "해시 전달"], ["Simplex", "해시로 제안"]]),
      takeaway: "**인덱서**가 원문을 저장하면 브리지가 같은 블록을 가리키는 해시를 넘긴다",
      narration: "블록 원문을 인덱서가 보관한다. 브리지가 해시를 가져와 Simplex에 넘긴다. 지금부터 이 해시에 어떤 표가 붙는지 살펴보자.",
      mentions: ["블록 원문", "인덱서", "브리지", "Simplex"],
    },
    {
      label: "지지",
      title: "A와 B에 이어 C도 지지표를 낸다",
      subtitle: "D는 늦는다고 가정한다",
      diagram: trace([["같은 해시", "같은 라운드"], ["A와 B", "지지 2표"], ["C의 서명", "지지 3표"], ["지지 증서", "완성"], ["확정표", "아직 0장"]]),
      takeaway: "**지지 증서**가 있어도 확정표는 따로 모아야 한다",
      narration: "A와 B가 같은 해시에 서명했다. C의 서명으로 지지 증서를 만들지만 지금까지 모은 확정표는 없다.",
      mentions: ["A와 B", "같은 해시", "C의 서명", "지지 증서", "확정표"],
    },
    {
      label: "정족수",
      title: "두 집단에서 B와 C가 겹친다",
      subtitle: "검증자 네 명 중 세 명씩 선택",
      diagram: trace([["첫 집단", "A·B·C"], ["둘째 집단", "B·C·D"], ["공통 서명자", "B와 C"], ["규칙 준수", "최소 1명"]]),
      takeaway: "**공통 서명자** 두 명 중 한 명 이상은 충돌하는 표를 내지 않는다",
      narration: "첫 집단과 둘째 집단을 비교하면 공통 서명자는 B와 C다. 규칙 준수 의무를 어길 수 있는 사람을 한 명으로 제한했으니 한 명 이상은 규칙을 지킨다.",
      mentions: ["첫 집단", "둘째 집단", "공통 서명자"],
    },
    {
      label: "판정",
      title: "A가 받은 승인은 A의 표를 준비하는 데 쓴다",
      subtitle: "같은 라운드와 해시",
      diagram: trace([["지지 증서", "확인"], ["A의 앱", "true"], ["B의 앱", "각자 판정"], ["C의 앱", "각자 판정"]]),
      takeaway: "**A의 앱**이 승인해도 B와 C는 각자 판정을 받아야 한다",
      narration: "지지 증서를 확인한 A의 앱이 true를 돌려준다. B의 앱과 C의 앱도 같은 입력을 받아 각각 판정한다.",
      mentions: ["지지 증서", "A의 앱", "B의 앱", "C의 앱"],
    },
    {
      label: "기록",
      title: "A는 저널을 동기화한 뒤 표를 보낸다",
      subtitle: "확정표 생성 조건을 모두 채운 경우",
      diagram: trace([["A의 판정", "true"], ["확정표", "전송 준비"], ["저널 기록", "결과와 표"], ["동기화", "저장 완료"], ["전파", "표와 보고"]]),
      takeaway: "**동기화**를 마쳐야 재시작할 때 판정을 복원할 수 있다",
      narration: "A의 판정과 확정표를 저널에 남긴다. 동기화를 마치면 전파 단계로 넘어가 다른 검증자에게 표를 보낸다.",
      mentions: ["A의 판정", "확정표", "동기화", "전파"],
    },
    {
      label: "오류",
      title: "결과 채널이 끊기면 판정을 다시 찾는다",
      subtitle: "결과를 받지 못한 별도 예",
      diagram: trace([["판정 대기", "요청을 보냄"], ["채널 오류", "RecvError"], ["저널 확인", "기록 없음"], ["다시 요청", "판정 대기"]]),
      takeaway: "**채널 오류**만으로 거절을 기록하지 않는다",
      narration: "판정 대기 중에 채널 오류가 났다. 재시작하고 저널 확인을 마쳤는데 결과가 없으면 같은 판정을 다시 요청한다.",
      mentions: ["판정 대기", "채널 오류", "저널 확인", "다시 요청"],
    },
    {
      label: "근거",
      title: "코드에서 기록과 알림의 순서를 읽는다",
      subtitle: "Commonware v2026.9.0",
      diagram: trace([["투표 처리", "판정 수신"], ["저널 추가", "결과와 표"], ["동기화", "저장 확인"], ["알림", "notify 호출"]]),
      takeaway: "**알림**에 앞서 저장을 마치는지 소스로 확인한다",
      narration: "투표 처리 코드에서 저널 추가 뒤에 동기화가 끝나는지 확인한다. 알림 호출 위치를 보면 결과가 외부에 알려지는 시점을 알 수 있다.",
      mentions: ["투표 처리", "저널 추가", "동기화", "알림"],
    },
    {
      label: "확인",
      title: "세 표의 이름이 같아야 한데 센다",
      subtitle: "A·B·C가 모두 승인받은 예",
      diagram: trace([["지지표", "3장"], ["판정 결과", "각자 true"], ["저널 기록", "세 명 완료"], ["확정표", "3장"], ["확정 증서", "완성"]]),
      takeaway: "**확정표** 세 장이 모여야 확정 증서가 생긴다",
      narration: "지지표 세 장이 모였다. 세 사람 모두 판정 결과를 받고 저널 기록을 마쳤다. 이어서 보낸 확정표 세 장을 모아 확정 증서를 만든다.",
      mentions: ["지지표", "판정 결과", "저널 기록", "확정표", "확정 증서"],
    },
    {
      label: "확정",
      title: "인덱서는 확정 사실을 따로 기록한다",
      subtitle: "브리지와 저장소로 돌아간다",
      diagram: trace([["확정 증서", "해시 확정"], ["브리지", "확정 전달"], ["인덱서", "별도 기록"], ["클라이언트", "응답 확인 필요"]]),
      takeaway: "**확정 증서**와 클라이언트가 받은 응답을 구분한다",
      narration: "확정 증서가 만들어지면 브리지가 인덱서에 확정 사실을 기록해 달라고 요청한다. 클라이언트가 어떤 응답을 받았는지도 따로 확인한다.",
      mentions: ["확정 증서", "브리지", "인덱서", "클라이언트"],
    },
  ],
};
