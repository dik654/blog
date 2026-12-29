import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp01-incident", tag: "시작", question: "가중치만 들어가면 될까?",
  scenes: hardwareScenes(["모델 파일", "22 GB"], [
    ["카드 24 GB", "후보 A", "카드 24 GB에 모델을 올린다", "후보 A의 표기 용량을 놓고 본 예다."],
    ["가중치", "22 GB", "가중치가 들어가도 첫 요청은 막힐 수 있다", "가중치만 올리는 데까지는 문제가 없다."],
    ["카드 여유", "2 GB", "카드 여유 2 GB가 첫 시험에서 모자랐다", "카드 여유보다 여덟 요청의 기록이 크다."],
  ]),
};

// path
export const PATH: ShortExplainerSpec = {
  id: "gp01-path", tag: "작업", question: "계산이 끝나려면?",
  scenes: hardwareScenes(["모델 파일", "자료 한 벌"], [
    ["작업 자료", "기록 추가", "작업 자료에는 요청별 기록도 있다", "공유할 자료에 각 요청의 기록을 더한다."],
    ["계산 시간", "이동량 대조", "계산 시간과 옮기는 시간을 나눠 잰다", "이동량 대조에는 카드 사이의 통신도 들어간다."],
    ["운영 조건", "전력과 냉각", "운영 조건까지 맞아야 일을 끝낸다", "전력과 냉각이 부족하면 오래 돌리기 어렵다."],
  ]),
};

// number
export const NUMBER: ShortExplainerSpec = {
  id: "gp01-number", tag: "여유", question: "요청 여덟 개가 들어갈까?",
  scenes: hardwareScenes(["모델 파일", "22 GB"], [
    ["요청당 기록", "0.4 GB", "요청당 기록은 0.4 GB로 가정한다", "여덟 요청이 같은 모델을 읽어도 요청당 기록은 각각 필요하다."],
    ["8개 요청", "3.2 GB", "8개 요청의 기록만 3.2 GB다", "0.4 GB를 여덟 번 더하면 3.2 GB다."],
    ["필요한 양", "25.2 GB", "필요한 양이 24 GB를 넘어선다", "22 GB에 3.2 GB를 더한 25.2 GB에는 임시 공간도 아직 빠져 있다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp01-why", tag: "이유", question: "같은 카드면 결과도 같을까?",
  scenes: hardwareScenes(["모델 파일", "한 장에 적재"], [
    ["실행 가능", "첫 조건", "실행 가능 여부는 첫 조건이다", "저장할 자리가 모자라면 첫 조건에서 막힌다."],
    ["입력 변화", "지연 재측정", "입력 변화에 따라 걸리는 시간도 다르다", "입력 변화가 큰 작업은 늦게 끝나는 요청도 따져 본다."],
    ["설치 환경", "장애 시험", "설치 환경에 맞게 부하와 장애 대응을 시험한다", "같은 카드라도 설치 환경에 따라 전력과 냉각의 제약이 다르다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp01-names", tag: "용어", question: "사양표에서 무엇을 찾을까?",
  scenes: hardwareScenes(["모델 파일", "장치에 적재"], [
    ["저장 용량", "VRAM·HBM", "저장 용량에서 실제 사용분을 살핀다", "VRAM·HBM의 표기값 중 실행에 쓸 수 있는 크기를 확인한다."],
    ["대역폭", "초당 이동량", "대역폭은 1초에 옮길 수 있는 양이다", "초당 이동량과 초당 계산량의 최대치는 따로 적는다."],
    ["장착 형태", "발열과 지원", "장착 형태와 열 설계 전력도 확인한다", "발열과 지원 조건에 따라 냉각비와 교체 비용이 달라진다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp01-mechanism", tag: "비교", question: "두 시험을 어떻게 맞출까?",
  scenes: hardwareScenes(["모델 파일", "같은 버전"], [
    ["모델 버전", "서로 일치", "모델 버전을 먼저 맞춘다", "모델 버전이 같아야 같은 계산을 비교할 수 있다."],
    ["정밀도", "같은 자료형", "정밀도가 바뀌면 계산과 메모리도 바뀐다", "같은 자료형을 지원하는지 실제 실행 경로에서 확인한다."],
    ["시험 입력", "같은 요청", "시험 입력까지 맞춰야 차이를 해석할 수 있다", "같은 요청에 걸린 시간과 전력을 기록한다."],
  ]),
};

// consumer
export const GEFORCE: ShortExplainerSpec = {
  id: "gp01-geforce", tag: "소비자용", question: "큰 카드가 늘 유리할까?",
  scenes: hardwareScenes(["모델 파일", "한 장에 배치"], [
    ["RTX 4090", "24 GB", "RTX 4090은 24 GB GDDR6X를 쓴다", "RTX 4090의 기준 설계를 확인한 값이다."],
    ["RTX 5090", "32 GB", "RTX 5090은 32 GB GDDR7을 쓴다", "RTX 5090은 세대와 메모리 종류도 다르다."],
    ["장착할 곳", "전원과 냉각", "장착할 곳에 따라 실제 운용 조건이 다르다", "전원과 냉각, 화면 연결과 지원 조건을 맞춰야 두 제품을 비교할 수 있다."],
  ]),
};

// datacenter
export const SERVER: ShortExplainerSpec = {
  id: "gp01-server", tag: "서버용", question: "카드를 여러 장 쓴다면?",
  scenes: hardwareScenes(["모델 파일", "여러 장에 분할"], [
    ["서버 카드", "A100·H100", "서버 카드의 세부 모델을 확인한다", "A100·H100의 이름만으로는 장착할 시스템을 알 수 없다."],
    ["장치 연결", "PCIe·SXM", "장치 연결과 전력 한도를 대조한다", "PCIe·SXM 구분과 GPU 사이의 통신망을 확인한다."],
    ["전체 합산", "실측 시간", "전체 합산에 걸리는 시간을 따로 잰다", "실측 시간은 보낼 양과 연결 구조, 통신 알고리즘을 맞춰야 비교할 수 있다."],
  ]),
};

// blockchain
export const WORK: ShortExplainerSpec = {
  id: "gp01-work", tag: "비용", question: "완료한 일의 단가는?",
  scenes: hardwareScenes(["모델 파일", "작업 한 건"], [
    ["기간 총비용", "장비와 운영", "기간 총비용에 전력과 냉각 비용을 넣는다", "장비와 운영에 쓴 비용을 같은 기간으로 환산한다."],
    ["유효 결과", "품질과 지연", "유효 결과는 품질과 지연 목표를 통과했다", "품질과 지연이 기준에 못 미친 결과는 개수에서 뺀다."],
    ["건당 비용", "총비용 ÷ 건수", "실패가 잦으면 건당 비용이 올라간다", "건당 비용의 분모가 줄면 가격이 낮은 장비도 불리할 수 있다."],
  ]),
};

// release-gate
export const PURCHASE: ShortExplainerSpec = {
  id: "gp01-purchase", tag: "결정", question: "무엇을 재고 고를까?",
  scenes: hardwareScenes(["모델 파일", "성능 시험"], [
    ["시험 조건", "예열과 동기화", "시험 조건을 후보마다 같게 둔다", "예열과 동기화 시점을 맞추고 입력과 전력 한도를 기록한다."],
    ["p95 지연", "처리량과 대조", "p95 지연과 처리량을 같이 잰다", "p95 지연으로 오래 걸리는 요청의 응답 시간을 살핀다."],
    ["최종 선택", "복구와 비용", "복구와 비용, 늘어날 수요까지 비교한다", "최종 선택 때는 견적을 받은 날짜와 전기 요금도 남긴다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp01-lab", tag: "실습", question: "느려진 원인을 어떻게 찾을까?",
  scenes: hardwareScenes(["모델 파일", "예시 출력"], [
    ["정상 기록", "1400 W 한도", "정상 기록의 제한값을 확인한다", "예시의 B300은 1400 W 한도에 61°C이고 진단을 통과했다."],
    ["속도 저하", "1000 W 한도", "1000 W 한도인 다른 장치가 과열됐다", "84°C와 속도 저하, Xid 79가 함께 기록됐다."],
    ["다시 측정", "조건 복원", "조건 복원 뒤 성능을 다시 측정한다", "전력과 냉각, PCIe와 장치 상태를 점검한 뒤 같은 조건에서 다시 측정한다."],
  ]),
};
