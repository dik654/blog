import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp02-incident", tag: "실패", question: "왜 한 장으로 모자랄까?",
  scenes: hardwareScenes(["모델 파일", "BF16 70B"], [
    ["가중치", "130.4 GiB", "가중치가 130.4 GiB를 차지한다", "192 GB급에는 가중치가 들어간다."],
    ["동시 요청", "8개", "동시 요청 여덟 개의 기록이 쌓인다", "동시 요청마다 32K 문맥을 따로 기억한다."],
    ["필요 용량", "210.4 GiB", "필요 용량이 192 GB를 넘었다", "210.4 GiB에는 임시 계산 공간도 아직 빠져 있다."],
  ]),
};

// path
export const PATH: ShortExplainerSpec = {
  id: "gp02-path", tag: "계획", question: "후보를 어디서 구할까?",
  scenes: hardwareScenes(["모델 파일", "평소와 급증"], [
    ["자체 시설", "두 곳", "자체 시설 두 곳이 평소 요청을 맡는다", "두 곳에 실제로 설치할 수 있는지 확인한다."],
    ["추가 수요", "클라우드", "추가 수요는 클라우드에서 처리한다", "클라우드에서 해당 지역의 할당량을 확보한다."],
    ["같은 시험", "기능과 품질", "같은 시험으로 기능과 품질을 확인한다", "기능과 품질을 맞춰야 응답 시간과 비용도 비교할 수 있다."],
  ]),
};

// number
export const NUMBER: ShortExplainerSpec = {
  id: "gp02-number", tag: "합계", question: "요청 기록은 얼마나 커질까?",
  scenes: hardwareScenes(["모델 파일", "기록 추가"], [
    ["토큰 하나", "0.3125 MiB", "토큰 하나에 0.3125 MiB가 든다", "층 80개에 헤드 8개를 둔 예에서 토큰 하나의 키와 값 크기다."],
    ["요청 하나", "10 GiB", "요청 하나에 32,768칸을 기록한다", "0.3125 MiB에 토큰 수를 곱하면 10 GiB다."],
    ["여덟 요청", "80 GiB", "여덟 요청의 80 GiB를 모델에 더한다", "130.4 GiB에 80 GiB를 더하면 최소 210.4 GiB다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp02-why", tag: "이유", question: "칩이 빨라도 왜 멈출까?",
  scenes: hardwareScenes(["모델 파일", "실행 대상"], [
    ["설치 조건", "구매 또는 임대", "설치 조건부터 다르다", "구매 또는 임대가 가능해야 장치를 쓸 수 있다."],
    ["나눠 계산", "통신 발생", "나눠 계산하면 장치끼리 결과를 주고받는다", "통신 발생 횟수에 따라 응답 시간도 달라진다."],
    ["필수 기능", "실행 확인", "필수 기능이 빠지면 목표 시간을 재현하기 어렵다", "컴파일러가 필요한 연산을 지원하는지 실행 확인이 필요하다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp02-names", tag: "범위", question: "사양을 어떻게 읽을까?",
  scenes: hardwareScenes(["모델 파일", "메모리에 적재"], [
    ["사용 가능량", "HBM", "HBM의 사용 가능량을 본다", "예약한 부분을 고려해 HBM의 남은 공간을 구한다."],
    ["고속 연결", "스케일업", "고속 연결 안에 자주 통신할 장치를 둔다", "스케일업 범위를 넘으면 외부 통신망이 필요할 수 있다."],
    ["실행 환경", "컴파일러", "실행 환경의 커널 지원도 확인한다", "컴파일러와 배치 처리 기능을 실제로 시험한다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp02-mechanism", tag: "예시", question: "비교할 입력은 무엇일까?",
  scenes: hardwareScenes(["모델 파일", "같은 버전"], [
    ["정밀도", "BF16", "정밀도는 BF16으로 정한다", "모든 후보에서 BF16 모델을 실행한다."],
    ["문맥 길이", "32K", "문맥 길이를 32K로 맞춘다", "문맥 길이가 달라지면 기록할 양도 달라진다."],
    ["요청 수", "동시에 8개", "요청 수를 맞추고 계산을 시작한다", "동시에 8개를 처리할 때 걸린 시간을 비교한다."],
  ]),
};

// form-factor
export const PLACEMENT: ShortExplainerSpec = {
  id: "gp02-placement", tag: "장소", question: "어디에 놓을 수 있을까?",
  scenes: hardwareScenes(["모델 파일", "배치할 곳"], [
    ["서버 모듈", "직접 설치", "서버 모듈과 기판 규격을 맞춘다", "직접 설치하려면 기판과 펌웨어 조합도 확인한다."],
    ["통합 랙", "전력과 냉각", "통합 랙은 시설 용량이 맞아야 한다", "전력과 냉각, 바닥 하중과 정비 공간이 필요하다."],
    ["임대", "지역별 수량", "임대 후보는 지역별 수량을 확인한다", "지역별 수량과 예약 단위가 맞아야 쓸 수 있다."],
  ]),
};

// software-axis
export const FEATURES: ShortExplainerSpec = {
  id: "gp02-features", tag: "기능", question: "열린 모델이 제대로 동작할까?",
  scenes: hardwareScenes(["모델 파일", "파일 일치"], [
    ["정확도", "같은 평가 자료", "정확도부터 대조한다", "같은 평가 자료에서 허용 오차 안에 드는지 확인한다."],
    ["대체 실행", "CPU 확인", "대체 실행으로 느려진 연산을 찾는다", "가속기에서 CPU로 옮겨간 대체 실행이 있는지 본다."],
    ["기능 대조", "접두사 캐시", "접두사 캐시가 빠지면 같은 조건이 아니다", "기능 대조 뒤에 준비된 상태와 첫 시작을 따로 잰다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp02-lab", tag: "실습", question: "장치가 보이면 충분할까?",
  scenes: hardwareScenes(["모델 파일", "시험한 파일"], [
    ["장치 8개", "조회 결과", "장치 8개를 찾은 예다", "조회 결과로는 실제 계산이 어디서 실행됐는지 알 수 없다."],
    ["실행 기록", "CPU 사용", "실행 기록에서 미지원 연산이 드러났다", "지원하지 않는 연산 때문에 CPU 사용이 발생했다."],
    ["품질 실패", "비교 제외", "품질 실패를 고친 뒤 다시 측정한다", "캐시도 지원하지 않고 품질 실패까지 나서 이번 결과는 비교에서 뺀다."],
  ]),
};
