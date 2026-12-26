import type { CodeRef } from "@/components/code/types";
import original from "./codebase/word2vec.c?raw";
import observation from "./verification/observe_sgns.c?raw";
const c={code:original,path:"tmikolov/word2vec/word2vec.c",lang:"c" as const};
export const codeRefs:Record<string,CodeRef>={
unigram:{...c,highlight:[52,69],desc:"고정 commit 20c129af의 전체 원문이다. 실제 InitUnigramTable을 같은 가정 빈도 [1,1,1,16,1]로 호출했다.",annotations:[{lines:[57,61],color:"sky",note:"무게의 합은 12다. 100,000,000칸에 누적확률 길이만큼 번호를 되풀이한다."},{lines:[62,68],color:"emerald",note:"칸에 지금 번호를 먼저 쓴 뒤 경계를 비교하므로 칸 수는 이상적인 분수와 조금 다르다."}]},
direction:{...c,highlight:[495,503],desc:"실제 Skip-gram 반복에서 이웃 last_word의 입력 행을 고른다. 가운데 word가 cat일 때 이번 이웃 saw가 입력이다.",annotations:[{lines:[496,502],color:"sky",note:"위치 경계를 확인하고 이웃 번호 3에 layer1_size를 곱해 입력 시작 위치 l1=9를 얻는다."}]},
proposal:{...c,highlight:[521,531],desc:"첫 반복은 관찰 cat이고 뒤의 두 반복이 비교 대상을 뽑는다. 시작 상태 43에서는 red와 dog가 나온다.",annotations:[{lines:[522,524],color:"sky",note:"d=0에서는 정답 word=2에 라벨 1을 붙인다."},{lines:[526,530],color:"emerald",note:"64비트 상태를 갱신하고 상위 비트로 추첨표 위치를 읽는다. 정답과 같은 대상은 건너뛴다."}]},
update:{...c,highlight:[532,542],desc:"점수와 고칠 양을 계산하는 실제 블록이다. 대상 행은 바로 바꾸고 입력 행은 모든 비교 뒤에 한 번 바꾼다.",annotations:[{lines:[534,537],color:"sky",note:"세 점수 1은 모두 expTable[581]≈.725517869를 읽는다. g는 (label−확률)×alpha다."},{lines:[538,542],color:"emerald",note:"옛 출력 행의 기여를 먼저 neu1e에 쌓고 출력 행을 바꾼 다음, 마지막에 누적을 입력 saw에 돌려준다."}]},
sigmoid:{...c,highlight:[707,713],desc:"sigmoid 표를 실제로 초기화하는 부분이다. 이 식과 537행의 정수 배율 1000/6/2=83을 함께 적용했다.",annotations:[{lines:[709,712],color:"sky",note:"581번의 약 .725517869는 수학적인 σ(1)≈.731058579와 다르다."}]},
policy:{...c,highlight:[526,540],desc:"시작 상태 0에서 여섯 번 제안하면 번호 0 다시 고르기, 중복 허용, 정답 제외가 모두 드러난다.",annotations:[{lines:[528,530],color:"sky",note:"번호 0은 다른 번호로 바뀐다. 마지막 cat은 건너뛰며 다시 뽑지 않는다."},{lines:[538,539],color:"emerald",note:"saw 대상 행은 네 번 바로 바뀐다. 입력 행이 끝까지 고정돼 있어도 중복된 출력의 점수는 달라진다."}]},
filter:{...c,highlight:[403,414],desc:"문장 배열에 출현을 넣기 전에 적용하는 실제 제거 조건이다. 같은 다섯 번호로 원본 408–414행을 그대로 실행했다.",annotations:[{lines:[408,411],color:"sky",note:"saw 비교값은 .11, 다른 단어는 .56이다. 난수가 더 크면 continue로 그 출현을 버린다."},{lines:[413,414],color:"emerald",note:"통과한 단어만 sen에 넣으므로 남은 문장에서 거리가 새로 정해진다. 이번에는 [1,2]다."}]},
observation:{path:"article/verification/observe_sgns.c",code:observation,lang:"c",highlight:[57,77],desc:"이 글에서 작성한 제한된 관찰 호출이다. 원문의 unigram 함수와 바꾸지 않은 두 블록을 실행하며 전체 학습은 돌리지 않았다.",annotations:[{lines:[57,60],color:"sky",note:"가정한 빈도표로 원본 함수를 부르고 번호마다의 실제 칸 수를 센다."},{lines:[71,78],color:"emerald",note:"표를 초기값으로 되돌려 seed 43·두 제안과 seed 0·여섯 제안을 따로 관찰한다. 아래 DRAW 기록은 관찰용 복제 계산이며 원문에 끼워 넣은 코드가 아니다."}]},
};
