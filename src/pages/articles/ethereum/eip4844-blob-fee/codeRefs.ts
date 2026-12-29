import type { CodeRef } from "@/components/code/types";
import source from "./codebase/go-ethereum/consensus/misc/eip4844/eip4844.go?raw";
const ref = (highlight: [number, number], desc: string, annotations: CodeRef["annotations"]): CodeRef => ({path:"go-ethereum/consensus/misc/eip4844/eip4844.go",code:source,lang:"go",highlight,desc,annotations});
export const codeRefs: Record<string, CodeRef> = {
 "calc-excess-blob-gas": ref([129,168],"Geth v1.17.10은 자식 블록 시각으로 설정을 고르고 부모 헤더에서 초과분과 사용량을 읽는다.",[
  {lines:[129,135],color:"sky",note:"headTimestamp는 계산할 자식의 시각이다. 부모 헤더에서 읽는 값과 구분한다."},
  {lines:[145,150],color:"emerald",note:"2+18=20은 BPO2의 목표 14 이상이다. 0을 돌려주는 조건을 지난다. 실제로는 131,072를 곱한 블롭 가스 단위로 비교한다."},
  {lines:[155,163],color:"amber",note:"부모 실행 기본료가 1 Gwei인 예에서는 가격 조건이 참이다. 자식 초과분은 2+floor(18×7/21)=8개분이다."},
  {lines:[167,168],color:"violet",note:"가격 조건이 거짓이면 합계에서 목표를 뺀다. BPO2의 같은 예에서 2+18−14=6개분이 나온다."}
 ]),
 "calc-blob-fee":ref([213,228],"Geth v1.17.10이 쓰는 정수 연산 순서로 BPO2 예시의 기본료를 계산했다.",[
  {lines:[215,219],color:"sky",note:"최소 가격 1에 BPO2의 분모 11,684,671을 곱해 첫 항을 구한다."},
  {lines:[220,225],color:"emerald",note:"자식 초과분 8×131,072를 곱하고 분모와 항 번호로 차례로 나눈다. Div를 호출할 때마다 나머지를 버린다."},
  {lines:[227,227],color:"amber",note:"마지막으로 합을 분모로 나눈 몫을 구한다. 초과분이 8개분이면 1, 62개분이면 2, 98개분이면 3이다."}
 ]),
 "verify-header":ref([99,124],"Geth v1.17.10에서 부모 헤더와 적용 중인 설정으로 자식 헤더의 초과분을 다시 계산하고 사용량도 검사한다.",[
  {lines:[99,101],color:"sky",note:"자식 헤더의 시각으로 한도가 21인 BPO2 설정을 고른다."},
  {lines:[111,116],color:"amber",note:"21개분을 넘거나 131,072의 배수가 아닌 사용량은 거절한다."},
  {lines:[119,122],color:"emerald",note:"다시 계산한 블롭 가스 1,048,576과 자식 헤더의 초과분이 다르면 오류를 돌려준다."}
 ]),
};
