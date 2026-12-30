// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 workload-envelope, 장면 10 platform-topology, 장면 11 serviceability, 장면 12 release-gate, 장면 13 field-lab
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

const zoom = { path: ["1권 서버 구성", "서버와 GPU", "서버 구성"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp03-main", tag: "서버 구성", question: "서버는 어떤 조건에서 필요할까?",
  scenes: [
    {
      label: "장착", title: "공유 슬롯에서는 전송 폭이 줄었다", subtitle: "GPU 네 장이 다 보이면 될까?",
      diagram: { ...draw([["서버 구성", "장치 연결"], ["장치 목록", "GPU 네 장"], ["공유 슬롯", "두 곳"], ["원격 조치", "개별 제어 불가"]]), zoom },
      takeaway: "원격 조치도 한 장씩 할 수 없었다",
      narration: "GPU 네 장을 데스크톱에 꽂았다고 가정한다. 한 장에 문제가 생겨도 그 카드만 따로 끄는 원격 조치가 불가능했다.",
      mentions: ["GPU 네 장", "원격 조치"],
    },
    {
      label: "경로", title: "동시 전송에서는 속도가 떨어질 수 있다", subtitle: "자료와 관리 명령은 어디로 갈까?",
      diagram: { ...draw([["작업 자료", "장치로 이동"], ["계산 경로", "메모리 연결"], ["동시 전송", "경합 가능"], ["관리 경로", "전원 제어"]]), zoom },
      takeaway: "관리 경로도 따로 시험한다",
      narration: "메모리 연결을 여러 장치가 공유할 수 있다. 전원 제어와 상태 확인에는 작업이 멈춰도 쓸 수 있는 통로가 필요하다.",
      mentions: ["메모리 연결", "관리 경로", "전원 제어"],
    },
    {
      label: "레인", title: "카드 네 장에 64레인이 든다", subtitle: "GPU 네 장에 몇 레인이 필요할까?",
      diagram: { ...draw([["작업 자료", "GPU에 전달"], ["카드 한 장", "16레인"], ["카드 네 장", "64레인"], ["다른 장치", "NIC와 NVMe"]]), zoom },
      takeaway: "다른 장치의 레인은 따로 더한다",
      narration: "각 카드가 독립적으로 16레인을 쓴다고 가정한다. 64레인에는 NIC와 NVMe의 몫이 빠져 있다.",
      mentions: ["16레인", "64레인", "다른 장치", "NIC와 NVMe"],
    },
    {
      label: "점검", title: "동시 부하에서 공유 통로를 확인한다", subtitle: "네 장을 오래 쓰려면?",
      diagram: { ...draw([["작업 자료", "전송 시작"], ["장착 확인", "전원과 냉각"], ["동시 부하", "연결 확인"], ["복구 시험", "부품 교체"]]), zoom },
      takeaway: "복구 시험까지 거친다",
      narration: "오래 가동해도 전원과 냉각이 충분해야 한다. 장비 앞에 가지 않고 상태를 읽은 뒤 어느 부품을 바꿀지 판단하는 과정도 복구 시험에 포함한다.",
      mentions: ["전원과 냉각", "복구 시험"],
    },
    {
      label: "정비", title: "부품 고장이 나면 시간이 더 든다", subtitle: "성능 시험으로 알 수 없는 것은?",
      diagram: { ...draw([["작업 자료", "처리 완료"], ["단일 시험", "정상 완료"], ["부품 고장", "작업 중단"], ["정비 시간", "교체와 복귀"]]), zoom },
      takeaway: "정비 시간이 중단 비용을 바꾼다",
      narration: "한 번의 단일 시험이 성공한 상황을 가정한다. 고장 부품을 찾고 교체한 뒤 작업을 재개할 때까지가 정비 시간에 들어간다.",
      mentions: ["단일 시험", "정비 시간"],
    },
    {
      label: "용어", title: "NUMA에서는 메모리 위치가 중요하다", subtitle: "서로 다른 세 경로를 뭐라 부를까?",
      diagram: { ...draw([["작업 자료", "경로 추적"], ["PCIe", "장치 연결"], ["NUMA", "메모리 거리"], ["BMC", "별도 관리"]]), zoom },
      takeaway: "BMC로 장비 상태를 읽는다",
      narration: "PCIe 레인 총수만으로 슬롯별 폭은 알 수 없다. BMC가 응용 프로그램을 자동으로 복구해 주지는 않는다.",
      mentions: ["PCIe", "BMC"],
    },
    {
      label: "규모", title: "임시 공간에서 2 TiB를 읽고 쓴다", subtitle: "원본과 임시 자료를 합치면?",
      diagram: { ...draw([["서버 구성", "24시간 작업"], ["원본 자료", "8 TiB"], ["임시 공간", "2 TiB"], ["전체 규모", "10 TiB"]]), zoom },
      takeaway: "전체 규모와 메모리 사용량은 구분한다",
      narration: "24시간 작업에서 8 TiB를 다룬다고 가정한다. 합계 10 TiB 중 동시에 메모리에 남길 양은 따로 잰다.",
      mentions: ["24시간 작업", "8 TiB", "전체 규모", "10 TiB"],
    },
    {
      label: "요구량", title: "서비스 목표부터 정한다", subtitle: "같은 작업으로 무엇을 비교할까?",
      diagram: { ...draw([["작업 자료", "10 TiB"], ["작업 기록", "24시간"], ["서비스 목표", "지연과 가용성"], ["장비 후보", "연결과 복구"]]), zoom },
      takeaway: "장비 후보에서 연결과 복구를 확인한다",
      narration: "24시간 동안 가속기와 저장 장치, 네트워크를 함께 쓴다. 같은 작업으로 연결과 복구에 필요한 시간을 비교한다.",
      mentions: ["24시간", "장비 후보", "연결과 복구"],
    },
    {
      label: "메모리", title: "두 작업 추가 후 합계는 72 GiB다", subtitle: "작업 메모리는 얼마나 필요할까?",
      diagram: { ...draw([["작업 자료", "자주 쓰는 값"], ["작업과 OS", "40 + 8 GiB"], ["두 작업 추가", "72 GiB"], ["여유 25%", "90 GiB"]]), zoom },
      takeaway: "여유 25%를 더하면 90 GiB다",
      narration: "작업과 OS가 각각 40 GiB와 8 GiB를 쓴다. OS 몫에는 캐시가 포함된다. 72 GiB에 1.25를 곱한 90 GiB를 실제 사용 가능한 용량과 비교한다.",
      mentions: ["작업과 OS", "72 GiB", "여유 25%", "90 GiB"],
    },
    {
      label: "전송 폭", title: "실제 연결은 x4일 수 있다", subtitle: "x16 슬롯에서도 폭이 줄어들까?",
      diagram: { ...draw([["작업 자료", "장치로 전송"], ["슬롯 외형", "x16"], ["실제 연결", "x4 가능"], ["상위 통로", "동시 전송량"]]), zoom },
      takeaway: "상위 통로의 한계도 확인한다",
      narration: "슬롯 외형에 표시한 최대 폭을 본다. 같은 방향의 동시 전송량이 실측한 통로 용량을 넘는지 본다.",
      mentions: ["슬롯 외형", "상위 통로", "동시 전송량"],
    },
    {
      label: "원격 관리", title: "관리 제어기로 상태를 읽는다", subtitle: "운영체제가 멈추면 어떻게 할까?",
      diagram: { ...draw([["서버 구성", "작업 정지"], ["운영체제", "접속 중단"], ["관리 제어기", "센서와 전원"], ["실제 복구", "교체와 복제"]]), zoom },
      takeaway: "실제 복구에는 별도 준비가 필요하다",
      narration: "운영체제를 거쳐 프로그램에 접속하던 경로가 끊긴다. 부품 교체와 복제 준비가 없다면 원격 접속만으로 실제 복구를 보장할 수 없다.",
      mentions: ["운영체제", "실제 복구", "교체와 복제"],
    },
    {
      label: "가용성", title: "중단 시간을 관찰 시간으로 나눈다", subtitle: "15분 동안 멈추면 가용성은?",
      diagram: { ...draw([["서버 구성", "하루 관찰"], ["관찰 시간", "1,440분"], ["중단 시간", "15분"], ["관찰 가용성", "약 98.96%"]]), zoom },
      takeaway: "하루 동안의 관찰 가용성은 약 98.96%다",
      narration: "24에 60을 곱하면 1,440분이다. 1에서 15분의 비중을 뺀 관찰 가용성으로 연간 고장 확률을 단정할 수 없다.",
      mentions: ["1,440분", "15분", "관찰 가용성", "약 98.96%"],
    },
    {
      label: "배선", title: "배전 경로가 A 하나뿐일 수 있다", subtitle: "전원이 두 개면 한쪽이 끊겨도 될까?",
      diagram: { ...draw([["서버 구성", "실행 유지"], ["공급 장치", "두 개 장착"], ["배전 경로", "A와 A"], ["독립 경로", "A와 B"]]), zoom },
      takeaway: "독립 경로를 확인하고 복구를 시험한다",
      narration: "공급 장치 두 개의 상태를 읽는다. A와 B로 나뉘었는지 실제 배선을 보고 한쪽이 끊긴 경우도 시험한다.",
      mentions: ["공급 장치", "독립 경로", "A와 B"],
    },
  ],
};
