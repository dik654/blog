import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// commit-job
export const PAIR: ShortExplainerSpec = {
  id: "gp41-pair", tag: "커밋", question: "계수 2와 3은 어떻게 짝지을까?",
  scenes: hardwareScenes(["실행 기록", "2+3X"], [
    ["상수항", "2와 G", "상수항은 G와 짝짓는다", "작은 식 2+3X에서는 상수항 2에 첫 번째 점 G를 짝지어 2G를 얻는다."],
    ["일차항", "3과 [τ]G", "일차항은 둘째 점을 쓴다", "일차항의 계수 3은 두 번째 점 [τ]G와 짝지어 3[τ]G를 얻는다."],
    ["커밋 C", "두 점의 합", "커밋 C는 두 항의 합이다", "커밋 C는 2G+3[τ]G다. 짝지을 때 사용한 공개 자료의 기저와 번호도 남긴다."],
  ]),
};

// opening-dag
export const CLAIM: ShortExplainerSpec = {
  id: "gp41-claim", tag: "검증", question: "이전 검증 결과를 다시 써도 될까?",
  scenes: hardwareScenes(["실행 기록", "지점 z와 값 y"], [
    ["나머지", "0 확인", "나머지가 0이어야 한다", "f에서 y를 뺀 다항식을 X−z로 나눈다. 나머지가 0이어야 몫을 다음 계산에 쓸 수 있다."],
    ["증명 π", "몫의 커밋", "몫의 커밋이 증명 π다", "몫의 계수로 만든 커밋이 증명 π다. 검증기는 주어진 공개 자료와 입력을 함께 확인한다."],
    ["승인 기록", "판본 대조", "공개 자료가 바뀌면 승인을 다시 받는다", "승인 기록에 공개 자료의 요약값과 검증기의 판본을 함께 남긴다. 설정이 바뀌면 다시 검증한다."],
  ]),
};

// release-gate
export const TOTAL: ShortExplainerSpec = {
  id: "gp41-total", tag: "시간", question: "1ms와 전체 시간은 어떻게 다를까?",
  scenes: hardwareScenes(["실행 기록", "차례대로 실행"], [
    ["몫과 MSM", "3+1ms", "몫과 MSM에 4ms가 든다", "몫과 MSM을 차례로 계산한다고 하자. 몫 계산에 3ms, MSM에 1ms가 든다."],
    ["전송", "2ms 더하기", "전송까지 6ms가 걸린다", "전송에 2ms를 더하면 6ms다."],
    ["전체", "최소 8ms", "검증까지 전체 시간은 최소 8ms다", "전송 2ms와 검증 2ms까지 넣으면 전체 시간은 최소 8ms다. 검증을 통과한 출력만 센다."],
  ]),
};
