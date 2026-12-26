import ShortExplainer from "@/components/viz/ShortExplainer";
import { AX_MERGE_SHORT, AX_GGUF_SHORT } from "./viz/sections.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const MERGE_PY = `import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import PeftModel

BASE = "<기반 모델 ID 또는 폴더>"          # adapter_config.json의 base_model_name_or_path와 같아야 한다
ADAPTER = "legal-qa-lora-v2"

base = AutoModelForCausalLM.from_pretrained(BASE, dtype=torch.bfloat16)   # 4비트가 아니라 16비트 원본
model = PeftModel.from_pretrained(base, ADAPTER)
merged = model.merge_and_unload()          # 제자리 변경이 아니라 새 모델을 돌려준다 -> 반드시 변수에 받는다
merged.save_pretrained("legal-qa-merged-v2")
AutoTokenizer.from_pretrained(ADAPTER).save_pretrained("legal-qa-merged-v2")   # 토크나이저와 채팅 템플릿도 같이`;

const GGUF_CMD = `# 1) 병합한 폴더를 GGUF로 (16비트 그대로)
python convert_hf_to_gguf.py ./legal-qa-merged-v2 --outfile legal-qa-v2-bf16.gguf --outtype bf16

# 2) 비트 수 줄이기
./build/bin/llama-quantize legal-qa-v2-bf16.gguf legal-qa-v2-Q4_K_M.gguf Q4_K_M

# 3) 어댑터만 따로 GGUF로 (기반은 설정 파일만 있으면 된다)
python convert_lora_to_gguf.py ./legal-qa-lora-v2 --base ./base-config-dir --outtype f16 --outfile legal-qa-lora-v2.gguf`;

/**
 * 본문 대응: 4(merge) → 5(gguf).
 * 명령과 옵션은 PEFT main 문서(checkpoint.md, quantization.md)와 llama.cpp master의 tools/quantize/README.md, convert_lora_to_gguf.py(2026-12-25)를 열어 확인했다. 명령은 이 서버에서 실행하지 않았다.
 * 반올림 표는 파이썬 표준 라이브러리(struct)로 bfloat16·float16 비트 반올림을 직접 계산한 값이다.
 */
export default function Convert() {
  return (
    <>
      <section id="merge" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 병합은 한 줄이지만 순서가 있다</h2>
        <ShortExplainer spec={AX_MERGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            병합 자체는 PEFT의 함수 하나다. 문서(2026-12-25 확인)에 따르면 merge_and_unload는 어댑터 층을 기반 모델에 합쳐 원래 모델과 같은 구조의 모델을 돌려주는데, 제자리에서 바꾸지 않으므로 돌려받은 값을 변수에 받아 써야 한다. 아래 조각은 그 사용법을 문서의 모양대로 이은 것이고 이 서버에서 실행하지는 않았다.
          </p>
        </div>
        <pre className={PRE}>{MERGE_PY}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            합쳐도 답이 같은 까닭은 작은 행렬 하나로 손으로 확인할 수 있다. 기반 가중치 W가 단위행렬이고 랭크 r=1, 배율 lora_alpha÷r=2라고 두면 B=[0.5, −0.25]ᵀ, A=[1, 2]에서 BA는 [[0.5, 1], [−0.25, −0.5]]이고, 배율을 곱한 변화량은 [[1, 2], [−0.5, −1]]이라 합친 W′는 [[2, 2], [−0.5, 0]]이다.
          </p>
          <p className="leading-7">
            입력 x=[1, 1]을 넣으면 W′x는 [4, −0.5]다. 따로 계산한 Wx=[1, 1]에 2·B(Ax)=2·[1.5, −0.75]=[3, −1.5]를 더해도 [4, −0.5]로 같다.
          </p>
          <p className="leading-7">
            같다는 것은 수학의 이야기이고 컴퓨터는 반올림을 한다. 16비트 부동소수점은 1.0 근처에서 값 사이 간격이 bfloat16은 2⁻⁷=0.0078125, float16은 2⁻¹⁰≈0.000977인데, 가중치 1.0에 작은 변화량을 더해 반올림하면 다음처럼 된다(직접 계산, 가중치 1.0은 설명용 값이다).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">더하는 변화량</th>
                <th className="py-2 pr-3">bfloat16에 저장하면</th>
                <th className="py-2">float16에 저장하면</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">0.001</td><td className="py-2 pr-3">1.0 (변화가 사라짐)</td><td className="py-2">1.0009765625</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">0.004</td><td className="py-2 pr-3">1.0078125 (두 배로 부풀음)</td><td className="py-2">1.00390625</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">0.01</td><td className="py-2 pr-3">1.0078125</td><td className="py-2">1.009765625</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            실제 가중치와 변화량이 이 표의 크기인지는 모델마다 달라서 이 산수가 곧 품질 손실의 크기는 아니다. 다만 합친 모델의 출력이 합치기 전의 어댑터 모델과 조금씩 어긋날 수 있다는 것은 숫자로 보이니, 병합 뒤에 같은 평가셋을 다시 푸는 일을 건너뛰지 않는다. 병합을 어떤 정밀도로 하는지는 쓰는 판의 코드에서 확인해야 하는 부분이라 이 글은 단정하지 않는다.
          </p>
          <p className="leading-7">
            4비트로 학습했다면 순서가 더 중요하다. PEFT 양자화 문서는 양자화된 가중치에 병합하면 가중치를 풀어서 더한 뒤 다시 양자화하고, 이 과정을 되풀이하면 반올림 오차가 쌓일 수 있다고 적는다. 그래서 4비트 위에 바로 합치지 않고 16비트 원본을 불러 병합한 다음, 줄이고 싶으면 그 결과를 따로 양자화해 별도의 파일로 다루는 순서가 안전하다. 이 경계의 원리는 <Link to="/cs/ai/lora-training-and-release#practice">LoRA 학습·배포</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="gguf" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. GGUF로 바꾸고 줄이기</h2>
        <ShortExplainer spec={AX_GGUF_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            llama.cpp에서 돌릴 파일은 두 번의 작업으로 만든다. 저장소의 양자화 안내(2026-12-25 확인)대로 먼저 원본 모델을 GGUF로 바꾸고, 그다음 그 파일을 양자화한다. 안내는 입력으로 F32나 BF16 같은 높은 정밀도의 GGUF를 권하고, 16비트로 배포된 모델이라면 outtype을 auto로 두거나 아예 생략해도 된다고 적는다.
          </p>
        </div>
        <pre className={PRE}>{GGUF_CMD}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            세 번째 명령이 어댑터만 바꾸는 길이다. 스크립트 설명에 따르면 --base에는 기반 모델의 설정 파일(config.json, tokenizer.json)이 든 폴더만 있으면 되고 가중치는 필요 없으며, 기반 모델 ID를 주고 허브에서 받게 할 수도 있다. outtype 기본값은 f32이고 f16, bf16, q8_0, auto 중에서 고른다. 이렇게 만든 어댑터 파일은 서버에 그대로 얹을 수 있다.
          </p>
          <p className="leading-7">
            두 번째 명령의 마지막 인자가 양자화 종류이고 안내문의 예는 Q4_K_M, 다른 예에는 Q5_K_M이 나온다. 전체 목록은 쓰는 판의 도움말로 확인한다. --imatrix는 중요도 파일을 써서 양자화를 다듬고, --dry-run은 파일을 만들지 않고 과정만 흉내 낸다. 이미 양자화된 파일을 다시 줄이는 --allow-requantize는 품질을 심하게 떨어뜨릴 수 있다고 안내가 경고하므로 항상 16비트 파일에서 시작한다.
          </p>
          <p className="leading-7">
            파일 크기는 미리 견적할 수 있다. llama.cpp 글에서 본 Q4_K 블록(256개 가중치에 144바이트, 가중치당 4.5비트)을 8B 모델에 곱하면 80억 × 4.5 ÷ 8 ≈ 4.5GB다. k-양자화는 텐서마다 종류를 섞는 것이 기본이라(--pure가 이를 끈다고 안내문이 설명한다) 실제 파일은 이보다 클 수 있으니 이 값은 하한으로 읽는다. 양자화 형식의 내부는 <Link to="/cs/ai/llama-cpp-local-inference">llama.cpp 로컬 추론</Link>에 있다.
          </p>
          <p className="leading-7">
            어떤 종류로 줄일지는 이름의 평판이 아니라 내 평가셋의 점수로 정한다. 16비트 파일, Q5_K_M, Q4_K_M을 같은 시험에 풀려 놓고 합격선을 넘는 가장 작은 파일을 고르면 되는데, 4절의 표가 말해 주듯 줄이는 모든 지점이 점수를 흔들 수 있기 때문이다. 변환한 파일에 채팅 템플릿이 제대로 실렸는지는 점검 항목 가운데 첫째로 본다.
          </p>
        </div>
      </section>
    </>
  );
}
