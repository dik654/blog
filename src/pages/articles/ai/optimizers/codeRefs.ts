import sgdPy from "../momentum-optimizer/codebase/torch/optim/sgd.py?raw";
import type { CodeRef } from "@/components/code/types";
import lossUtilsPy from "./codebase/transformers/src/transformers/loss/loss_utils.py?raw";
import trainerPy from "./codebase/transformers/src/transformers/trainer.py?raw";

export const codeRefs: Record<string, CodeRef> = {
  "sgd-basic": {
    path: "torch/optim/sgd.py", code: sgdPy, lang: "python", highlight: [369, 375],
    desc: "PyTorch v2.8.0에서 모멘텀과 가중치 감쇠를 0으로 두고 maximize=False로 설정한다. 학습률이 실수 하나(lr=.1)일 때 param=3, grad=4를 넣으면 param.add_가 2.6을 저장한다.",
    annotations: [
      { lines: [374, 375], color: "emerald", note: "역전파(backward)에서 이미 구한 기울기 gradient를 받아 현재 값에 −lr×gradient를 더한다." },
    ],
  },
  "ga-fixed-cross-entropy": {
    path: "transformers/src/transformers/loss/loss_utils.py", code: lossUtilsPy, lang: "python", highlight: [32, 46],
    desc: "Transformers 커밋 469230357aab0f2b303b0d638c1f8d06edb14184(2026-10-03)에서 확인했다. fixed_cross_entropy에 유효 토큰 총수 8을 받으면 각 마이크로배치의 손실 합을 공통 분모 8로 나눈다. None이면 호출할 때마다 해당 묶음의 평균을 낸다.",
    annotations: [
      { lines: [39, 40], color: "rose", note: "공통 분모를 받으면 reduction을 sum으로 정한다. 이렇게 얻은 손실의 합이 첫 묶음에서 2, 둘째 묶음에서 18이다." },
      { lines: [41, 46], color: "emerald", note: "각각 같은 수 8로 나눈 .25와 2.25를 더하면 전체 평균 2.5를 얻는다." },
    ],
  },
  "ga-num-items-in-batch": {
    path: "transformers/src/transformers/trainer.py", code: trainerPy, lang: "python", highlight: [2297, 2317],
    desc: "같은 커밋의 _get_num_items_in_batch는 −100을 제외하고 유효한 정답 위치를 센다. 어떤 위치를 셀지는 shift_labels가 있는지와 _loss_shifts_labels 설정에 달렸다. 이 예에서는 장치 하나에서 유효 위치 2개와 6개를 합해 8을 얻는다.",
    annotations: [
      { lines: [2300, 2310], color: "sky", note: "손실을 구할 때 정답을 옮기는지 확인하고 유효한 위치를 센다. 원래 정답 배열의 길이를 그대로 더한 값과 다를 수 있다." },
      { lines: [2314, 2317], color: "amber", note: "장치를 여러 개 쓰고 장치 간 평균 옵션을 켰다면 장치마다 센 개수를 모은다. 그 아래 분기에서도 병렬 구성에 맞춰 분모를 조정한다." },
    ],
  },
  "ga-collect-window": {
    path: "transformers/src/transformers/trainer.py", code: trainerPy, lang: "python", highlight: [2256, 2271],
    desc: "get_batch_samples는 먼저 최대 num_batches개까지 묶음을 모은 뒤 공통 분모를 구한다. 마지막에 묶음이 다 차지 않으면 실제로 모은 자료를 세므로 설정값만 곱해 분모를 정하지 않는다.",
    annotations: [
      { lines: [2264, 2271], color: "emerald", note: "예시의 두 묶음을 먼저 모아 둔 뒤 정답이 있는 유효 위치를 세어 8을 얻는다." },
    ],
  },
};
