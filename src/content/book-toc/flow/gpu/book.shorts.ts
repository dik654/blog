import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow } from "./work.ts";

export const GPU_BOOK_SHORT = {
  id: "gh-book",
  tag: "하드웨어와 GPU",
  question: "GPU에 맡긴 계산은 언제 끝날까?",
  scenes: follow([
    {
      target: null, node: ["한 작업", "배열 두 개", "덧셈 64번"],
      title: "배열에 원소가 64개씩 있다",
      subtitle: "같은 번호끼리 더해 세 번째 배열에 쓴다",
      values: ["4바이트씩 64개", "64 × 4 = 256바이트", "배열당 256 B"],
      takeaway: "**한 작업**을 맡기기 전에 읽고 쓸 양부터 센다.",
      narration: "한 작업으로 배열 두 개를 더한다. 원소 하나가 4바이트이므로 64개가 든 배열 하나는 256바이트다. 입력 둘과 출력 하나가 필요하다.",
      mentions: ["한 작업", "64개", "256바이트"],
    },
    {
      target: "server", node: ["서버 구성", "담을 자리", "세 배열 768 B"],
      title: "입력과 출력을 모두 담을 자리가 필요하다",
      subtitle: "작은 예에서 시작해 실제 작업에 필요한 여유를 본다",
      values: ["입력 512 B", "256 B짜리 결과도 남긴다", "총 768 B"],
      takeaway: "서버에 담아야 할 양에는 **출력**도 들어간다.",
      narration: "입력 512 B와 출력 256 B를 합치면 총 768 B다. 서버 구성을 정할 때는 그 밖에 프로그램이 실행 중에 쓸 자리와 장치들을 연결할 통로도 확인한다.",
      mentions: ["서버 구성", "512 B", "768 B"],
    },
    {
      target: "execution", node: ["GPU 실행", "어느 칸을 읽나", "37번은 148 B"],
      title: "37번 원소 하나를 찾아간다",
      subtitle: "첫 원소의 번호를 0으로 둔다",
      values: ["37번 원소", "37 × 4 = 148바이트", "시작점 + 148 B"],
      takeaway: "번호가 정해지면 읽고 쓸 **주소**를 구할 수 있다.",
      narration: "GPU 실행 중 37번 원소를 담당한 곳은 각 배열의 시작점에서 148바이트 떨어진 곳을 찾는다. 두 값을 읽어 더해 놓고, 결과를 쓰는 일까지 끝나야 이 원소의 계산이 끝난다.",
      mentions: ["37번 원소", "148바이트"],
    },
    {
      target: "applications", node: ["응용과 회로", "정답 대조", "11에서 42로"], example: true,
      title: "계산할 곳을 바꿔도 같은 답을 확인한다",
      subtitle: "행렬곱 한 칸에 더할 두 곱을 고른다",
      values: ["처음 합 11", "11 + 2×5 + 3×7 = 42", "최종 합 42"],
      takeaway: "어디에서 계산하든 **결과를 대조**해야 작업이 끝난다.",
      narration: "실제 프로그램에서는 입력과 출력의 순서를 맞춰 결과를 대조한다. 전용 회로의 행렬곱 예에서는 처음 합 11에 두 곱을 더한다. 회로 안에서 값이 움직이는 방식이 달라도 최종 합 42가 나와야 한다.",
      mentions: ["처음 합 11", "최종 합 42"],
    },
  ]),
} satisfies ShortExplainerSpec;
