import type { CodeRef, FileNode } from "@/components/code/types";
import kernel from "../gpu-execution-sources/codebase/cuda/vectorAdd.cu?raw";
import ptx from "./codebase/document-add-sm100-ptx.txt?raw";
import sass from "./codebase/document-add-sm100-sass.txt?raw";
import usage from "./codebase/document-resource-usage.txt?raw";
export const codeRefs: Record<string, CodeRef> = {
  kernel: {code:kernel,highlight:[47,54],path:"cuda/vectorAdd.cu",lang:"c",desc:"NVIDIA cuda-samples v13.0의 원본이다. 식 끝의 +0.0f까지 보존했다. 호스트 코드의 기본 원소 수는 50,000개이며 본문에서는 8개로 가정했다.",annotations:[{lines:[49,52],color:"sky",note:"0 × 4 + 3 = 3이고 3 < 8이므로 A[3] + B[3] + 0.0f = 12를 쓴다. 문서의 add.o와는 별도 자료다."}]},
  ptx: {code:ptx,highlight:[33,51],path:"docs/document-add-sm100-ptx.txt",lang:"c",desc:"CUDA Binary Utilities 13.0.2 문서 2.1절의 PTX 출력 전체다. PTX 8.8과 sm_100을 쓴 예로 직접 컴파일해 얻은 출력은 아니다.",annotations:[{lines:[39,43],color:"sky",note:"%r1 = 3, %r2 = 0, %r3 = 4이므로 %r4에 위치 3, %rd7에 12바이트가 남는다."},{lines:[45,50],color:"emerald",note:"%f1에 7, %f2에 5, %f3에 합 12를 넣는다. 길이 인자와 검사 분기는 없다."}]},
  sass: {code:sass,highlight:[17,49],path:"docs/document-add-sm100-sass.txt",lang:"c",desc:"같은 문서의 sm_100용 add 함수 SASS다. 여기서는 FFMA 없이 FADD로 더한다.",annotations:[{lines:[17,31],color:"sky",note:"스레드와 블록 번호를 읽고 0070의 IMAD에서 R9에 위치 3을 넣는다."},{lines:[35,47],color:"emerald",note:"A[3]의 7은 R2에, B[3]의 5는 R5에 놓인다. FADD가 이를 더해 R9에 12를 넣는다."}]},
  liveness: {code:sass,highlight:[33,47],path:"docs/document-add-sm100-sass.txt",lang:"c",desc:"주소를 다 쓴 뒤 그 자리에 다른 값을 담는다. 가장 큰 레지스터 번호로 배정량을 알 수는 없다.",annotations:[{lines:[33,36],color:"amber",note:"IMAD.WIDE로 구한 R2.64 주소를 LDG.E가 마지막으로 읽고 R2에는 값 7을 놓는다."}]},
  usage: {code:usage,highlight:[5,7],path:"docs/document-resource-usage.txt",lang:"c",desc:"별도 test.cubin의 calculate 함수에서 REG:24가 나온 예다. 이 출력으로는 add 함수의 자원 사용량을 알 수 없다.",annotations:[{lines:[6,7],color:"sky",note:"함수 이름 calculate와 REG:24를 함께 읽는다. 이 파일과 함수에 해당하는 수치다."}]},
};
export const fileTrees: Record<string, FileNode> = {
 cuda:{name:"NVIDIA cuda-samples · v13.0",type:"dir",children:[{name:"vectorAdd.cu",type:"file",path:"cuda/vectorAdd.cu",codeKey:"kernel"}]},
 docs:{name:"CUDA Binary Utilities · 문서 출력",type:"dir",children:[{name:"document-add-sm100-ptx.txt",type:"file",path:"docs/document-add-sm100-ptx.txt",codeKey:"ptx"},{name:"document-add-sm100-sass.txt",type:"file",path:"docs/document-add-sm100-sass.txt",codeKey:"sass"},{name:"document-resource-usage.txt",type:"file",path:"docs/document-resource-usage.txt",codeKey:"usage"}]},
};
