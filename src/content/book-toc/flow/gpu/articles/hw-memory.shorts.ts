// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 ddr, 장면 10 ecc, 장면 11 rdimm, 장면 12 field-lab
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

const zoom = { path: ["1권 서버 구성", "메모리와 저장", "메모리"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp05-main", tag: "메모리", question: "실행 중인 값은 어디에 담을까?",
  scenes: [
    {
      label: "오류", title: "한 채널에서 오류가 반복됐다", subtitle: "2 TB를 꽂아도 왜 멈췄을까?",
      diagram: { ...draw([["실행 중인 값", "서버 부팅"], ["모듈 혼용", "합계 2 TB"], ["한 채널", "정정 반복"], ["교체 지연", "작업 중단"]]), zoom },
      takeaway: "교체 지연 뒤에 작업이 멈췄다",
      narration: "서로 다른 구성의 모듈로 2 TB를 맞춰 부팅했다고 가정한다. 교체 지연 끝에 고칠 수 없는 오류가 났다.",
      mentions: ["교체 지연"],
    },
    {
      label: "읽기", title: "채널과 모듈을 거쳐 값을 읽는다", subtitle: "주소를 받은 뒤 무슨 일이 생길까?",
      diagram: { ...draw([["실행 중인 값", "읽기 요청"], ["메모리 제어기", "주소 분산"], ["채널과 모듈", "데이터 읽기"], ["오류 검사", "위치 기록"]]), zoom },
      takeaway: "오류 검사 기록을 위치와 연결한다",
      narration: "메모리 제어기는 주소를 보고 어느 통로를 쓸지 정한다. 오류 검사에서 값을 바로잡았을 때도 시각과 위치를 기록한다.",
      mentions: ["메모리 제어기", "오류 검사"],
    },
    {
      label: "배치", title: "빈 채널의 모듈 두 개를 옮긴다", subtitle: "16개를 8채널에 어떻게 꽂을까?",
      diagram: { ...draw([["실행 중인 값", "모듈 16개"], ["균등 배치", "8채널"], ["빈 채널", "두 곳에 3개"], ["사용 채널", "7개"]]), zoom },
      takeaway: "사용 채널은 7개로 줄어든다",
      narration: "모듈 16개를 8채널에 둘씩 꽂는다. 총용량은 같아도 사용 채널이 줄어든다. 실제로 가능한 배치는 장비 문서로 확인한다.",
      mentions: ["모듈 16개", "8채널", "사용 채널", "7개"],
    },
    {
      label: "점검", title: "검사 결과에 따라 조치를 나눈다", subtitle: "오류가 나면 어디까지 살필까?",
      diagram: { ...draw([["실행 중인 값", "주소 요청"], ["채널 배치", "요청 전달"], ["검사 결과", "정정 여부"], ["격리와 교체", "재시험"]]), zoom },
      takeaway: "격리와 교체 뒤에 같은 작업을 돌린다",
      narration: "채널 배치와 주소를 함께 확인한다. 문제가 난 범위를 분리하고 부품을 바꾼 뒤 재시험한다.",
      mentions: ["채널 배치", "격리와 교체", "재시험"],
    },
    {
      label: "추세", title: "같은 위치에서 되풀이될 수 있다", subtitle: "고친 오류도 기록해야 할까?",
      diagram: { ...draw([["실행 중인 값", "읽기 완료"], ["첫 오류", "값 복구"], ["같은 위치", "반복 발생"], ["교체 기준", "추세 대조"]]), zoom },
      takeaway: "제조사의 교체 기준과 대조한다",
      narration: "값 복구에 성공했어도 부품 상태는 더 봐야 한다. 오류가 늘어나는 속도와 반복된 자리를 교체 기준에 비춰 본다.",
      mentions: ["값 복구", "교체 기준"],
    },
    {
      label: "구성", title: "RDIMM에서 명령을 다시 보낸다", subtitle: "통로와 모듈은 무엇이 다를까?",
      diagram: { ...draw([["실행 중인 값", "데이터 이동"], ["메모리 채널", "독립 통로"], ["RDIMM", "신호 전달"], ["ECC", "오류 정정"]]), zoom },
      takeaway: "ECC가 다루는 오류에는 한계가 있다",
      narration: "메모리 채널은 DRAM에 병렬로 접근하는 통로다. ECC가 여러 비트나 칩 전체의 오류를 모두 고쳐 주지는 않는다.",
      mentions: ["메모리 채널", "ECC"],
    },
    {
      label: "합계", title: "운영체제와 캐시를 더한다", subtitle: "동시 작업까지 더하면 얼마일까?",
      diagram: { ...draw([["실행 중인 값", "최대 RSS"], ["주요 작업", "180 GiB"], ["운영체제", "24 GiB"], ["동시 작업", "32 GiB"], ["현재 합계", "236 GiB"]]), zoom },
      takeaway: "현재 합계는 236 GiB다",
      narration: "프로세스가 메모리에 올린 데이터의 최댓값이 180 GiB인 예다. 180에 24와 32를 더하면 236 GiB다.",
      mentions: ["180 GiB", "현재 합계", "236 GiB"],
    },
    {
      label: "여유", title: "추가 공간 47.2 GiB가 필요하다", subtitle: "256 GiB면 충분할까?",
      diagram: { ...draw([["실행 중인 값", "236 GiB"], ["성장 여유", "20%"], ["추가 공간", "47.2 GiB"], ["필요 용량", "283.2 GiB"]]), zoom },
      takeaway: "필요 용량이 256 GiB를 넘는다",
      narration: "지금 필요한 236 GiB에 성장 여유를 더한다. 236에 47.2를 더한 283.2 GiB를 확보하거나 동시 실행 수를 제한한다.",
      mentions: ["236 GiB", "성장 여유", "필요 용량", "283.2 GiB"],
    },
    {
      label: "전송률", title: "한 통로에서 최대 51.2 GB/s다", subtitle: "8채널의 이론 대역폭은?",
      diagram: { ...draw([["실행 중인 값", "DDR5-6400"], ["데이터 폭", "64비트"], ["한 통로", "51.2 GB/s"], ["여덟 통로", "409.6 GB/s"]]), zoom },
      takeaway: "여덟 통로의 상한은 409.6 GB/s다",
      narration: "두 하위 통로가 32비트씩 맡아 데이터 폭은 합계 64비트다. 51.2에 8을 곱한 409.6 GB/s에는 대기 시간이 빠져 있다.",
      mentions: ["데이터 폭", "64비트", "여덟 통로", "409.6 GB/s"],
    },
    {
      label: "정정", title: "검사 7비트면 128가지다", subtitle: "한 비트의 오류를 찾으려면?",
      diagram: { ...draw([["실행 중인 값", "데이터 64비트"], ["검사 6비트", "64가지"], ["검사 7비트", "128가지"], ["전체 패리티", "추가 검사"]]), zoom },
      takeaway: "전체 패리티로 두 비트 오류도 검출한다",
      narration: "위치 70개와 정상 상태까지 71가지를 구별해야 하므로 검사 6비트로는 모자란다. 전체 패리티를 더한 SECDED는 한 비트의 오류를 고치고 두 비트의 오류를 검출한다.",
      mentions: ["검사 6비트", "전체 패리티"],
    },
    {
      label: "신호", title: "RDIMM은 RCD에서 다시 보낸다", subtitle: "어디서 명령을 다시 보낼까?",
      diagram: { ...draw([["실행 중인 값", "명령과 주소"], ["UDIMM", "직접 전달"], ["RDIMM", "RCD 경유"], ["장착 조건", "지원 조합"]]), zoom },
      takeaway: "장착 조건이 서로 달라 섞을 수 없다",
      narration: "UDIMM은 제어기가 직접 DRAM을 구동한다. CPU와 보드의 지원 조합부터 확인한다.",
      mentions: ["UDIMM", "장착 조건", "지원 조합"],
    },
    {
      label: "기록", title: "모듈 A7의 오류 기록을 읽는다", subtitle: "빈 채널과 오류는 어떻게 구별할까?",
      diagram: { ...draw([["실행 중인 값", "장치 기록"], ["소켓 1", "채널 5 비움"], ["모듈 A7", "한 시간 추적"], ["오류 증가", "1,240건"]]), zoom },
      takeaway: "오류 증가 1,240건은 따로 판단한다",
      narration: "소켓 1에서 비어 있는 5번 채널은 대역폭 문제다. 한 시간에 1,240건 늘어난 기록을 제조사 기준과 비교해 교체 여부를 정한다.",
      mentions: ["소켓 1", "오류 증가", "1,240건"],
    },
  ],
};
