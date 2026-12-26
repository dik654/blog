import type { CodeRef } from "@/components/code/types";
import scheduler from "./codebase/vllm/v1/core/sched/scheduler.py?raw";
import config from "./codebase/vllm/config/scheduler.py?raw";
import attention from "./codebase/transformers/models/mixtral/modeling_mixtral.py?raw";
export const codeRefs: Record<string, CodeRef> = {
"progress-fields": {...{"path": "vllm/v1/core/sched/scheduler.py", "highlight": [438, 459], "desc": "단계 이름 대신 필요한 위치와 완료 위치를 비교한다.", "annotations": [{"lines": [438, 459], "color": "sky", "note": "A의 101−100=1, B의 차이 1, C의 20−0=20을 같은 진행 장부로 본다."}]},code:scheduler,lang:"python"},
"running-order": {...{"path": "vllm/v1/core/sched/scheduler.py", "highlight": [477, 523], "desc": "진행 목록의 순서와 별도의 prefill 지연 조건이다.", "annotations": [{"lines": [477, 523], "color": "sky", "note": "throttle_prefills를 쓰지 않는 단순 사례다. P가 앞에서 잔액 6을 쓰면 뒤의 A·B는 이번에 배정되지 않을 수 있다."}]},code:scheduler,lang:"python"},
"running-budget": {...{"path": "vllm/v1/core/sched/scheduler.py", "highlight": [516, 530], "desc": "요청의 필요량을 양수 조각 상한과 잔액으로 자른다.", "annotations": [{"lines": [516, 530], "color": "sky", "note": "A1·B1을 배정하면 잔액은 4다. 이전부터 진행 중인 C의 필요량 16도 잔액 4에 맞춰 잘린다."}]},code:scheduler,lang:"python"},
"waiting-chunk": {...{"path": "vllm/v1/core/sched/scheduler.py", "highlight": [879, 914], "desc": "새 요청도 남은 입력, chunking 허용 여부, 잔액을 확인한다.", "annotations": [{"lines": [879, 914], "color": "sky", "note": "C의 필요량은 20이다. chunking이 켜져 있고 다른 제약을 통과하면 min(20,4)=4가 후보 배정이다. 저장 공간을 확보했는지는 뒤에서 확인한다."}]},code:scheduler,lang:"python"},
"scheduler-config": {...{"path": "vllm/config/scheduler.py", "highlight": [48, 89], "desc": "총 배정 한도와 요청별 상한 0은 뜻이 서로 다르다.", "annotations": [{"lines": [48, 89], "color": "sky", "note": "max_num_scheduled_tokens는 따로 작게 둘 수 있다. long_prefill_token_threshold=0은 추가 조각 상한을 끈다. 테스트용 기본값과 실제 engine 설정도 구별한다."}]},code:config,lang:"python"},
"attention-products": {...{"path": "transformers/models/mixtral/modeling_mixtral.py", "highlight": [256, 278], "desc": "QK 점수를 만드는 곱과 그 비율로 V를 합치는 곱, 두 행렬 곱이다.", "annotations": [{"lines": [256, 278], "color": "sky", "note": "유효 causal 쌍은 C의 첫 4위치에서 10개, 다음 4위치에서 26개다. 이 eager 경로의 실제 matmul은 mask를 씌우기 전의 넓은 행렬을 계산할 수 있다."}]},code:attention,lang:"python"},
};
