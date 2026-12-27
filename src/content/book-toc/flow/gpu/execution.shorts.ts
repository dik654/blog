import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { expand, follow } from "./work.ts";

export const GPU_EXECUTION_SHORT = {
  id: "gh-run",
  tag: "2권 GPU 실행",
  question: "일을 맡긴 뒤 어디에서 시간을 쓸까?",
  scenes: follow([
    {
      target: null, node: ["전체 요청", "결과가 올 때", "100 ms"],
      title: "사용자가 기다린 시간을 먼저 잰다",
      subtitle: "요청 한 건에 100 ms가 드는 예다",
      values: ["준비부터 출력", "두 시각의 차이를 잰다", "총 100 ms"],
      takeaway: "**전체 요청**이 끝나는 때는 결과를 받아 쓸 수 있는 순간이다.",
      narration: "준비부터 출력까지 총 100 ms가 걸린다고 가정한다. 이 시간을 줄이려면 먼저 CPU가 일을 준비하고 옮기는 구간과 GPU에서 계산하는 구간을 나눈다.",
      mentions: ["전체 요청", "100 ms"],
    },
    {
      target: "launch", node: ["실행과 배치", "계산 구간", "커널 60 ms"],
      title: "장치에서 실제로 계산한 구간을 찾는다",
      subtitle: "GPU에 맡긴 계산을 커널이라고 한다",
      values: ["전체 100 ms", "준비와 복사, 대기에 40 ms", "계산 60 ms"],
      takeaway: "커널 안에서 줄일 수 있는 시간은 **60 ms** 중 일부다.",
      narration: "전체 100 ms에서 준비와 복사, 대기와 출력에 걸린 40 ms를 빼면 계산 60 ms가 남는다. 이제 어떤 작업을 어떤 실행 단위가 맡는지 확인한다.",
      mentions: ["전체 100 ms", "계산 60 ms"],
    },
    {
      target: "diagnosis", node: ["지연 진단", "메모리 경로", "읽고 쓴 160 GB"],
      title: "계산 중 메모리로 간 양을 따진다",
      subtitle: "중간 저장소가 요청의 20%를 처리한다고 둔다",
      values: ["요청 200 GB", "200 GB × 0.8 = 160 GB", "메모리 160 GB"],
      takeaway: "계산과 **메모리** 중 어느 쪽의 처리 한계에 가까운지 비교한다.",
      narration: "L2 캐시에 보낸 요청 200 GB 가운데 20%가 거기서 끝난다고 단순화한다. 나머지 160 GB가 장치 메모리로 간다. 이렇게 센 양과 걸린 시간을 함께 봐야 병목 후보를 좁힐 수 있다.",
      mentions: ["200 GB", "160 GB"],
    },
    {
      target: "kernels", node: ["행렬과 커널", "개선 뒤 시간", "총 70 ms"],
      title: "계산을 두 배 빠르게 해 본다",
      subtitle: "다른 구간은 유지한다고 가정한다",
      values: ["계산 60 ms", "40 ms + 30 ms = 70 ms", "요청 70 ms"],
      takeaway: "커널이 두 배 빨라져도 **전체 요청**은 30 ms만 줄어든다.",
      narration: "계산 방법을 바꿔 커널 시간이 기존 60 ms에서 30 ms가 됐다고 가정한다. 나머지 40 ms를 더하면 총 70 ms다. 다음 단축 후보를 찾을 때도 결과를 받는 순간까지 다시 잰다.",
      mentions: ["전체 요청", "70 ms", "30 ms"],
    },
  ], expand(["GPU", "GPU 실행"], 2)),
} satisfies ShortExplainerSpec;

export const GPU_LAUNCH_SHORT = {
  id: "gh-launch",
  tag: "실행과 배치",
  question: "배열의 37번은 누가 더할까?",
  scenes: follow([
    {
      target: null, node: ["배열 두 개", "원소마다 4 B", "각 64개"],
      title: "같은 번호의 원소를 하나씩 더한다",
      subtitle: "0번부터 63번까지 자리를 만든다",
      values: ["64개씩 두 배열", "각 배열에서 4바이트씩 읽는다", "덧셈 64번"],
      takeaway: "**배열 두 개**를 더하는 일은 서로 다른 64칸에 답을 쓰는 일이다.",
      narration: "배열 두 개에서 번호가 같은 값을 하나씩 꺼낸다. 원소가 각 64개이므로 덧셈 64번을 나눠 맡길 수 있다. 한 자리가 쓰는 결과는 다른 자리가 쓰는 결과와 다르다.",
      mentions: ["배열 두 개", "덧셈 64번"],
    },
    {
      target: "submit-measure", node: ["제출과 측정", "읽고 쓸 양", "768바이트"],
      title: "배열의 시작점에서 37번을 찾는다",
      subtitle: "각 배열에서 같은 수만큼 건너뛴다",
      values: ["번호 37", "37 × 4 = 148바이트", "148바이트 뒤"],
      takeaway: "**148바이트** 뒤에서 꺼낸 두 값을 더해 결과 배열의 같은 위치에 쓴다.",
      narration: "번호 37은 첫 원소보다 148바이트 뒤에 있다. 이런 일을 64번 반복하면 두 입력을 읽고 한 출력을 쓰는 양은 768바이트다. 이 범위와 실제로 시간을 재는 범위를 구분한다.",
      mentions: ["번호 37", "148바이트", "768바이트"],
    },
    {
      target: "execution-units", node: ["일의 단위", "한 묶음의 폭", "둘째 묶음 5번"],
      title: "같은 번호를 실행 묶음 안에서 찾는다",
      subtitle: "32개씩 묶고 안쪽 번호도 0부터 센다",
      values: ["37번 작업", "37 = 32 + 5", "묶음 안 5번"],
      takeaway: "**37번 작업**의 위치는 몇 개를 한꺼번에 실행하는지에 따라 달라진다.",
      narration: "처음 32개는 0번부터 31번까지다. 37번 작업은 두 번째 묶음 안 5번이다. 한 번에 64개씩 실행하는 장치라면 첫 묶음 안 37번이다.",
      mentions: ["37번 작업", "묶음 안 5번"],
    },
  ], expand(["2권 GPU 실행", "실행과 배치"], 1)),
} satisfies ShortExplainerSpec;

export const GPU_SUBMIT_MEASURE_SHORT = {
  id: "gh-timer",
  tag: "제출과 측정",
  question: "GPU 계산 시간과 전체 시간은 어떻게 다를까?",
  scenes: follow([
    {
      target: null, node: ["한 칸", "두 값의 합", "읽기 8 B"],
      title: "덧셈 한 번에 세 자리가 필요하다",
      subtitle: "4바이트짜리 두 값을 읽고 하나를 쓴다",
      values: ["입력 8 B", "읽기 8 B + 쓰기 4 B", "한 칸 12 B"],
      takeaway: "결과를 쓰는 양까지 합쳐 **한 칸 12 B**다.",
      narration: "원소 하나에 4바이트를 쓴다. 두 값을 읽으면 입력 8 B이고 결과를 쓰면 4 B가 더 든다. 한 칸 12 B씩 읽고 쓰는 예다.",
      mentions: ["한 칸 12 B", "입력 8 B"],
    },
    {
      target: "gpu/cuda-basics", node: ["덧셈 제출", "작업 묶음", "64번 더함"],
      title: "CPU가 64개의 덧셈을 맡긴다",
      subtitle: "입력 복사, 계산, 결과 복사를 구분한다",
      values: ["덧셈 64번", "64 × 12 = 768바이트", "유효량 768 B"],
      takeaway: "덧셈을 맡긴 순간과 **결과**를 쓸 수 있는 순간은 다르다.",
      narration: "덧셈 64번에 필요한 유효량은 768바이트다. CPU가 두 배열을 보내고 GPU가 더한 뒤 결과를 가져온다. 제출 함수가 돌아와도 장치에서 계산이 이어질 수 있다.",
      mentions: ["덧셈 64번", "768바이트"],
    },
    {
      target: "gpu/cuda-perf-analysis", node: ["시간 측정", "전체와 일부", "요청 70 ms"], example: true,
      title: "계산이 절반으로 줄어도 남는 시간을 센다",
      subtitle: "전체 100 ms 중 계산이 60 ms인 별도 사례다",
      values: ["계산 60→30 ms", "준비·복사·대기 40 ms는 유지", "요청 70 ms"],
      takeaway: "**시간 측정**은 같은 입력을 준비하는 때부터 같은 결과를 받는 때까지 한다.",
      narration: "CPU 준비 10 ms, 입력 복사 10 ms, 제출과 대기 15 ms, 결과 복사와 출력 5 ms를 더하면 40 ms다. 계산만 60 ms에서 30 ms로 줄이면 전체는 70 ms다. 이 시간은 별도로 가정한 값이다.",
      mentions: ["시간 측정", "40 ms", "70 ms"],
    },
  ], expand(["2권 GPU 실행", "실행과 배치", "제출과 측정"], 1)),
} satisfies ShortExplainerSpec;

export const GPU_EXECUTION_UNITS_SHORT = {
  id: "gh-units",
  tag: "일을 나누는 단위",
  question: "원소 번호는 GPU 안에서 어떻게 쓰일까?",
  scenes: follow([
    {
      target: null, node: ["배열 길이", "유효 범위", "10칸"],
      title: "원소보다 실행 자리가 더 많을 수 있다",
      subtitle: "길이가 10인 배열을 네 칸씩 나눈다",
      values: ["원소 10개", "네 자리씩 세 묶음을 만든다", "후보 12개"],
      takeaway: "후보가 **12개**여도 실제 배열은 0번부터 9번까지다.",
      narration: "원소 10개를 한 묶음에 네 개씩 나눠 맡긴다. 세 묶음이면 실행 자리는 12개다. 10번과 11번은 배열 밖이므로 값을 읽거나 쓰면 안 된다.",
      mentions: ["원소 10개", "12개"],
    },
    {
      target: "gpu/cuda-thread-hierarchy", node: ["원소 번호", "묶음 안 위치", "9번에 99"],
      title: "마지막 원소를 맡은 자리를 찾는다",
      subtitle: "묶음과 그 안의 자리 모두 0부터 센다",
      values: ["묶음 2, 자리 1", "2 × 4 + 1 = 9", "9번에 99"],
      takeaway: "**9번**을 찾았으므로 두 입력의 9와 90을 더해 99를 쓴다.",
      narration: "묶음 2, 자리 1의 원소 번호는 2에 4를 곱하고 1을 더한 9다. 4바이트씩 9번을 건너뛰어 읽은 9와 90을 더한다. 결과 배열 9번에 99가 남는다.",
      mentions: ["원소 번호", "9번에 99"],
    },
    {
      target: "gpu/cuda-shared-memory", node: ["행과 열", "임시 보관", "229번에 7"], example: true,
      title: "같은 값을 다른 주소로 보낸다",
      subtitle: "64행 64열인 표를 뒤집는다",
      values: ["입력 2371번", "37행 3열을 3행 37열로", "출력 229번"],
      takeaway: "공유 메모리에 잠시 놓으면 **행과 열**을 바꾸면서도 같은 값을 지킬 수 있다.",
      narration: "입력 2371번은 37행 3열이다. 값 7을 작은 공유 공간에 놓고 행과 열을 바꿔 읽는다. 출력 229번인 3행 37열에 7을 쓴다. 번호는 0부터 센다.",
      mentions: ["행과 열", "2371번", "229번"],
    },
    {
      target: "gpu/gpu-architecture", node: ["실행 배치", "블록과 워프", "블록당 8워프"], example: true,
      title: "큰 배열을 블록으로 쪼갠다",
      subtitle: "원소 1,048,576개에 곱셈과 덧셈을 적용한다",
      values: ["스레드 256개", "256 ÷ 32 = 8", "블록당 8워프"],
      takeaway: "하나의 블록 안에 함께 명령을 진행하는 **워프**가 여덟 개 있다.",
      narration: "한 스레드가 원소 하나를 맡는다. 블록당 256개 스레드면 4096개 블록이 필요하다. NVIDIA 장치에서 스레드 32개가 워프 하나이므로 블록당 8워프다. 장치가 이 블록들을 실행할 곳에 배정한다.",
      mentions: ["워프", "8워프"],
    },
    {
      target: "gpu/amd-gpu-execution-and-hip", node: ["실행 묶음", "32개 또는 64개", "같은 37번"], example: true,
      title: "실행 폭을 바꿔도 결과 번호를 지킨다",
      subtitle: "원소 64개를 더하는 사례로 돌아간다",
      values: ["37번 작업", "32개씩 또는 64개씩 묶는다", "5번 또는 37번"],
      takeaway: "**실행 묶음**의 수만으로 두 장치의 속도를 비교할 수 없다.",
      narration: "37번 작업은 32개씩 실행할 때 둘째 묶음의 5번이고, 64개씩 실행할 때 첫 묶음의 37번이다. AMD 장치로 옮길 때는 대상의 실행 묶음 크기와 참여 표시가 맞는지 확인한다.",
      mentions: ["실행 묶음", "37번 작업"],
    },
  ], expand(["2권 GPU 실행", "실행과 배치", "일의 단위"], 2)),
} satisfies ShortExplainerSpec;
