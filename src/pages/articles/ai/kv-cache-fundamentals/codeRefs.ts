import type { CodeRef } from "@/components/code/types";
import mixtral from "./codebase/transformers/models/mixtral/modeling_mixtral.py?raw";
import cache from "./codebase/transformers/cache_utils.py?raw";
import gemma from "./codebase/transformers/models/gemma4/modeling_gemma4.py?raw";
import qwenConfig from "./codebase/configs/Qwen3.6-27B/config.json?raw";
import museConfig from "./codebase/configs/Muse-Glimmer-30B/config.json?raw";
import gemmaConfig from "./codebase/configs/gemma-4-31B/config.json?raw";
import vllmQwen3Next from "./codebase/vllm/model_executor/models/qwen3_next.py?raw";
import vllmMla from "./codebase/vllm/model_executor/layers/attention/mla_attention.py?raw";

export const codeRefs: Record<string, CodeRef> = {
"current-projection": {...{"path": "transformers/models/mixtral/modeling_mixtral.py", "highlight": [308, 318], "desc": "현재 Q/K/V를 만든 뒤 저장 기록을 갱신한다.", "annotations": [{"lines": [308, 318], "color": "sky", "note": "Q는 (1,4,1,2), 새 K/V는 (1,2,1,2)다. update 뒤 K/V의 위치 길이는 4가 된다."}]}, code:mixtral, lang:"python"},
"repeat-kv-heads": {...{"path": "transformers/models/mixtral/modeling_mixtral.py", "highlight": [244, 253], "desc": "계산용 head를 0·0·1·1로 펼치는 전체 함수다.", "annotations": [{"lines": [244, 253], "color": "sky", "note": "n_rep=2이면 (1,2,4,2)→(1,2,2,4,2)→(1,4,4,2)가 된다. 기존 cache를 다시 저장하지는 않는다."}]}, code:mixtral, lang:"python"},
"eager-read": {...{"path": "transformers/models/mixtral/modeling_mixtral.py", "highlight": [256, 278], "desc": "갱신한 K/V를 펼친 뒤 점수와 출력을 계산한다.", "annotations": [{"lines": [256, 278], "color": "sky", "note": "첫 Q=(1,0), K=(0,c)라 점수가 모두 0이다. 비율 1/4로 V=(c,2c)를 합치면 (2.5,5)가 나온다."}]}, code:mixtral, lang:"python"},
"dynamic-update": {...{"path": "transformers/cache_utils.py", "highlight": [113, 146], "desc": "위치 축인 dim=-2에 새 기록을 이어 붙인다.", "annotations": [{"lines": [113, 146], "color": "sky", "note": "과거 (1,2,3,2)와 현재 (1,2,1,2)를 이어 (1,2,4,2)를 만든다. torch.cat 경로의 물리 복사 비용은 별도다."}]}, code:cache, lang:"python"},
"qwen-config": {...{"path": "configs/Qwen3.6-27B/config.json", "highlight": [15, 99], "desc": "64층의 layer_types와 KV head·폭을 읽는다.", "annotations": [{"lines": [15, 99], "color": "sky", "note": "full_attention은 16개, linear_attention은 48개다. 16×4×256×2×2=64KiB에는 반복 상태가 들어 있지 않다."}]}, code:qwenConfig, lang:"typescript"},
"muse-config": {...{"path": "configs/Muse-Glimmer-30B/config.json", "highlight": [17, 144], "desc": "52층의 local·global 분류와 head·폭·window를 읽는다.", "annotations": [{"lines": [17, 144], "color": "sky", "note": "sliding 39층과 full 13층이다. 모든 위치를 보존하면 52KiB이며, window 2048 뒤의 실제 회수량은 따로 확인해야 한다."}]}, code:museConfig, lang:"typescript"},
"gemma-config": {...{"path": "configs/gemma-4-31B/config.json", "highlight": [16, 116], "desc": "두 층 종류의 KV 모양이 서로 다르다.", "annotations": [{"lines": [16, 116], "color": "sky", "note": "local 50층은 16head·256폭·1024window, global 10층은 4head·512폭이다. num_kv_shared_layers는 0이다."}]}, code:gemmaConfig, lang:"typescript"},
"gemma-shared-projection": {...{"path": "transformers/models/gemma4/modeling_gemma4.py", "highlight": [1172, 1212], "desc": "global에서만 별도 value projection을 없애는 조건이다.", "annotations": [{"lines": [1172, 1212], "color": "sky", "note": "attention_k_eq_v와 not self.is_sliding을 함께 확인한다. raw projection 하나를 공유하는 설정일 뿐 최종 cache 텐서가 같다는 증거는 아니다."}]}, code:gemma, lang:"python"},
"gemma-cache-write": {...{"path": "transformers/models/gemma4/modeling_gemma4.py", "highlight": [1241, 1257], "desc": "raw 값을 공유한 뒤 K와 V에 서로 다른 변환을 적용한다.", "annotations": [{"lines": [1241, 1257], "color": "sky", "note": "K는 k_norm과 위치 회전을, V는 v_norm을 거친다. 그런 다음 두 값을 모두 cache.update에 넘긴다."}]}, code:gemma, lang:"python"},
"vllm-gqa-tp-replicate": {...{"path": "vllm/model_executor/models/qwen3_next.py", "highlight": [302, 318], "desc": "full attention층이 TP 크기와 KV head 수를 비교해 head를 나눌지 복제할지 정한다.", "annotations": [{"lines": [306, 315], "color": "sky", "note": "KV head 4개에 TP8이면 assert 8 % 4 == 0을 통과하고 rank마다 max(1, 4 // 8) = 1개 head를 든다. 두 rank가 같은 head를 갖는 복제다."}]}, code:vllmQwen3Next, lang:"python"},
"vllm-mla-single-kv-head": {...{"path": "vllm/model_executor/layers/attention/mla_attention.py", "highlight": [1373, 1383], "desc": "MLA 층의 cache spec은 KV head 1개, 폭 kv_lora_rank + qk_rope_head_dim이다.", "annotations": [{"lines": [1378, 1381], "color": "sky", "note": "num_kv_heads=1에 max_tp_shards=1이라 TP rank 수와 무관하게 rank마다 같은 latent 줄 전체를 둔다. 폭은 480행의 head_size, 곧 512+64=576이다."}]}, code:vllmMla, lang:"python"},
};
