import type { CodeRef } from "@/components/code/types";
import original from "./codebase/word2vec.c?raw";
import observation from "./verification/observe_objectives.c?raw";
const c={code:original,path:"tmikolov/word2vec/word2vec.c",lang:"c" as const};
export const codeRefs:Record<string,CodeRef>={
"tree-select":{...c,highlight:[213,231],desc:"저자 저장소 commit 20c129af의 전체 원문이다. 가장 작은 잎과 새 부모를 비교하려면 잎 목록이 빈도 순서대로여야 한다.",annotations:[{lines:[213,223],color:"sky",note:"빈도 [8,4,2,1,1]을 넣으면 pos1=4에서 가장 작은 잎 1부터 읽는다."},{lines:[224,231],color:"emerald",note:"새 부모 쪽 값이 작거나 같으면 그쪽을 먼저 꺼낸다. 빈도가 같을 때 고르는 순서는 주소에 영향을 줄 수 있다."}]},
"tree-merge":{...c,highlight:[232,248],desc:"두 번째 최소 후보를 고른 뒤 새 부모를 만드는 실제 반복이다. 같은 빈도 사례에서는 1+1, 2+2, 4+4, 8+8이 만들어진다.",annotations:[{lines:[244,247],color:"sky",note:"부모의 빈도는 두 자식의 합이다. 두 번째 자식의 비트를 1로 표시하고 첫 자식은 초기값 0을 쓴다."}]},
"tree-path":{...c,highlight:[249,265],desc:"잎에서 뿌리로 올라간 기록을 뒤집어 정답 경로를 저장한다. 주소 비트와 내부 노드 번호를 함께 보관한다.",annotations:[{lines:[253,261],color:"sky",note:"cat의 경로 길이는 3이고 첫 내부 번호는 vocab_size−2=3이다."},{lines:[262,265],color:"emerald",note:"cat의 code는 001이고 실제 확률 계산에서 읽는 point는 3,2,1이다."}]},
"cbow-mean":{...c,highlight:[435,448],desc:"원본 CBOW의 입력 누적과 평균이다. window=2,b=1인 중심 하나의 호출에서 실제로 두 saw를 쓴다.",annotations:[{lines:[438,445],color:"sky",note:"위치 1과 3의 ID 3을 각각 읽어 neu1에 더하고 cw를 두 번 늘린다."},{lines:[447,448],color:"emerald",note:"cw=2로 나누면 neu1=[0,1,1]이다. 이 평균을 거꾸로 미분할 때도 1/cw가 필요하다."}]},
"cbow-path":{...c,highlight:[449,462],desc:"정답 cat의 내부 경로와 주소를 읽는 실제 HS 분기다. 관찰에서는 hs=1,negative=0으로 이 분기만 켰다.",annotations:[{lines:[449,456],color:"sky",note:"point=3,2,1에서 점수 0,1,1을 얻고 expTable을 조회한다. 범위를 벗어난 항은 continue로 건너뛴다."},{lines:[458,462],color:"emerald",note:"g에는 감소 방향과 alpha가 들어 있다. neu1e에 옛 내부 벡터의 기여를 먼저 더한 뒤 그 내부 벡터를 갱신한다."}]},
"sigmoid-table":{...c,highlight:[707,713],desc:"원본 확률 표를 초기화하는 부분이다. 표를 만드는 식과 456행의 정수 배율을 함께 적용해야 실제 조회값이 나온다.",annotations:[{lines:[709,712],color:"sky",note:"점수 0은 정확한 중앙이 아니라 498번, 점수 1은 581번을 읽는다. 실제 값 약 0.494000256과 0.725517869는 실행에서 확인했다."}]},
"cbow-input-update":{...c,highlight:[485,494],desc:"입력으로 오차를 돌려주는 실제 코드다. 평균의 cw로 다시 나누는 연산 없이 출현마다의 행에 neu1e를 더한다.",annotations:[{lines:[486,492],color:"sky",note:"두 saw는 모두 syn0의 같은 행 3을 가리킨다. 원본 결과는 그 행에 neu1e를 두 번 더한 값이다."}]},
"sort-boundary":{...c,highlight:[154,165],desc:"문장 끝 단어를 ID 0에 남기고 그 뒤만 정렬한다. 그래서 전체 빈도 목록의 내림차순이 늘 보장되지는 않는다.",annotations:[{lines:[158,159],color:"sky",note:"가정한 [1,8,4,2,1]은 뒤 네 항만 정렬된 상태다. 실제 나무 함수에 넣으니 가중 길이가 41로, 최적값 30과 달랐다."}]},
observation:{path:"article/verification/observe_objectives.c",code:observation,lang:"c",highlight:[83,96],desc:"이 글에서 작성한 중심 하나의 관찰 호출이다. 원본 CBOW 분기 전체를 그대로 뽑아 실행했고 원본 CreateBinaryTree도 직접 호출했다. 전체 학습이나 성능 측정은 아니다.",annotations:[{lines:[84,88],color:"sky",note:"가정한 W와 내부 벡터, sorted 빈도를 넣고 hs=1,negative=0,alpha=.1을 고정한다."},{lines:[93,95],color:"emerald",note:"확률 표와 갱신 한 번을 출력한 뒤, 첫 빈도가 작은 별도 배열의 정렬 경계도 관찰한다."}]},
};
