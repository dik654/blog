// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 io-path, 장면 10 endurance-reserve, 장면 11 workload-placement, 장면 12 release-gate, 장면 13 field-lab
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

const zoom = { path: ["1권 서버 구성", "메모리와 저장", "저장 경로"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp07-main", tag: "저장 경로", question: "서버가 멈추면 무엇이 남을까?",
  scenes: [
    {
      label: "고장", title: "반복 읽기는 빨라졌다", subtitle: "마지막 기록은 어디에 남았을까?",
      diagram: { ...draw([["실행 중인 값", "학습 상태"], ["같은 서버", "자료와 기록"], ["반복 읽기", "시간 단축"], ["서버 고장", "전날로 복귀"]]), zoom },
      takeaway: "서버 고장과 함께 마지막 기록을 잃었다",
      narration: "같은 서버에 학습 자료와 체크포인트를 둔 예다. 서버 고장으로 최근 체크포인트까지 사라져 전날 상태에서 다시 학습했다.",
      mentions: ["같은 서버", "서버 고장"],
    },
    {
      label: "배치", title: "공동 공간에서 이름과 완료 시점을 맞춘다", subtitle: "다시 만들 자료와 남길 자료는?",
      diagram: { ...draw([["실행 중인 값", "읽기용 자료"], ["가까운 사본", "다시 만들기"], ["공동 공간", "완료 시점 공유"], ["장기 원본", "버전 보존"]]), zoom },
      takeaway: "장기 원본은 버전별로 남긴다",
      narration: "가까운 사본을 잃어도 원본에서 복원할 수 있어야 한다. 장기 원본은 보관 기한과 복구 절차를 정한다.",
      mentions: ["가까운 사본", "장기 원본"],
    },
    {
      label: "속도", title: "목표 시간 120초로 나눈다", subtitle: "120초 안에 저장하려면?",
      diagram: { ...draw([["실행 중인 값", "진행 기록"], ["기록 크기", "8,000 GB"], ["목표 시간", "120초"], ["필요 속도", "66.7 GB/s"]]), zoom },
      takeaway: "필요 속도는 초당 약 66.7 GB다",
      narration: "십진 단위에서 기록 크기 8 TB는 8,000 GB다. 필요 속도에는 보호용 복사본과 파일 관리 정보, 다른 작업에서 읽는 양이 빠져 있다.",
      mentions: ["기록 크기", "8,000 GB", "필요 속도"],
    },
    {
      label: "역할", title: "공유 파일의 완료 시점을 확인한다", subtitle: "세 저장 위치는 무엇을 맡을까?",
      diagram: { ...draw([["실행 중인 값", "파일 하나"], ["읽기 사본", "빠른 재사용"], ["공유 파일", "상태 확인"], ["복구 자료", "별도 보존"]]), zoom },
      takeaway: "복구 자료는 고장 뒤에도 남겨야 한다",
      narration: "자주 꺼내는 읽기 사본을 계산 장비에 둔다. 복구 자료는 사고 뒤에도 되살릴 수 있도록 보존 기간과 방법을 정한다.",
      mentions: ["읽기 사본", "복구 자료"],
    },
    {
      label: "복구", title: "장비 정지 때 잃을 자료를 확인한다", subtitle: "빠르게 썼다면 안심할 수 있을까?",
      diagram: { ...draw([["실행 중인 값", "저장 요청"], ["성공 응답", "쓰기 완료"], ["장비 정지", "자료 유실 위험"], ["복원 시험", "마지막 버전"]]), zoom },
      takeaway: "복원 시험으로 마지막 버전을 읽는다",
      narration: "기록을 마쳤다는 성공 응답을 받았다. 복원 시험에서 저장이 끝난 마지막 버전이 나오는지 확인한다.",
      mentions: ["성공 응답", "복원 시험", "마지막 버전"],
    },
    {
      label: "저장소", title: "공유 파일에는 함께 쓸 이름이 있다", subtitle: "같은 파일 이름을 써야 할까?",
      diagram: { ...draw([["실행 중인 값", "학습 데이터"], ["로컬 캐시", "읽기용 복사"], ["공유 파일", "이름으로 찾기"], ["객체 저장소", "키와 버전"]]), zoom },
      takeaway: "객체 저장소는 키와 버전으로 구분한다",
      narration: "로컬 캐시에는 잃어도 다시 만들 수 있는 것만 둔다. 객체 저장소에서 일반 파일처럼 이름을 바꾸거나 잠글 수 있다고 가정하지 않는다.",
      mentions: ["로컬 캐시", "객체 저장소", "키와 버전"],
    },
    {
      label: "보호", title: "진행 기록을 잃으면 되돌아간다", subtitle: "무엇부터 따로 보관할까?",
      diagram: { ...draw([["실행 중인 값", "세 종류 자료"], ["임시 자료", "재생성 가능"], ["진행 기록", "재시작 기준"], ["장기 자료", "복제와 복구"]]), zoom },
      takeaway: "장기 자료는 한 번에 잃지 않게 둔다",
      narration: "임시 자료를 잃으면 다시 만드는 시간과 비용이 든다. 장기 자료의 복사본은 한 번의 고장으로 함께 사라지지 않도록 나눈다.",
      mentions: ["임시 자료", "장기 자료"],
    },
    {
      label: "작업", title: "임시 공간 2 TiB를 함께 쓴다", subtitle: "24시간 동안 무슨 자료를 쓸까?",
      diagram: { ...draw([["실행 중인 값", "24시간 작업"], ["원본", "8 TiB"], ["임시 공간", "2 TiB"], ["메타데이터", "작은 기록"]]), zoom },
      takeaway: "메타데이터를 잃으면 작업이 무효가 될 수 있다",
      narration: "24시간 작업에서 원본 8 TiB를 쓴다고 가정한다. 메타데이터는 작아도 복구에 중요하다.",
      mentions: ["24시간 작업", "원본", "8 TiB", "메타데이터"],
    },
    {
      label: "연결", title: "SAS는 확장기로 여러 장치에 닿는다", subtitle: "모두 SSD여도 연결은 다를까?",
      diagram: { ...draw([["실행 중인 값", "입출력 명령"], ["SATA", "일대일 연결"], ["SAS", "확장기"], ["NVMe", "대기열"]]), zoom },
      takeaway: "NVMe는 대기열로 명령을 다룬다",
      narration: "SATA는 일반적으로 포트 하나와 드라이브 하나를 잇는다. NVMe 명령을 PCIe로 전달하거나 네트워크로 보낼 수 있다.",
      mentions: ["SATA", "NVMe", "대기열"],
    },
    {
      label: "내구성", title: "사용 용량 3.84 TB로 나눈다", subtitle: "하루에 용량의 몇 배를 쓸까?",
      diagram: { ...draw([["실행 중인 값", "하루 쓰기"], ["컴퓨터 요청", "1.92 TB"], ["사용 용량", "3.84 TB"], ["필요 내구성", "0.5 DWPD"]]), zoom },
      takeaway: "필요 내구성은 하루 용량의 절반이다",
      narration: "컴퓨터 요청을 기준으로 하루 동안 장치에 쓴 양을 센다. 1.92를 3.84로 나누면 0.5 DWPD다. 실제 마모와 보증 조건도 확인한다.",
      mentions: ["컴퓨터 요청", "필요 내구성", "0.5 DWPD"],
    },
    {
      label: "재구축", title: "복구 속도는 초당 500 MB다", subtitle: "8 TB를 되살리려면?",
      diagram: { ...draw([["실행 중인 값", "복구 시작"], ["복구 대상", "8 TB"], ["복구 속도", "500 MB/s"], ["최소 시간", "약 4.4시간"]]), zoom },
      takeaway: "최소 시간은 16,000초다",
      narration: "복구 대상은 십진 단위로 8,000,000 MB다. 초당 500 MB를 계속 옮겨도 약 4.4시간이 걸린다. 복구 결과의 무결성은 따로 검증한다.",
      mentions: ["복구 대상", "최소 시간", "약 4.4시간"],
    },
    {
      label: "채택", title: "실행 결과도 따로 확인한다", subtitle: "복구한 값을 그대로 쓸 수 있을까?",
      diagram: { ...draw([["실행 중인 값", "재구축 뒤"], ["검사값", "원본 대조"], ["실행 결과", "예상값 비교"], ["불일치", "이전 구성"]]), zoom },
      takeaway: "불일치가 있으면 이전 구성으로 돌아간다",
      narration: "저장한 값과 복구한 값의 검사값을 대조한다. 불일치가 한 건이라도 있으면 전의 저장 위치와 부품 명세를 복원한다.",
      mentions: ["검사값", "불일치", "이전 구성"],
    },
    {
      label: "캐시", title: "두 번째 읽기는 초당 61 GiB다", subtitle: "두 번째 읽기가 빨라진 이유는?",
      diagram: { ...draw([["실행 중인 값", "반복 실행"], ["첫 읽기", "8 GiB/s"], ["두 번째", "61 GiB/s"], ["저장소 읽기", "0.3 GiB/s"]]), zoom },
      takeaway: "저장소 읽기는 초당 0.3 GiB에 그쳤다",
      narration: "첫 읽기 속도를 같은 파일과 작업 조건에서 기록한다. 저장소 읽기가 적었으므로 캐시를 거친 결과와 처음 읽은 결과를 분리한다.",
      mentions: ["첫 읽기", "저장소 읽기"],
    },
  ],
};
