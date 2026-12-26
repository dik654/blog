import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자를 위에서 아래로 잇는 작은 흐름. 아직 다루지 않은 상자는 흐리게 두고 장면마다 하나 또는 둘씩 켠다. */
type Box = readonly [label: string, role: string, tone?: ShortTone];
type Step = readonly [label: string, title: string, subtitle: string, count: number, takeaway: string, narration: string, mentions: readonly string[]];

function scenes(boxes: readonly Box[], steps: readonly Step[]) {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({ id: `b${i}`, label, role, x: 2, y: R[i], w: 284, tone }));
  return steps.map(([label, title, subtitle, count, takeaway, narration, mentions], index) => {
    const before = index === 0 ? 0 : steps[index - 1][3];
    return {
      label, title, subtitle,
      diagram: {
        nodes: nodes.map((node, i) => (i < count ? node : { ...node, tone: "muted" as const })),
        edges: nodes.slice(1).map((node, i) => ({ from: `b${i}`, to: node.id })),
        highlight: nodes.slice(before, count).map((node) => node.id),
      },
      takeaway, narration, mentions,
    };
  });
}

/** 본문 대응: black-box. */
export const NCA_BOX_SHORT: ShortExplainerSpec = {
  id: "nca-box",
  tag: "네 구간",
  question: "작업은 어디를 지날까?",
  scenes: scenes(
    [["요구", "계산과 data 이동"], ["기반", "장치·통로·전력·냉각"], ["배치", "장치 묶음을 내줌"], ["운영", "보고 격리하고 복구", "accent"]],
    [
      ["준비", "필요한 것을 정하고 자원을 마련한다", "첫째·둘째 구간", 2, "**요구**를 정한 뒤 **기반**을 준비한다", "요구 구간에서 계산과 data 이동을 정하고, 기반 구간에서 연산 장치와 통로, 전기와 열 제거를 마련한다.", ["요구", "기반"]],
      ["배치", "필요한 장치를 한 작업에 내준다", "셋째 구간", 3, "**배치**는 장치 묶음을 한 작업에 준다", "배치 구간은 여러 사용자의 요청 가운데 필요한 장치 묶음을 한 작업에 내준다.", ["배치"]],
      ["운영", "지표를 보고 격리한 뒤 되돌린다", "넷째 구간", 4, "**운영**까지 지나야 작업이 끝난다", "운영 구간은 온도·오류·대기·처리량을 보고 고장 난 자원을 격리한 뒤 되돌린다.", ["운영"]],
    ],
  ),
};

/** 본문 대응: case. 50칸은 학습 장부의 크기이며 실제 출제 수 예측이 아니다. */
export const NCA_COUNT_SHORT: ShortExplainerSpec = {
  id: "nca-count",
  tag: "학습 장부",
  question: "50칸을 어떻게 나눌까?",
  scenes: scenes(
    [["AI 기초 19칸", "50 × 38%"], ["AI 인프라 20칸", "50 × 40%"], ["AI 운영 11칸", "50 × 22%", "accent"], ["합계 50칸", "빠진 영역 없음", "store"]],
    [
      ["기초", "AI 기초에 19칸을 둔다", "비중 38%", 1, "**AI 기초 19칸**", "50칸 장부에 비중 38%를 곱하면 AI 기초 19칸이다.", ["AI 기초 19칸"]],
      ["인프라", "AI 인프라에 20칸을 둔다", "비중 40%", 2, "**AI 인프라 20칸**이 가장 크다", "비중 40%는 AI 인프라 20칸이 된다.", ["AI 인프라 20칸"]],
      ["운영", "운영 22%를 빼먹지 않는다", "11칸", 3, "**AI 운영 11칸**을 따로 둔다", "비중 22%는 AI 운영 11칸이다. GPU 제품만 공부하다 빠뜨리는 것을 막는다.", ["AI 운영 11칸"]],
      ["검산", "세 칸의 합이 다시 50이다", "19 + 20 + 11", 4, "**합계 50칸**은 출제 수 예측이 아니다", "합계 50칸이 맞는지 검산한다. 실제 시험이 이 수만큼 낸다는 뜻은 아니다.", ["합계 50칸"]],
    ],
  ),
};

/** 본문 대응: picture. */
export const NCA_DOOR_SHORT: ShortExplainerSpec = {
  id: "nca-door",
  tag: "첫 확인 문",
  question: "어디부터 열까?",
  scenes: scenes(
    [["장치 진단 실패", "장치·연결 경로부터", "accent"], ["GPU가 흩어짐", "자원 할당 규칙"], ["실행 뒤 지연·발열", "저장·열 제거 경로"]],
    [
      ["장치", "장치가 실패하면 그 장치부터 본다", "첫째 문", 1, "**장치 진단 실패**면 배치보다 장치 먼저", "장치 진단 실패가 나면 작업 배치보다 그 장치의 상태와 연결 경로를 먼저 본다.", ["장치 진단 실패"]],
      ["배치", "장치는 정상인데 GPU가 흩어진 경우", "둘째 문", 2, "**GPU가 흩어짐**이면 할당 규칙을 본다", "필요한 여덟 장이 따로 있어 GPU가 흩어짐 상태라면 자원 할당 규칙을 본다.", ["GPU가 흩어짐"]],
      ["실행 중", "시작한 뒤 기다리거나 뜨거워지는 경우", "셋째 문", 3, "**실행 뒤 지연·발열**은 원인 단정이 아니다", "실행 뒤 지연·발열이 보이면 저장 경로와 열 제거를 본다. 첫 확인 지점일 뿐 원인을 단정하지 않는다.", ["실행 뒤 지연·발열"]],
    ],
  ),
};

/** 본문 대응: need. */
export const NCA_PROOF_SHORT: ShortExplainerSpec = {
  id: "nca-proof",
  tag: "두 증거",
  question: "합격이면 충분할까?",
  scenes: scenes(
    [["자격 합격", "설명하는 폭"], ["설계 요구", "BOM·전력·검수"], ["실물 증거", "명령·원장·복구", "accent"]],
    [
      ["시험", "시험은 설명하는 폭을 본다", "entry-level 자격", 1, "**자격 합격**은 설명의 폭을 확인한다", "Study Guide의 목표 동사는 설명과 식별이 중심이다. 자격 합격은 그 폭의 확인이다.", ["자격 합격"]],
      ["설계", "현장은 요구를 설계로 바꾸라고 한다", "BOM·topology·검수", 2, "**설계 요구**는 설명보다 깊다", "설계 요구는 workload를 BOM, network topology, 전력·냉각, 검수로 바꾸는 일이다.", ["설계 요구"]],
      ["증거", "실물 증거를 따로 붙인다", "안다에서 해봤다로", 3, "**실물 증거**가 있어야 해봤다에 가깝다", "실제 명령 출력, 설계 원장, 장애 복구 기록이라는 실물 증거를 자격 옆에 붙인다.", ["실물 증거"]],
    ],
  ),
};

/** 본문 대응: names. */
export const NCA_NAMES_SHORT: ShortExplainerSpec = {
  id: "nca-names",
  tag: "세 도구",
  question: "세 도구의 이름은?",
  scenes: scenes(
    [["시험 청사진", "범위와 비중"], ["증거 지도", "목표마다 산출물"], ["역할 경계", "설명과 수행의 선", "accent"]],
    [
      ["청사진", "무엇을 어느 비중으로 보는지", "exam blueprint", 1, "**시험 청사진**은 공식 범위표다", "시험 청사진은 무엇을 어느 비중으로 확인하는지 밝힌 공식 범위표다.", ["시험 청사진"]],
      ["지도", "목표를 명령과 출력에 잇는다", "evidence map", 2, "**증거 지도**는 개인 학습표다", "증거 지도는 각 목표를 사례, 명령, 보관할 출력에 연결한다.", ["증거 지도"]],
      ["경계", "설명할 범위와 직접 할 범위", "role boundary", 3, "**역할 경계**는 주장과 증거를 맞추는 선이다", "역할 경계는 Associate가 설명할 범위와 현장 담당자가 직접 배포하고 복구할 범위를 나눈다.", ["역할 경계"]],
    ],
  ),
};

/** 본문 대응: mechanism. */
export const NCA_LOOP_SHORT: ShortExplainerSpec = {
  id: "nca-loop",
  tag: "학습 고리",
  question: "목표 하나를 어떻게?",
  scenes: scenes(
    [["설명", "16-GPU 사건으로"], ["실행", "명령이나 계산 하나"], ["증거", "원본 출력·실패 판독", "store"], ["복습", "P0 원장에 연결", "accent"]],
    [
      ["설명", "목표 하나를 사건으로 설명한다", "공식 목표 한 줄", 1, "**설명**부터 시작한다", "공식 목표 한 줄을 골라 16-GPU 사건으로 설명해 본다.", ["설명"]],
      ["실행", "설명이 맞는지 직접 확인한다", "명령 또는 계산", 2, "**실행**으로 설명을 검사한다", "설명이 맞는지 확인할 명령이나 계산 하나를 실행한다.", ["실행"]],
      ["남김", "출력을 남기고 원장에 잇는다", "다음 복습의 자리", 4, "**증거**를 남기고 **복습**할 곳을 적는다", "원본 출력과 실패 판독을 증거로 저장하고, 어느 P0 원장으로 이어지는지 적어 복습한다.", ["증거", "복습"]],
    ],
  ),
};

/** 본문 대응: source. */
export const NCA_GUIDE_SHORT: ShortExplainerSpec = {
  id: "nca-guide",
  tag: "Study Guide",
  question: "문서로 무엇을 점검?",
  scenes: scenes(
    [["공식 문서", "2026년 1월 Study Guide"], ["첫 점검 넷", "GPU·model·할당·health", "accent"], ["P0 실습", "node 통신·성능"]],
    [
      ["문서", "공식 문서가 범위와 역할을 정한다", "AI workload와 운영", 1, "**공식 문서**의 역할은 협력해 기여하는 수준", "공식 문서는 AI workload, network, scheduling, monitoring을 범위에 넣고 역할을 운영에 기여하는 수준으로 둔다.", ["공식 문서"]],
      ["점검", "네 가지를 서로 다른 출력으로 남긴다", "첫 실물 점검", 2, "**첫 점검 넷**을 서로 다른 출력으로 남긴다", "GPU 노출, model 준비, 자원 할당, 기본 health의 첫 점검 넷을 각각 다른 출력으로 남긴다.", ["첫 점검 넷"]],
      ["다음", "통신과 성능은 별도 실습에서 본다", "첫 점검 다음", 3, "node 사이 통신은 **P0 실습**에서 확인한다", "node 사이 통신과 실제 workload 성능은 P0 실습에서 따로 확인한다.", ["P0 실습"]],
    ],
  ),
};

/** 본문 대응: comparison. 2026-11-02 확인 값. */
export const NCA_NEXT_SHORT: ShortExplainerSpec = {
  id: "nca-next",
  tag: "다음 단계",
  question: "다음 시험은 다를까?",
  scenes: scenes(
    [["NCA-AIIO", "50문항·60분·125달러"], ["NCP-AII", "120분·400달러"], ["NCP-AIO", "30문항+lab 3개", "accent"]],
    [
      ["지금", "Associate는 객관식 50문항이다", "원격 감독, 2년", 1, "**NCA-AIIO**는 60분 50문항이다", "2026-11-02 확인 기준 NCA-AIIO는 영어 50문항, 60분, 미화 125달러, 유효기간 2년이다.", ["NCA-AIIO"]],
      ["구축", "AII는 설치와 검증으로 내려간다", "70~75문항", 2, "**NCP-AII**는 2~3년 경험을 권장한다", "NCP-AII는 server·network 설치와 검증을 다루며 120분, 70~75문항, 400달러다.", ["NCP-AII"]],
      ["운영", "AIO는 lab을 함께 푼다", "500달러", 3, "**NCP-AIO**는 개념 고르기만으로 안 된다", "NCP-AIO는 객관식 30문항과 hands-on lab 3개를 120분에 풀고 500달러다.", ["NCP-AIO"]],
    ],
  ),
};

/** 본문 대응: limits. */
export const NCA_LIMIT_SHORT: ShortExplainerSpec = {
  id: "nca-limit",
  tag: "자격의 한계",
  question: "자격이 못 하는 일은?",
  scenes: scenes(
    [["자격", "기초를 검증"], ["설계·승인", "BOM·RFP·시설", "warn"], ["인수", "FAT·SAT·고객", "warn"], ["두 줄 기록", "검증과 역설계를 분리", "accent"]],
    [
      ["설계", "수량과 시설은 따로 설계한다", "시험 밖", 2, "**자격**이 **설계·승인**을 대신하지 않는다", "자격이 있어도 switch·cable 수량, storage, 냉각 같은 설계·승인은 따로 해야 한다.", ["자격", "설계·승인"]],
      ["인수", "인수 시험은 프로젝트 역량이다", "가격·납기 포함", 3, "**인수**도 시험 밖의 역량이다", "FAT·SAT와 고객 인수는 가격·납기와 함께 시험 밖의 프로젝트 역량이다.", ["인수"]],
      ["표기", "기록에서는 둘을 나눠 적는다", "주장과 증거", 4, "**두 줄 기록**으로 검증과 역설계를 나눈다", "기초를 검증했다는 줄과 공개 기준으로 case를 역설계했다는 줄, 곧 두 줄 기록을 따로 적는다.", ["두 줄 기록"]],
    ],
  ),
};
