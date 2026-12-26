import type {CodeRef,FileNode,ProjectMeta} from "@/components/code/types";
import torch from "./codebase/pytorch/torch/cuda/graphs.py?raw";
import wrapper from "./codebase/vllm/vllm/compilation/cuda_graph.py?raw";
import config from "./codebase/vllm/vllm/config/compilation.py?raw";
import context from "./codebase/vllm/vllm/forward_context.py?raw";
import dispatch from "./codebase/vllm/vllm/v1/cudagraph_dispatcher.py?raw";
import observation from "./verification/observe.py?raw";
export const codeRefs:Record<string,CodeRef>={
"torch-replay":{path:"pytorch/torch/cuda/graphs.py",code:torch,lang:"python",highlight:[691,716],desc:"일반 재생은 저장된 실행 객체를 호출한다. 입력 이름을 B로 재바인딩해도 A를 읽는 기록은 자동으로 바뀌지 않는다."},
"torch-end":{path:"pytorch/torch/cuda/graphs.py",code:torch,lang:"python",highlight:[640,677],desc:"keep_graph=False이면 캡처 종료에서 실행 준비를 한다. True이면 명시적 준비 또는 첫 재생의 준비 경로를 쓴다."},
"torch-context":{path:"pytorch/torch/cuda/graphs.py",code:torch,lang:"python",highlight:[1125,1218],desc:"기본 캡처용 stream과 명시한 stream 가운데 하나를 선택한 뒤 준비·capture_begin·capture_end를 수행한다."},
"wrapper-capture":{path:"vllm/vllm/compilation/cuda_graph.py",code:wrapper,lang:"python",highlight:[256,282],desc:"실행 조건의 entry가 없으면 만들고 첫 캡처에 입력 주소를 기록한다."},
"wrapper-replay":{path:"vllm/vllm/compilation/cuda_graph.py",code:wrapper,lang:"python",highlight:[344,361],desc:"주소 비교는 is_debugging_mode에서만 수행한다. 재생에는 원래 runnable 호출이 없다."},
"wrapper-bypass":{path:"vllm/vllm/compilation/cuda_graph.py",code:wrapper,lang:"python",highlight:[233,254],desc:"forward context가 없거나 실행 모드가 NONE 또는 wrapper 모드와 다르면 원래 함수를 호출한다."},
"observation":{path:"verification/observe.py",code:observation,lang:"python",highlight:[1,94],desc:"원문 AST를 CPU에서 실행한 제어 분기 관찰이다. Tensor와 CUDA graph는 대역 객체이고 GPU는 실행하지 않는다."},
"capture-config":{path:"vllm/vllm/config/compilation.py",code:config,lang:"python",highlight:[692,707],desc:"이 버전 docstring의 크기 생성 패턴과 미지정 상한 설명이다. 관찰에서는 크기 목록과 상한 32를 직접 설정했다."},
"padding-map":{path:"vllm/vllm/v1/cudagraph_dispatcher.py",code:dispatch,lang:"python",highlight:[70,101],desc:"준비된 크기 사이의 입력은 다음 크기에 대응시킨다. 5는 8, 17은 24가 된다."},
"descriptor":{path:"vllm/vllm/forward_context.py",code:context,lang:"python",highlight:[30,58],desc:"토큰 수만으로 고르지 않고 요청 수·균일함·추가 어댑터 조건을 키로 묶는다."},
"dispatch-keys":{path:"vllm/vllm/v1/cudagraph_dispatcher.py",code:dispatch,lang:"python",highlight:[161,224],desc:"mixed의 PIECEWISE 키는 요청 수를 완화하고, 균일 decode의 FULL 키는 별도로 등록한다."},
"dispatch":{path:"vllm/vllm/v1/cudagraph_dispatcher.py",code:dispatch,lang:"python",highlight:[251,325],desc:"상한 초과는 앞에서 NONE을 돌려준다. 허용한 FULL·PIECEWISE의 키를 찾고, NONE조차 허용하지 않으면 실패할 수 있다."},
};
export const fileTrees:Record<string,FileNode>={"pytorch": {"name": "pytorch", "type": "dir", "children": [{"name": "graphs.py", "type": "file", "path": "pytorch/torch/cuda/graphs.py", "codeKey": "torch-replay"}, {"name": "graphs.py", "type": "file", "path": "pytorch/torch/cuda/graphs.py", "codeKey": "torch-end"}, {"name": "graphs.py", "type": "file", "path": "pytorch/torch/cuda/graphs.py", "codeKey": "torch-context"}]}, "vllm": {"name": "vllm", "type": "dir", "children": [{"name": "cuda_graph.py", "type": "file", "path": "vllm/vllm/compilation/cuda_graph.py", "codeKey": "wrapper-capture"}, {"name": "cuda_graph.py", "type": "file", "path": "vllm/vllm/compilation/cuda_graph.py", "codeKey": "wrapper-replay"}, {"name": "cuda_graph.py", "type": "file", "path": "vllm/vllm/compilation/cuda_graph.py", "codeKey": "wrapper-bypass"}, {"name": "compilation.py", "type": "file", "path": "vllm/vllm/config/compilation.py", "codeKey": "capture-config"}, {"name": "cudagraph_dispatcher.py", "type": "file", "path": "vllm/vllm/v1/cudagraph_dispatcher.py", "codeKey": "padding-map"}, {"name": "forward_context.py", "type": "file", "path": "vllm/vllm/forward_context.py", "codeKey": "descriptor"}, {"name": "cudagraph_dispatcher.py", "type": "file", "path": "vllm/vllm/v1/cudagraph_dispatcher.py", "codeKey": "dispatch-keys"}, {"name": "cudagraph_dispatcher.py", "type": "file", "path": "vllm/vllm/v1/cudagraph_dispatcher.py", "codeKey": "dispatch"}]}, "verification": {"name": "verification", "type": "dir", "children": [{"name": "observe.py", "type": "file", "path": "verification/observe.py", "codeKey": "observation"}]}};
export const projectMetas:Record<string,ProjectMeta>={"pytorch": {"id": "pytorch", "label": "PyTorch · v2.14.0", "badgeClass": "bg-primary/10 text-primary"}, "vllm": {"id": "vllm", "label": "vLLM · v0.27.1", "badgeClass": "bg-primary/10 text-primary"}, "verification": {"id": "verification", "label": "원문 분기 CPU 관찰", "badgeClass": "bg-primary/10 text-primary"}};
