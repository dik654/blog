import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// mac-unit
export const PORT: ShortExplainerSpec = {
  id: "gp45-port", tag: "회로", question: "처음의 21은 어디서 왔을까?",
  scenes: hardwareScenes(["한 칸의 계산", "초기값 11"], [
    ["in_c", "11", "in_c에 11을 넣는다", "아직 더한 항이 없다. in_c에 초기값 11을 넣는다."],
    ["곱셈", "2×5=10", "곱셈에서 10을 얻는다", "in_a에 2를 넣고 in_b에 5를 넣는다. 이 둘이 곱셈의 입력이다."],
    ["out_d", "11+10=21", "out_d로 21이 나온다", "2와 5의 곱 10을 더하면 out_d에 첫 결과 21이 나온다."],
  ]),
};

// build
export const BUILD: ShortExplainerSpec = {
  id: "gp45-build", tag: "준비", question: "한 칸의 계산을 어디서 확인할까?",
  scenes: hardwareScenes(["한 칸의 계산", "고정한 판본"], [
    ["칩야드", "환경 설치", "칩야드 환경을 갖춘다", "같은 설정을 쓰도록 제미니 판본과 맞는 칩야드 환경을 준비한다."],
    ["시험 코드", "실행 파일", "시험 코드를 빌드한다", "칩야드에서 공식 시험 코드를 빌드한다."],
    ["시뮬레이터", "클록 단위", "시뮬레이터를 만든다", "시험 코드를 실행할 시뮬레이터를 만든다. 한 칸만 따로 살피려면 별도의 시험이 필요하다."],
  ]),
};

// boundary
export const MESH: ShortExplainerSpec = {
  id: "gp45-mesh", tag: "격자", question: "한 칸이 모이면 모두 몇 개일까?",
  scenes: hardwareScenes(["한 칸의 계산", "타일당 한 칸"], [
    ["가로", "16열", "가로로 16칸을 둔다", "기본 설정에서는 타일 하나에 처리 요소가 하나다. 가로로 타일 16개를 둔다."],
    ["세로", "16행", "세로로 16줄을 둔다", "세로로도 타일을 16개씩 둔다. 왼쪽에서 온 입력은 오른쪽으로 보낸다."],
    ["전체", "256칸", "전체는 16×16칸이다", "16칸짜리 줄을 16개 연결하면 전체는 256칸이다. 다른 설정이면 칸 수도 달라질 수 있다."],
  ]),
};

// paper-gemmini
export const SOURCE: ShortExplainerSpec = {
  id: "gp45-source", tag: "근거", question: "42를 구하면 속도도 알 수 있을까?",
  scenes: hardwareScenes(["한 칸의 계산", "정수 계산"], [
    ["소스", "8c3f992", "소스는 배선을 보여 준다", "고정한 소스에서 한 칸이 같은 회로를 두 방식에 쓰는 과정을 확인한다."],
    ["논문", "시스템 평가", "논문은 시스템을 평가했다", "논문에서는 메모리와 소프트웨어까지 갖춘 가속기를 평가했다."],
    ["측정 범위", "저자 설정", "측정 범위는 저자의 구성이다", "저자가 보고한 속도는 정해진 측정 범위에서 얻은 결과다. 한 칸에서 42를 얻었다는 사실만으로 속도를 알 수는 없다."],
  ]),
};
