import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const ADD: ShortExplainerSpec = {
  id: "gp21-add", tag: "덧셈", question: "7과 5를 어디에서 읽을까?",
  scenes: hardwareScenes(["보관할 값", "3번 자리"], [
    ["두 입력", "7과 5", "두 입력에서 수를 읽는다", "두 입력의 3번 자리에서 각각 7과 5를 읽는다."],
    ["더한 값", "12", "더한 값은 12다", "더한 값은 잠시 가까운 곳에 둔다."],
    ["결과 배열", "3번에 12", "결과 배열의 3번에 12를 쓴다", "결과 배열도 같은 3번 자리를 찾아 12를 기록한다."],
  ]),
};

// why
export const READY: ShortExplainerSpec = {
  id: "gp21-ready", tag: "번역", question: "실행할 장치가 바뀌면 어떻게 할까?",
  scenes: hardwareScenes(["보관할 값", "계산식"], [
    ["미리 번역", "맞는 장치", "미리 번역한 명령부터 찾는다", "미리 번역한 명령이 새 장치에 맞는지 본다."],
    ["중간 표현", "다시 번역", "중간 표현도 담아 둘 수 있다", "맞는 명령이 없으면 중간 표현을 읽어 새 장치에 맞게 바꿀 수 있다."],
    ["변환 시간", "첫 실행 비용", "변환 시간이 더 들 수 있다", "새 장치에서 쓸 명령을 만들면 변환 시간이 더 든다."],
  ]),
};

// names
export const NAME: ShortExplainerSpec = {
  id: "gp21-name", tag: "용어", question: "PTX와 cubin은 무엇을 담을까?",
  scenes: hardwareScenes(["보관할 값", "소스 코드"], [
    ["nvcc", "컴파일 지휘", "nvcc가 컴파일 단계를 고른다", "nvcc에 소스와 실행할 장치를 지정한다."],
    ["PTX", "가상 명령", "PTX는 계산을 가상 명령으로 적는다", "PTX의 계산을 대상에 맞게 한 번 더 바꾼다."],
    ["cubin", "장치 코드", "cubin에 장치 코드를 담는다", "기계 명령과 부가 정보를 cubin에 담는다."],
  ]),
};

// trace
export const INDEX: ShortExplainerSpec = {
  id: "gp21-index", tag: "번호", question: "0번 블록의 3번은 어디로 갈까?",
  scenes: hardwareScenes(["보관할 값", "블록 크기 4"], [
    ["앞선 블록", "0개", "앞선 블록이 없다", "앞선 블록 수 0에 블록 크기 4를 곱하면 건너뛸 원소는 없다."],
    ["스레드 번호", "3", "스레드 번호 3을 더한다", "스레드 번호를 더한 전체 위치도 3이다."],
    ["C[3]", "12", "C[3]에 합을 쓴다", "A와 B에서 7과 5를 읽어 C[3]에 12를 쓴다."],
  ]),
};

// classic-optimizations
export const OPT: ShortExplainerSpec = {
  id: "gp21-opt", tag: "최적화", question: "미리 계산해도 되는 값은 무엇일까?",
  scenes: hardwareScenes(["보관할 값", "자료형 고정"], [
    ["값의 크기", "4바이트", "값의 크기를 미리 안다", "이 예에서 실수 값의 크기는 4바이트로 정해져 있다."],
    ["네 개", "4 × 4", "네 개의 크기는 바뀌지 않는다", "네 개가 차지하는 크기도 컴파일할 때 계산할 수 있다."],
    ["상수 접기", "16바이트", "상수 접기로 16바이트를 얻는다", "상수 접기로 크기를 미리 구할 수 있지만 실행할 때 정할 블록 크기는 남겨 둔다."],
  ]),
};

// isa-analysis
export const TEST: ShortExplainerSpec = {
  id: "gp21-test", tag: "측정", question: "시간이 2% 줄었다면 왜 그럴까?",
  scenes: hardwareScenes(["보관할 값", "두 빌드"], [
    ["실행 이미지", "장치 일치", "실행 이미지부터 맞춘다", "실행 이미지와 실제 GPU가 맞는지 확인한다."],
    ["최종 명령", "자원 비교", "최종 명령과 자원을 비교한다", "최종 명령이 같아도 메모리 배치와 캐시 상태가 다를 수 있다."],
    ["반복 측정", "같은 입력", "반복 측정으로 차이를 확인한다", "같은 입력과 측정 범위로 반복 측정해 2%가 변동 범위를 벗어나는지 본다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "gp21-source", tag: "근거", question: "보고서의 24는 어느 함수 값일까?",
  scenes: hardwareScenes(["보관할 값", "자원 보고"], [
    ["파일 확인", "test.cubin", "파일 확인이 먼저다", "파일 확인 결과 이 자원 보고는 별도 test.cubin에서 나왔다."],
    ["함수 이름", "calculate", "함수 이름을 찾는다", "함수 이름은 calculate다. 덧셈 예와 구분한다."],
    ["보고값", "REG:24", "보고값 24의 범위를 한정한다", "보고값 24는 이 함수의 레지스터 수다. add의 배정량은 따로 확인한다."],
  ]),
};

// limits
export const CHECK: ShortExplainerSpec = {
  id: "gp21-check", tag: "정리", question: "덧셈 결과로 속도도 알 수 있을까?",
  scenes: hardwareScenes(["보관할 값", "7 더하기 5"], [
    ["입력 범위", "3번 유효", "입력 범위를 확인한다", "소스에서 원소 8개 중 3번은 입력 범위 안에 있다."],
    ["계산 결과", "12", "계산 결과를 대조한다", "문서의 명령에 같은 값을 넣어도 계산 결과는 12다."],
    ["성능 확인", "시간 필요", "성능 확인에는 측정이 필요하다", "성능 확인에는 같은 결과 외에 자원 사용량과 실행 시간도 필요하다."],
  ]),
};
