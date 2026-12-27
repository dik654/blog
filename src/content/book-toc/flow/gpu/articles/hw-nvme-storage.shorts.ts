// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 protocol-form-factor, 장면 10 path-budget, 장면 11 thermal-serviceability, 장면 12 release-gate, 장면 13 field-lab
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["1권 서버 구성", "메모리와 저장", "장착 조건"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp06-main", tag: "장착 조건", question: "NVMe SSD가 어디에 맞을까?",
  scenes: [
    {
      label: "지속 쓰기", title: "계속 쓰기에서 속도가 떨어졌다", subtitle: "처음 속도가 끝까지 이어질까?",
      diagram: { ...draw([["실행 중인 값", "저장 요청"], ["짧은 읽기", "처음 10초"], ["계속 쓰기", "8 TB"], ["느린 요청", "지연 증가"]]), zoom },
      takeaway: "느린 요청은 더 오래 걸렸다",
      narration: "처음 10초만 읽은 장치의 속도를 쟀다고 가정한다. 장치가 속도를 낮추면 느린 요청의 지연이 특히 길어질 수 있다.",
      mentions: ["처음 10초", "느린 요청"],
    },
    {
      label: "플래시", title: "A와 B 수정에 새 칸을 쓴다", subtitle: "여섯 칸을 썼는데 왜 여덟 칸일까?",
      diagram: { ...draw([["실행 중인 값", "조각 네 개"], ["첫 기록", "4칸"], ["A와 B 수정", "누적 6칸"], ["C와 D 이동", "누적 8칸"]]), zoom },
      takeaway: "C와 D 이동으로 두 칸을 더 쓴다",
      narration: "첫 기록에서 A부터 D까지 4칸을 쓴다. 예전 묶음을 지우기 전에 C와 D를 옮겨 플래시가 쓴 양은 누적 8칸이 된다.",
      mentions: ["첫 기록", "4칸", "C와 D 이동", "누적 8칸"],
    },
    {
      label: "시간", title: "초당 7 GB로 쓰면 약 19분이다", subtitle: "8 TB를 쓰는 데 얼마나 걸릴까?",
      diagram: { ...draw([["실행 중인 값", "저장할 상태"], ["체크포인트", "8,000 GB"], ["초당 7 GB", "약 19분"], ["초당 3 GB", "약 44분"]]), zoom },
      takeaway: "초당 3 GB로 떨어지면 약 44분이다",
      narration: "십진 단위의 8 TB는 8,000 GB다. 8,000을 3으로 나눈 약 44분에는 파일 관리와 보호용 복사 시간이 빠졌다.",
      mentions: ["8,000 GB", "초당 3 GB", "약 44분"],
    },
    {
      label: "완료", title: "새 위치에 쓰고 주소를 바꾼다", subtitle: "쓰기 완료는 어디까지일까?",
      diagram: { ...draw([["실행 중인 값", "쓰기 명령"], ["제출 대기열", "요청 등록"], ["새 위치", "주소 갱신"], ["보존 확인", "전원 복구 뒤"]]), zoom },
      takeaway: "전원 복구 뒤에도 값을 확인한다",
      narration: "제출 대기열에서 제어기가 명령을 가져간다. 완료 통지를 받았더라도 전원 복구 뒤에 주소표와 데이터가 남는지 따로 본다.",
      mentions: ["제출 대기열", "전원 복구 뒤"],
    },
    {
      label: "내부 정리", title: "추가 기록이 생기면 쓸 양이 늘어난다", subtitle: "짧은 시험으로 놓치는 것은?",
      diagram: { ...draw([["실행 중인 값", "반복 쓰기"], ["남은 공간", "캐시 사용"], ["추가 기록", "기존 값 이동"], ["지속 속도", "온도와 지연"]]), zoom },
      takeaway: "지속 속도와 지연을 따로 잰다",
      narration: "남은 공간과 캐시가 충분하면 처음에는 빠르다. 장시간 쓸 때는 지속 속도와 함께 온도와 지연도 변한다.",
      mentions: ["남은 공간", "지속 속도", "온도와 지연"],
    },
    {
      label: "용어", title: "FTL이 실제 기록 위치를 찾는다", subtitle: "어디에 기록해야 값이 남을까?",
      diagram: { ...draw([["실행 중인 값", "제출 준비"], ["NVMe", "명령과 응답"], ["FTL", "주소 변환"], ["전원 보호", "처리 중 자료"]]), zoom },
      takeaway: "전원 보호가 맡는 구간을 확인한다",
      narration: "NVMe에서는 요청을 제출하고 처리한 결과를 받는다. 전원 보호 기능이 있어도 프로그램이 요구한 보존 조건은 따로 시험한다.",
      mentions: ["NVMe", "전원 보호"],
    },
    {
      label: "장착", title: "E1.S는 두께도 맞아야 한다", subtitle: "같은 명령이면 같은 자리에 꽂을까?",
      diagram: { ...draw([["실행 중인 값", "NVMe SSD"], ["M.2", "내부 모듈"], ["E1.S", "두께 대조"], ["맞는 슬롯", "단자 확인"]]), zoom },
      takeaway: "맞는 슬롯인지 단자까지 대조한다",
      narration: "M.2의 장착 공간과 식힐 통로를 살핀다. 맞는 슬롯을 찾은 뒤 전력과 냉각, 교체 방법도 확인한다.",
      mentions: ["M.2", "맞는 슬롯"],
    },
    {
      label: "구성", title: "임시 공간 2 TiB도 읽고 쓴다", subtitle: "어떤 부하에서 시험할까?",
      diagram: { ...draw([["실행 중인 값", "24시간 작업"], ["원본 자료", "8 TiB"], ["임시 공간", "2 TiB"], ["메타데이터", "임의 입출력"]]), zoom },
      takeaway: "메타데이터는 여러 위치에 접근한다",
      narration: "여기서는 원본 자료 8 TiB를 다루는 작업을 가정한다. 메타데이터의 임의 입출력이 겹칠 때도 지연을 측정한다.",
      mentions: ["원본 자료", "8 TiB", "메타데이터", "임의 입출력"],
    },
    {
      label: "규격", title: "전송 방식은 별도 규격을 따른다", subtitle: "명령이 맞으면 장착할 수 있을까?",
      diagram: { ...draw([["실행 중인 값", "NVMe SSD"], ["기본 규격", "대기열과 명령"], ["전송 방식", "PCIe 등"], ["장착부", "크기와 단자"]]), zoom },
      takeaway: "장착부의 크기와 단자를 맞춘다",
      narration: "기본 규격은 명령 제출과 완료 보고 방식을 정한다. 실제 장착부에서는 기판과 펌웨어의 지원 여부도 확인한다.",
      mentions: ["기본 규격", "장착부", "크기와 단자"],
    },
    {
      label: "공유", title: "네 장치가 16레인을 요구한다", subtitle: "x4 장치 네 개를 함께 읽으면?",
      diagram: { ...draw([["실행 중인 값", "읽기 요청"], ["한 장치", "4레인"], ["네 장치", "16레인 요구"], ["공유 통로", "8레인 한계"]]), zoom },
      takeaway: "공유 통로에서 8레인으로 제한된다",
      narration: "모든 구간이 같은 세대이고 한 장치가 4레인을 쓴다고 가정한다. 공유 통로를 균등하게 나누면 장치마다 2레인 분량이다.",
      mentions: ["한 장치", "4레인", "공유 통로"],
    },
    {
      label: "냉각", title: "팬과 방열판이 열을 빼낸다", subtitle: "열이 오른 뒤에도 빠를까?",
      diagram: { ...draw([["실행 중인 값", "지속 전송"], ["실제 섀시", "이웃 슬롯"], ["팬과 방열판", "열 배출"], ["속도 제한", "온도와 전력"]]), zoom },
      takeaway: "속도 제한이 시작되는지 기록한다",
      narration: "이웃 슬롯에 장치가 꽂히면 공기 흐름이 바뀔 수 있다. 온도와 전력, 전송량을 함께 기록해야 속도 제한과 연결 상태를 구분할 수 있다.",
      mentions: ["이웃 슬롯", "속도 제한", "온도와 전력"],
    },
    {
      label: "안정 상태", title: "평균 지연은 250 µs다", subtitle: "초당 몇 건을 처리할까?",
      diagram: { ...draw([["실행 중인 값", "요청 반복"], ["처리 중", "평균 32개"], ["평균 지연", "250 µs"], ["초당 완료", "128,000건"]]), zoom },
      takeaway: "초당 완료한 요청은 128,000건이다",
      narration: "성능이 안정된 상태에서 평균 32개가 대기하거나 실행 중이다. 32를 0.00025로 나눈 초당 완료 건수로는 지연의 99백분위수를 알 수 없다.",
      mentions: ["평균 32개", "초당 완료", "128,000건"],
    },
    {
      label: "상태", title: "지원 폭은 x4다", subtitle: "속도가 떨어진 원인을 찾으려면?",
      diagram: { ...draw([["실행 중인 값", "검수 기록"], ["장치 온도", "82도"], ["지원 폭", "x4"], ["실제 폭", "x2"]]), zoom },
      takeaway: "실제 폭은 x2로 줄어들었다",
      narration: "느린 사례의 장치 온도와 경고 시간을 본다. 실제 폭과 온도를 확인해 슬롯과 냉각을 점검한다. 매체 오류가 있으면 교체 절차가 우선이다.",
      mentions: ["장치 온도", "실제 폭", "x2"],
    },
  ],
};
