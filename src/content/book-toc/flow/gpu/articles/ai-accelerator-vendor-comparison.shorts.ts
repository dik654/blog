// 장면 1 incident, 장면 2 path, 장면 3 number, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 mechanism, 장면 8 overview, 장면 9 memory-axis, 장면 10 link-axis, 장면 11 form-factor, 장면 12 software-axis, 장면 13 snapshot-gate, 장면 14 field-lab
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

const zoom = { path: ["1권 서버 구성", "서버와 GPU", "모델 용량"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp02-main", tag: "모델 용량", question: "70B 모델은 어디에 담을까?",
  scenes: [
    {
      label: "실패", title: "동시 요청 여덟 개의 기록이 쌓인다", subtitle: "왜 한 장으로 모자랄까?",
      diagram: { ...draw([["모델 파일", "BF16 70B"], ["가중치", "130.4 GiB"], ["동시 요청", "8개"], ["필요 용량", "210.4 GiB"]]), zoom },
      takeaway: "필요 용량이 192 GB를 넘었다",
      narration: "192 GB급에는 가중치가 들어간다. 210.4 GiB에는 임시 계산 공간도 아직 빠져 있다.",
      mentions: ["가중치", "필요 용량", "210.4 GiB"],
    },
    {
      label: "계획", title: "추가 수요는 클라우드에서 처리한다", subtitle: "후보를 어디서 구할까?",
      diagram: { ...draw([["모델 파일", "평소와 급증"], ["자체 시설", "두 곳"], ["추가 수요", "클라우드"], ["같은 시험", "기능과 품질"]]), zoom },
      takeaway: "같은 시험으로 기능과 품질을 확인한다",
      narration: "두 곳에 실제로 설치할 수 있는지 확인한다. 기능과 품질을 맞춰야 응답 시간과 비용도 비교할 수 있다.",
      mentions: ["두 곳", "같은 시험", "기능과 품질"],
    },
    {
      label: "합계", title: "요청 하나에 32,768칸을 기록한다", subtitle: "요청 기록은 얼마나 커질까?",
      diagram: { ...draw([["모델 파일", "기록 추가"], ["토큰 하나", "0.3125 MiB"], ["요청 하나", "10 GiB"], ["여덟 요청", "80 GiB"]]), zoom },
      takeaway: "여덟 요청의 80 GiB를 모델에 더한다",
      narration: "층 80개에 헤드 8개를 둔 예에서 토큰 하나의 키와 값 크기다. 130.4 GiB에 80 GiB를 더하면 최소 210.4 GiB다.",
      mentions: ["토큰 하나", "여덟 요청", "80 GiB"],
    },
    {
      label: "순서", title: "한 장에 모자라면 통신이 더 필요하다", subtitle: "무엇을 먼저 시험할까?",
      diagram: { ...draw([["모델 파일", "실행 계획"], ["확보", "설치나 임대"], ["한 장", "용량 확인"], ["요청 처리", "기능과 시간"], ["장기 운영", "복구 비용"]]), zoom },
      takeaway: "장기 운영에는 교체와 복구 비용도 든다",
      narration: "설치나 임대가 가능한지 먼저 본다. 복구 비용과 사용료를 요청당 비용에 반영한다.",
      mentions: ["설치나 임대", "장기 운영", "복구 비용"],
    },
    {
      label: "이유", title: "나눠 계산하면 장치끼리 결과를 주고받는다", subtitle: "칩이 빨라도 왜 멈출까?",
      diagram: { ...draw([["모델 파일", "실행 대상"], ["설치 조건", "구매 또는 임대"], ["나눠 계산", "통신 발생"], ["필수 기능", "실행 확인"]]), zoom },
      takeaway: "필수 기능이 빠지면 목표 시간을 재현하기 어렵다",
      narration: "구매 또는 임대가 가능해야 장치를 쓸 수 있다. 컴파일러가 필요한 연산을 지원하는지 실행 확인이 필요하다.",
      mentions: ["구매 또는 임대", "필수 기능", "실행 확인"],
    },
    {
      label: "범위", title: "고속 연결 안에 자주 통신할 장치를 둔다", subtitle: "사양을 어떻게 읽을까?",
      diagram: { ...draw([["모델 파일", "메모리에 적재"], ["사용 가능량", "HBM"], ["고속 연결", "스케일업"], ["실행 환경", "컴파일러"]]), zoom },
      takeaway: "실행 환경의 커널 지원도 확인한다",
      narration: "예약한 부분을 고려해 HBM의 남은 공간을 구한다. 컴파일러와 배치 처리 기능을 실제로 시험한다.",
      mentions: ["HBM", "실행 환경", "컴파일러"],
    },
    {
      label: "예시", title: "문맥 길이를 32K로 맞춘다", subtitle: "비교할 입력은 무엇일까?",
      diagram: { ...draw([["모델 파일", "같은 버전"], ["정밀도", "BF16"], ["문맥 길이", "32K"], ["요청 수", "동시에 8개"]]), zoom },
      takeaway: "요청 수를 맞추고 계산을 시작한다",
      narration: "모든 후보에서 BF16 모델을 실행한다. 동시에 8개를 처리할 때 걸린 시간을 비교한다.",
      mentions: ["BF16", "요청 수", "동시에 8개"],
    },
    {
      label: "단위", title: "시스템에는 여러 가속기와 통신망이 있다", subtitle: "같은 단위로 비교했을까?",
      diagram: { ...draw([["모델 파일", "실행 장소"], ["장치 한 개", "칩의 사양"], ["시스템", "여러 가속기"], ["서비스", "지역과 계약"]]), zoom },
      takeaway: "서비스 단위에서는 지역과 계약을 본다",
      narration: "칩의 사양에서 메모리와 계산 조건을 읽는다. 서비스를 예약할 수 있는지 따로 확인한다.",
      mentions: ["칩의 사양", "서비스", "지역과 계약"],
    },
    {
      label: "속도", title: "요청별 토큰 간격은 최소 17.5 ms다", subtitle: "한 번 생성하는 데 몇 초일까?",
      diagram: { ...draw([["모델 파일", "140 GB"], ["읽기 속도", "8 TB/s"], ["토큰 간격", "17.5 ms"], ["전체 속도", "초당 약 457개"]]), zoom },
      takeaway: "전체 속도의 상한은 초당 약 457개다",
      narration: "모델을 매번 한 번씩 8 TB/s로 읽는다고 둔다. 토큰을 한 번에 8개씩 만들어도 초당 약 457개가 상한이다.",
      mentions: ["8 TB/s", "전체 속도", "초당 약 457개"],
    },
    {
      label: "통신", title: "층마다 반복하는 결과 합산이 시간을 더 쓴다", subtitle: "두 장의 결과를 어떻게 합칠까?",
      diagram: { ...draw([["모델 파일", "두 장에 분할"], ["두 장치", "절반씩 계산"], ["결과 합산", "층마다 반복"], ["토큰당 시간", "p95 측정"]]), zoom },
      takeaway: "토큰당 시간은 실제 배치에서 잰다",
      narration: "두 장치가 같은 층의 서로 다른 몫을 맡는다. 짧은 지연도 층마다 쌓이므로 실제 통신 경로에서 p95 측정이 필요하다.",
      mentions: ["두 장치", "토큰당 시간", "p95 측정"],
    },
    {
      label: "장소", title: "통합 랙은 시설 용량이 맞아야 한다", subtitle: "어디에 놓을 수 있을까?",
      diagram: { ...draw([["모델 파일", "배치할 곳"], ["서버 모듈", "직접 설치"], ["통합 랙", "전력과 냉각"], ["임대", "지역별 수량"]]), zoom },
      takeaway: "임대 후보는 지역별 수량을 확인한다",
      narration: "직접 설치하려면 기판과 펌웨어 조합도 확인한다. 지역별 수량과 예약 단위가 맞아야 쓸 수 있다.",
      mentions: ["직접 설치", "임대", "지역별 수량"],
    },
    {
      label: "기능", title: "대체 실행으로 느려진 연산을 찾는다", subtitle: "열린 모델이 제대로 동작할까?",
      diagram: { ...draw([["모델 파일", "파일 일치"], ["정확도", "같은 평가 자료"], ["대체 실행", "CPU 확인"], ["기능 대조", "접두사 캐시"]]), zoom },
      takeaway: "접두사 캐시가 빠지면 같은 조건이 아니다",
      narration: "같은 평가 자료에서 허용 오차 안에 드는지 확인한다. 기능 대조 뒤에 준비된 상태와 첫 시작을 따로 잰다.",
      mentions: ["같은 평가 자료", "기능 대조", "접두사 캐시"],
    },
    {
      label: "후보", title: "B300의 표기 용량은 288 GB다", subtitle: "어느 제품을 시험할까?",
      diagram: { ...draw([["모델 파일", "210.4 GiB"], ["칩 1개", "3종 제외"], ["B300", "288 GB"], ["MI455X", "432 GB"]]), zoom },
      takeaway: "MI455X도 용량 뒤에 기능을 시험한다",
      narration: "128 GB와 144 GB, 192 GiB는 칩 1개에 담기 어렵다. 432 GB가 들어간 MI455X도 실제 부하에서 시험해야 한다.",
      mentions: ["칩 1개", "MI455X", "432 GB"],
    },
    {
      label: "실습", title: "실행 기록에서 미지원 연산이 드러났다", subtitle: "장치가 보이면 충분할까?",
      diagram: { ...draw([["모델 파일", "시험한 파일"], ["장치 8개", "조회 결과"], ["실행 기록", "CPU 사용"], ["품질 실패", "비교 제외"]]), zoom },
      takeaway: "품질 실패를 고친 뒤 다시 측정한다",
      narration: "조회 결과로는 실제 계산이 어디서 실행됐는지 알 수 없다. 캐시도 지원하지 않고 품질 실패까지 나서 이번 결과는 비교에서 뺀다.",
      mentions: ["조회 결과", "품질 실패"],
    },
  ],
};
