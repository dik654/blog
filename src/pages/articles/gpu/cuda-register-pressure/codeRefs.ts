import type { CodeRef, FileNode } from "@/components/code/types";
import source from "./codebase/simpleOccupancy.cu?raw";
export const codeRefs: Record<string, CodeRef> = {
 occupancy:{code:source,path:"cuda/simpleOccupancy.cu",lang:"c",highlight:[62,84],desc:"NVIDIA cuda-samples v13.0의 reportPotentialOccupancy 원문이다. 커널을 API에 넘겨 블록 수를 구하고 워프 비율로 바꾼다. 본문의 레지스터 37개 사례를 컴파일한 결과와는 다르다.",annotations:[{lines:[73,81],color:"sky",note:"numBlocks=12, blockSize=128, warpSize=32, maxThreadsPerMultiProcessor=2048을 가정하면 activeWarps=48, maxWarps=64이고 반환값은 0.75다."}]},
 launch:{code:source,path:"cuda/simpleOccupancy.cu",lang:"c",highlight:[119,156],desc:"점유율을 최대로 하는 크기 추천과 커널 실행, 잠재 점유율과 시간 보고를 따로 한다. 추천받은 블록 크기가 항상 가장 빠르지는 않다.",annotations:[{lines:[119,137],color:"sky",note:"추천 크기와 최소 그리드는 계산 결과다. 실제 gridSize는 입력 arrayCount를 블록 크기로 나눠 올림해 정한다."},{lines:[141,156],color:"emerald",note:"같은 스트림에 기록한 두 이벤트 사이에서 커널 시간을 잰다. 잠재 점유율을 구하는 API의 호출 시간은 이 구간에 들어가지 않는다."}]},
 square:{code:source,path:"cuda/simpleOccupancy.cu",lang:"c",highlight:[41,49],desc:"이 커널은 정수 배열의 원소를 제곱한다. 7이 49로 바뀐다. 소스만 보고 레지스터를 37개 배정받았는지 알 수 없다.",annotations:[{lines:[43,48],color:"amber",note:"idx=0 × 128 + 3 = 3이다. arrayCount가 3보다 크면 array[3]의 값 7이 49가 된다. 원문의 동적 공유 메모리 선언과 조건을 유지했다."}]},
};
export const fileTrees: Record<string, FileNode> = {cuda:{name:"NVIDIA cuda-samples · v13.0",type:"dir",children:[{name:"simpleOccupancy.cu",type:"file",path:"cuda/simpleOccupancy.cu",codeKey:"occupancy"}]}};
