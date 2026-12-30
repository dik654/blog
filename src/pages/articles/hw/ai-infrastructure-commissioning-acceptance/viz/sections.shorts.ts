import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: 각 절 h2 바로 아래의 작은 흐름 그림(#source 절은 NcclScaleOutViz가 맡는다).
 * 상자는 처음부터 모두 흐리게 두고 장면마다 하나씩 켠다(왼→오, 아래, 오→왼 순). 숫자는 본문 값(16노드 × 4묶음 = 64개, 가정)만 쓴다.
 */
const SLOTS = [
  [C[0], R[0]],
  [C[1], R[0]],
  [C[1], R[1]],
  [C[0], R[1]],
  [C[0], R[2]],
  [C[1], R[2]],
] as const;

type Step = readonly [
  label: string,
  role: string,
  title: string,
  subtitle: string,
  takeaway: string,
  narration: string,
  tone?: ShortNode["tone"],
];

function chain(steps: readonly Step[]): ShortScene[] {
  return steps.map(([label, , title, subtitle, takeaway, narration], index) => {
    const nodes: ShortNode[] = steps.map((step, i) => ({
      id: `b${i}`,
      label: step[0],
      role: step[1],
      x: SLOTS[i][0],
      y: SLOTS[i][1],
      tone: i > index ? "muted" : (step[6] ?? (i === index ? "accent" : "base")),
    }));
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges: nodes.slice(1, index + 1).map((_, i) => ({ from: `b${i}`, to: `b${i + 1}` })),
        pulses: index > 0 ? [{ from: `b${index - 1}`, to: `b${index}`, kind: "payload" as const }] : [],
        highlight: [`b${index}`],
      },
      takeaway,
      narration,
      mentions: [label],
    };
  });
}

export const ACC_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "acc-overview",
  tag: "인수 거절",
  question: "왜 서명하지 못했나?",
  scenes: chain([
    ["전원 켜짐", "16대·128 GPU", "겉보기에는 다 된 상태다", "(가정) 수량은 맞음", "**전원 켜짐**은 시작일 뿐이다", "(가정) 전원 켜짐을 확인하니 서버 16대와 GPU 128개가 모두 보였다."],
    ["작업 지연", "rank 멈춤", "작업과 cable에서 문제가 났다", "목표 시간 초과", "**작업 지연**과 멈춤이 드러났다", "그런데 작업 지연이 생겼고, cable 하나를 뽑자 여러 rank가 멈췄다.", "warn"],
    ["기록 없음", "firmware 조합", "되짚을 자료가 남지 않았다", "직전 정상 결과도 없음", "**기록 없음**이면 원인을 못 가린다", "어떤 firmware 조합으로 시험했는지, 직전 정상 결과가 무엇인지 기록 없음 상태였다.", "warn"],
    ["서명 거절", "인수 불가", "그래서 납품 완료가 아니다", "증거가 있어야 끝", "**서명 거절**은 증거가 없기 때문이다", "결국 서명 거절이다. 무엇을 누가 어떤 명령으로 시험해 넘길지 정해야 한다."],
  ]),
};

export const ACC_TRACE_SHORT: ShortExplainerSpec = {
  id: "acc-trace",
  tag: "요구 추적",
  question: "요구는 어디까지 가나?",
  scenes: chain([
    ["요구 하나", "계약 문장", "출발점은 요구 하나다", "번호를 붙임", "**요구 하나**에 뒤 항목이 매달린다", "계약에 적힌 요구 하나를 붙잡고 따라간다."],
    ["설계·BOM", "부품 행", "설계와 부품 행이 붙는다", "설치 확인까지", "**설계·BOM**이 요구를 물건으로 바꾼다", "설계 결정과 BOM 행, 설치 확인이 설계·BOM 칸에 이어진다."],
    ["시험·문턱", "절차·합격선", "어떻게 판정할지 정한다", "고장 상태도 시험", "**시험·문턱**에는 고장 상태도 들어간다", "시험·문턱에는 정상 상태와 함께 구성요소 하나를 잃은 상태, 장시간 부하, 재시작도 적는다."],
    ["결과·예외", "운영 문서", "끝에는 파일과 승인이 남는다", "값이 바뀌면 재검토", "**결과·예외**까지 한 줄이다", "결과 파일과 예외 승인, 운영 문서가 결과·예외로 남고, 앞 값이 바뀌면 뒤를 다시 본다."],
  ]),
};

export const ACC_COUNT_SHORT: ShortExplainerSpec = {
  id: "acc-count",
  tag: "증거 개수",
  question: "증거는 최소 몇 개?",
  scenes: chain([
    ["16노드", "(가정)", "세는 대상은 노드 16대다", "노드 단위 결과", "**16노드** 각각을 센다", "(가정) 16노드 각각에서 결과를 빠짐없이 남겨야 한다."],
    ["네 묶음", "health 등", "노드마다 네 가지를 남긴다", "inventory·health 외 둘", "**네 묶음**은 노드마다 같다", "네 묶음은 inventory, health, 단일 노드 stress, network identity다."],
    ["64개", "16×4 최소", "곱하면 최소 64개다", "노드 단위의 하한", "**64개**는 하한이다", "16에 4를 곱한 64개가 노드 단위 결과의 최소다. manifest와 serial, 문턱이 함께 있어야 다시 확인할 수 있다."],
    ["별도 시험", "N−1 등", "64개 밖에 남는 것이 있다", "cluster·시설 시험", "**별도 시험**은 64개에 없다", "노드 쌍과 rail, 16노드 collective, 전력·냉각 N−1은 별도 시험이다."],
  ]),
};

export const ACC_GATES_SHORT: ShortExplainerSpec = {
  id: "acc-gates",
  tag: "네 인수",
  question: "인수는 왜 넷인가?",
  scenes: chain([
    ["공장 시험", "구성·기능", "출하 전에 구성을 본다", "공급자 환경", "**공장 시험**은 현장을 증명하지 않는다", "공장 시험은 출하 전에 주문 구성과 기본 기능을 확인한다."],
    ["현장 시험", "전원·cable", "실제 자리에서 연결을 본다", "rack·주소·냉각", "**현장 시험**은 실제 연결을 본다", "현장 시험은 rack, 전원, cable, 주소, 냉각이 제자리에 맞는지 확인한다."],
    ["성능 시험", "작업 목표", "대표 작업의 목표를 검증한다", "collective·storage", "**성능 시험** 합격도 끝은 아니다", "성능 시험은 대표 workload와 collective, storage 목표를 본다."],
    ["운영 인수", "복구·교육", "운영팀에 넘긴다", "patch·장애 대응", "**운영 인수**는 책임자도 따로 둔다", "운영 인수는 monitoring, backup, patch, 장애 대응, 교육과 지원 연락 체계를 넘긴다."],
  ]),
};

export const ACC_BAR_SHORT: ShortExplainerSpec = {
  id: "acc-bar",
  tag: "합격 문턱",
  question: "합격선은 언제 정하나?",
  scenes: chain([
    ["모호한 말", "빠르게 동작", "문구만으로는 판정 못 한다", "NCCL이 빠르다?", "**모호한 말**은 기준이 아니다", "‘NCCL이 빠르게 동작한다’는 모호한 말로는 합격을 가릴 수 없다.", "warn"],
    ["조건 적기", "크기·횟수", "같은 결과를 판정할 조건", "node 수·편차 등", "**조건 적기**가 먼저다", "node 수, message size, operation, 반복 수, software 조합, 허용 편차, correctness를 조건 적기에 담는다."],
    ["기준선", "측정·합의", "숫자가 없으면 절차를 둔다", "계약에 시점 명시", "**기준선** 절차라도 계약에 둔다", "수치가 아직 없으면 기준선 측정 절차와 합의 시점을 계약에 둔다."],
    ["늦은 문턱", "분쟁", "도착 뒤 정하면 다툰다", "부족인가 무리인가", "**늦은 문턱**은 분쟁을 부른다", "장비가 온 뒤 한쪽이 정한 늦은 문턱은 성능 부족인지 무리한 요구인지 가리기 어렵다.", "warn"],
  ]),
};

export const ACC_NAMES_SHORT: ShortExplainerSpec = {
  id: "acc-names",
  tag: "세 산출물",
  question: "세 이름은 무엇인가?",
  scenes: chain([
    ["FAT", "출하 전", "공장에서 먼저 확인한다", "공급자 환경", "**FAT**는 구성과 기능을 본다", "FAT는 출하 전 공급자 환경에서 하는 공장 인수 시험이다."],
    ["SAT", "설치 장소", "현장에서 다시 확인한다", "전원·망·냉각", "**SAT**는 실제 장소에서 본다", "SAT는 실제 설치 장소의 전원, 망, 냉각, 주소, 운영 연결을 확인한다."],
    ["인수 원장", "한 행 기록", "두 시험 결과가 한 행에 모인다", "ID·명령·서명", "**인수 원장**이 추적을 맡는다", "인수 원장은 요구와 시험 ID, version 목록, 명령, 문턱, 결과, 예외, 서명, 재시험 이력을 잇는다. 체크 표시만으로는 대신할 수 없다."],
  ]),
};

export const ACC_STEPS_SHORT: ShortExplainerSpec = {
  id: "acc-steps",
  tag: "검수 항목",
  question: "무슨 순서로 시험하나?",
  scenes: chain([
    ["inventory", "16대 고정", "먼저 지금 상태를 고정한다", "serial·firmware", "**inventory**가 기준선이다", "16대의 serial, rack, port, firmware, software를 inventory로 고정한다."],
    ["노드 시험", "health·부하", "노드 한 대씩 통과시킨다", "stress 통과", "**노드 시험** 다음에 통신이다", "노드 시험으로 health와 stress를 통과시킨다."],
    ["통신 확대", "쌍→16노드", "작은 묶음에서 넓힌다", "link·RDMA부터", "**통신 확대**는 작게 시작한다", "통신 확대는 link, RDMA, 노드 쌍에서 16노드 collective로 간다."],
    ["실제 작업", "checkpoint", "같은 조합으로 작업을 돌린다", "학습·추론", "**실제 작업**도 같은 manifest다", "storage checkpoint와 대표 학습·추론을 같은 manifest의 실제 작업으로 돌린다."],
    ["고장 시험", "하나씩 잃기", "부품을 하나씩 잃어 본다", "alarm·복구 시간", "**고장 시험**은 복구 시간을 적는다", "cable, 노드, feed, 냉각을 잃는 고장 시험에서 alarm과 작업 영향, 복구 시간을 적는다."],
    ["운영 재현", "runbook", "운영팀이 직접 실행한다", "restore·연락망", "**운영 재현**까지가 검수다", "끝으로 운영팀이 dashboard, runbook, restore, 예비품과 지원 연락을 직접 해 보는 운영 재현이 남는다."],
  ]),
};

export const ACC_CSAP_SHORT: ShortExplainerSpec = {
  id: "acc-csap",
  tag: "인증 범위",
  question: "납품하면 인증인가?",
  scenes: chain([
    ["서버 납품", "GPU·rack", "장비를 넘긴 사실", "기술 검수 대상", "**서버 납품**만으로는 모자란다", "서버 납품은 GPU server와 rack을 넘긴 사실이다."],
    ["서비스", "cloud 제공", "CSAP가 보는 것은 서비스다", "정보보호 기준", "**서비스** 단위로 평가한다", "CSAP는 제공하는 cloud 서비스가 정보보호 기준을 지키는지 평가한다."],
    ["증서 확인", "KISA 안내", "범위는 현재 문서로 본다", "등급·유효 범위", "**증서 확인**으로 범위를 닫는다", "RFP에서는 대상 서비스, 등급, 유효 범위, 하도급, 데이터 위치, 운영 통제를 증서 확인과 안내서로 본다."],
    ["별도 행", "따로 추적", "기술 기능과 인증 주장", "섞지 않음", "**별도 행**으로 추적한다", "BOM의 보안 기능과 서비스 인증 주장은 별도 행으로 추적한다."],
  ]),
};

export const ACC_SOAK_SHORT: ShortExplainerSpec = {
  id: "acc-soak",
  tag: "운영 위험",
  question: "시험 통과 뒤 무엇을 남길까?",
  scenes: chain([
    ["한 번 pass", "짧은 측정", "초기 기준선을 얻었다", "benchmark", "**한 번 pass**는 기준선일 뿐이다", "짧은 benchmark의 한 번 pass는 초기 성능 기준선이다."],
    ["남는 위험", "열·link", "시간이 지나야 보인다", "ECC·checkpoint", "**남는 위험**이 따로 있다", "장시간 열 포화, 간헐 ECC·link 오류, checkpoint 복구, patch 뒤 성능 후퇴는 남는 위험이다.", "warn"],
    ["soak 시험", "긴 부하", "오래 돌리며 기록한다", "같은 시간축", "**soak 시험**으로 오래 본다", "soak 시험에서는 대표 작업을 여러 시간 돌리며 전력, 온도, 오류 counter를 함께 적는다."],
    ["재검증", "변경 뒤", "바뀌면 다시 시험한다", "감시 문턱 포함", "**재검증**을 운영 계획에 넣는다", "firmware, driver, network, storage가 바뀌면 재검증하고 감시 문턱도 운영 계획에 둔다."],
  ]),
};
