// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 workload-envelope, 장면 10 consumer, 장면 11 datacenter, 장면 12 blockchain, 장면 13 release-gate, 장면 14 field-lab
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

const zoom = { path: ["1권 서버 구성", "서버와 GPU", "카드 여유"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp01-main", tag: "카드 여유", question: "메모리가 부족한 카드는?",
  scenes: [
    {
      label: "시작", title: "가중치가 들어가도 첫 요청은 막힐 수 있다", subtitle: "가중치만 들어가면 될까?",
      diagram: { ...draw([["모델 파일", "22 GB"], ["카드 24 GB", "후보 A"], ["가중치", "22 GB"], ["카드 여유", "2 GB"]]), zoom },
      takeaway: "카드 여유 2 GB가 첫 시험에서 모자랐다",
      narration: "후보 A의 표기 용량을 놓고 본 예다. 카드 여유보다 여덟 요청의 기록이 크다.",
      mentions: ["후보 A", "카드 여유", "2 GB"],
    },
    {
      label: "작업", title: "계산 시간과 옮기는 시간을 나눠 잰다", subtitle: "계산이 끝나려면?",
      diagram: { ...draw([["모델 파일", "자료 한 벌"], ["작업 자료", "기록 추가"], ["계산 시간", "이동량 대조"], ["운영 조건", "전력과 냉각"]]), zoom },
      takeaway: "운영 조건까지 맞아야 일을 끝낸다",
      narration: "공유할 자료에 각 요청의 기록을 더한다. 전력과 냉각이 부족하면 오래 돌리기 어렵다.",
      mentions: ["운영 조건", "전력과 냉각"],
    },
    {
      label: "여유", title: "8개 요청의 기록만 3.2 GB다", subtitle: "요청 여덟 개가 들어갈까?",
      diagram: { ...draw([["모델 파일", "22 GB"], ["요청당 기록", "0.4 GB"], ["8개 요청", "3.2 GB"], ["필요한 양", "25.2 GB"]]), zoom },
      takeaway: "필요한 양이 24 GB를 넘어선다",
      narration: "여덟 요청이 같은 모델을 읽어도 요청당 기록은 각각 필요하다. 22 GB에 3.2 GB를 더한 25.2 GB에는 임시 공간도 아직 빠져 있다.",
      mentions: ["22 GB", "요청당 기록", "3.2 GB", "필요한 양", "25.2 GB"],
    },
    {
      label: "순서", title: "응답 속도는 목표 입력에서 확인한다", subtitle: "어떤 조건부터 볼까?",
      diagram: { ...draw([["모델 파일", "필요 용량"], ["넣을 공간", "자료와 여유"], ["응답 속도", "처리량과 지연"], ["복구", "교체와 지원"]]), zoom },
      takeaway: "복구까지 점검해 오래 쓸 수 있는지 본다",
      narration: "고정 자료와 요청 기록, 임시 공간이 모두 들어가도록 자료와 여유를 함께 센다. 고장이 났을 때 교체와 지원을 받을 수 있어야 한다.",
      mentions: ["자료와 여유", "복구", "교체와 지원"],
    },
    {
      label: "이유", title: "입력 변화에 따라 걸리는 시간도 다르다", subtitle: "같은 카드면 결과도 같을까?",
      diagram: { ...draw([["모델 파일", "한 장에 적재"], ["실행 가능", "첫 조건"], ["입력 변화", "지연 재측정"], ["설치 환경", "장애 시험"]]), zoom },
      takeaway: "설치 환경에 맞게 부하와 장애 대응을 시험한다",
      narration: "저장할 자리가 모자라면 첫 조건에서 막힌다. 같은 카드라도 설치 환경에 따라 전력과 냉각의 제약이 다르다.",
      mentions: ["첫 조건", "설치 환경"],
    },
    {
      label: "용어", title: "대역폭은 1초에 옮길 수 있는 양이다", subtitle: "사양표에서 무엇을 찾을까?",
      diagram: { ...draw([["모델 파일", "장치에 적재"], ["저장 용량", "VRAM·HBM"], ["대역폭", "초당 이동량"], ["장착 형태", "발열과 지원"]]), zoom },
      takeaway: "장착 형태와 열 설계 전력도 확인한다",
      narration: "VRAM·HBM의 표기값 중 실행에 쓸 수 있는 크기를 확인한다. 발열과 지원 조건에 따라 냉각비와 교체 비용이 달라진다.",
      mentions: ["VRAM·HBM", "장착 형태", "발열과 지원"],
    },
    {
      label: "비교", title: "정밀도가 바뀌면 계산과 메모리도 바뀐다", subtitle: "두 시험을 어떻게 맞출까?",
      diagram: { ...draw([["모델 파일", "같은 버전"], ["모델 버전", "서로 일치"], ["정밀도", "같은 자료형"], ["시험 입력", "같은 요청"]]), zoom },
      takeaway: "시험 입력까지 맞춰야 차이를 해석할 수 있다",
      narration: "모델 버전이 같아야 같은 계산을 비교할 수 있다. 같은 요청에 걸린 시간과 전력을 기록한다.",
      mentions: ["모델 버전", "시험 입력", "같은 요청"],
    },
    {
      label: "후보", title: "두 서버 제품은 운영 기능까지 살핀다", subtitle: "네 제품을 어떻게 비교할까?",
      diagram: { ...draw([["모델 파일", "입력 고정"], ["네 후보", "두 제품군"], ["두 서버 제품", "A100·H100"], ["공통 조건", "메모리와 지원"]]), zoom },
      takeaway: "공통 조건을 만족하는 후보만 측정한다",
      narration: "네 후보 중 GeForce 두 제품은 소비자용이다. 메모리와 지원 범위부터 맞는지 가린다.",
      mentions: ["네 후보", "공통 조건", "메모리와 지원"],
    },
    {
      label: "용량", title: "임시와 여유를 합치면 2 GB가 더 든다", subtitle: "두 요청에 필요한 용량은?",
      diagram: { ...draw([["모델 파일", "22 GB"], ["두 요청", "기록 1 GB"], ["임시와 여유", "각각 1 GB"], ["총 25 GB", "31 GB에 맞음"]]), zoom },
      takeaway: "총 25 GB는 23 GB를 넘고 31 GB에 들어간다",
      narration: "이번에는 두 요청이 각각 0.5 GB를 쓴다. 실제로 쓸 수 있는 양을 23 GB와 31 GB로 가정하면 총 25 GB를 둘째 카드에만 담을 수 있다.",
      mentions: ["두 요청", "총 25 GB"],
    },
    {
      label: "소비자용", title: "RTX 5090은 32 GB GDDR7을 쓴다", subtitle: "큰 카드가 늘 유리할까?",
      diagram: { ...draw([["모델 파일", "한 장에 배치"], ["RTX 4090", "24 GB"], ["RTX 5090", "32 GB"], ["장착할 곳", "전원과 냉각"]]), zoom },
      takeaway: "장착할 곳에 따라 실제 운용 조건이 다르다",
      narration: "RTX 4090의 기준 설계를 확인한 값이다. 전원과 냉각, 화면 연결과 지원 조건을 맞춰야 두 제품을 비교할 수 있다.",
      mentions: ["RTX 4090", "장착할 곳", "전원과 냉각"],
    },
    {
      label: "서버용", title: "장치 연결과 전력 한도를 대조한다", subtitle: "카드를 여러 장 쓴다면?",
      diagram: { ...draw([["모델 파일", "여러 장에 분할"], ["서버 카드", "A100·H100"], ["장치 연결", "PCIe·SXM"], ["전체 합산", "실측 시간"]]), zoom },
      takeaway: "전체 합산에 걸리는 시간을 따로 잰다",
      narration: "A100·H100의 이름만으로는 장착할 시스템을 알 수 없다. 실측 시간은 보낼 양과 연결 구조, 통신 알고리즘을 맞춰야 비교할 수 있다.",
      mentions: ["A100·H100", "전체 합산", "실측 시간"],
    },
    {
      label: "비용", title: "유효 결과는 품질과 지연 목표를 통과했다", subtitle: "완료한 일의 단가는?",
      diagram: { ...draw([["모델 파일", "작업 한 건"], ["기간 총비용", "장비와 운영"], ["유효 결과", "품질과 지연"], ["건당 비용", "총비용 ÷ 건수"]]), zoom },
      takeaway: "실패가 잦으면 건당 비용이 올라간다",
      narration: "장비와 운영에 쓴 비용을 같은 기간으로 환산한다. 건당 비용의 분모가 줄면 가격이 낮은 장비도 불리할 수 있다.",
      mentions: ["장비와 운영", "건당 비용"],
    },
    {
      label: "결정", title: "p95 지연과 처리량을 같이 잰다", subtitle: "무엇을 재고 고를까?",
      diagram: { ...draw([["모델 파일", "성능 시험"], ["시험 조건", "예열과 동기화"], ["p95 지연", "처리량과 대조"], ["최종 선택", "복구와 비용"]]), zoom },
      takeaway: "복구와 비용, 늘어날 수요까지 비교한다",
      narration: "예열과 동기화 시점을 맞추고 입력과 전력 한도를 기록한다. 최종 선택 때는 견적을 받은 날짜와 전기 요금도 남긴다.",
      mentions: ["예열과 동기화", "최종 선택", "복구와 비용"],
    },
    {
      label: "실습", title: "1000 W 한도인 다른 장치가 과열됐다", subtitle: "느려진 원인을 어떻게 찾을까?",
      diagram: { ...draw([["모델 파일", "예시 출력"], ["정상 기록", "1400 W 한도"], ["속도 저하", "1000 W 한도"], ["다시 측정", "조건 복원"]]), zoom },
      takeaway: "조건 복원 뒤 성능을 다시 측정한다",
      narration: "예시의 B300은 1400 W 한도에 61°C이고 진단을 통과했다. 전력과 냉각, PCIe와 장치 상태를 점검한 뒤 같은 조건에서 다시 측정한다.",
      mentions: ["1400 W 한도", "다시 측정", "조건 복원"],
    },
  ],
};
