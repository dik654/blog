import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH_SHORT, KV_SHORT, SIZE_SHORT } from "./viz/cache.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(kv-cache, A·B→C→D→E 추적) → 5(kv-size, 설정 파일 원문) → 6(batch, 같은 4 GiB 두 배치). */
export default function Cache() {
  return (
    <>
      <section id="kv-cache" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. KV 캐시는 K와 V만 쌓고 Q는 버립니다</h2>
        <ShortExplainer spec={KV_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            6절에서 본 성질 때문에 캐시가 성립합니다. 각 줄의 K와 V는 그 토큰이 들어올 때 한 번 정해지고 뒤에서 바뀌지 않으니, 저장해 두면 다음 토큰마다 앞 토큰 전체를 다시 계산하지 않아도 됩니다. 새로 계산하는 것은 방금 들어온 토큰 한 줄뿐입니다.
          </p>
          <p className="leading-7">
            그림의 두 점을 구분해 보세요. 분홍 원은 "읽어 달라"는 작은 요청이고, 하늘색 네모는 실제로 옮겨지는 K·V 값입니다. 요청은 몇 바이트지만 값은 다음 절에서 셀 만큼 큽니다. 디코드가 계산보다 메모리 읽기에 묶이는 이유가 이 차이입니다.
          </p>
          <p className="leading-7">
            Q를 저장하지 않는 이유는 쓸 곳이 없어서입니다. D의 Q는 D가 무엇을 찾는지라서 D를 처리하는 그 스텝의 채점에만 쓰입니다. E를 처리할 때는 E의 새 Q가 앞 줄 전체를 다시 채점하므로 D의 Q를 다시 볼 일이 없습니다.
          </p>
          <p className="leading-7">
            캐시의 정확한 모양과 저장 방식은{" "}
            <Link to="/cs/ai/kv-cache-fundamentals#kv-shape">KV 캐시 기초</Link>가 다룹니다. 여기까지로 무엇이 쌓이는지는 정해졌고, 다음 절은 그것이 몇 바이트인지 셉니다.
          </p>
        </div>
      </section>

      <section id="kv-size" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 토큰 하나의 K·V는 128 KiB입니다</h2>
        <ShortExplainer spec={SIZE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            숫자는 모델 설정 파일에서 옵니다. Llama 3.1 8B의 설정에는 층 수, Q 헤드 수, KV 헤드 수, 헤드 한 칸의 크기가 적혀 있고, 이것을 그대로 곱하면 토큰 하나의 캐시 크기가 나옵니다.
          </p>
        </div>
        <CitationBlock
          source="Llama 3.1 8B config.json (Hugging Face 공개 사본, 2026-12-24 확인)"
          citeKey={1}
          type="spec"
          href="https://huggingface.co/unsloth/Llama-3.1-8B/blob/main/config.json"
        >
          <code>"hidden_size": 4096, "intermediate_size": 14336, "num_attention_heads": 32, "num_hidden_layers": 32, "num_key_value_heads": 8, "head_dim": 128, "torch_dtype": "bfloat16", "vocab_size": 128256</code>
        </CitationBlock>
        <CalculationWalkthrough
          title="계산 장부 · 토큰당 KV 크기"
          question="Llama 3.1 8B는 토큰 하나마다 캐시에 몇 바이트를 쌓을까요?"
          scope="BF16 그대로 저장하고, 압축·양자화·페이지 단위 여유 공간은 빼고 셉니다."
          steps={[
            { label: "헤드 하나", expression: "128칸 × 2바이트", result: "256바이트", reason: "head_dim 128, BF16은 숫자 하나에 2바이트입니다." },
            { label: "K와 V", expression: "256바이트 × 2", result: "512바이트", reason: "같은 크기의 K와 V를 둘 다 저장합니다." },
            { label: "KV 헤드", expression: "512바이트 × 8", result: "4,096바이트", reason: "num_key_value_heads가 8입니다. Q 헤드 32개를 곱하면 네 배로 틀립니다." },
            { label: "층", expression: "4,096바이트 × 32", result: "131,072바이트 = 128 KiB", reason: "층마다 따로 저장하므로 num_hidden_layers 32를 곱합니다." },
            { label: "토큰 수", expression: "128 KiB × 8,192, 128 KiB × 131,072", result: "1 GiB, 16 GiB", reason: "요청 하나가 차지하는 캐시는 토큰 수에 그대로 비례합니다." },
          ]}
          conclusion="Llama 3.1 8B는 토큰당 128 KiB, 8,192토큰 요청 하나에 1 GiB, 최대 문맥 131,072토큰이면 16 GiB를 씁니다."
          caveats={["KV를 8비트로 줄이면 절반, 페이지 단위 할당은 마지막 페이지의 빈칸만큼 더 씁니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            설정의 32층과 KV 헤드 8개, 칸 128개를 그대로 곱하면 32 × 8 × 2 × 128 × 2바이트, 곧 131,072바이트입니다. 흔한 실수는 Q 헤드 32를 넣는 것이고, 그러면 512 KiB로 네 배 부풀려 셉니다.
          </p>
          <p className="leading-7">
            이 숫자는 두 가지 한계를 따로 만듭니다. 용량 쪽에서는 GPU 메모리에서 가중치를 뺀 나머지를 요청당 크기로 나눈 값이 동시에 받을 수 있는 요청 수입니다. 대역폭 쪽에서는 토큰 하나를 만들 때마다 그 요청의 캐시 전체를 읽어야 하므로, 문맥이 길수록 토큰마다 느려집니다.
          </p>
          <p className="leading-7">
            같은 계산을 Qwen3-30B-A3B의 설정(48층, KV 헤드 4개, 칸 128개)에 넣으면 토큰당 96 KiB입니다. 모델마다 설정이 달라 결과가 크게 바뀌므로, 숫자를 외우기보다 설정 파일의 네 값을 찾는 습관이 쓸모 있습니다.
          </p>
        </div>
      </section>

      <section id="batch" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. KV 총량이 같아도 배치가 서버 출력을 네 배로 만듭니다</h2>
        <ShortExplainer spec={BATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            두 배치는 메모리 쪽에서 구별되지 않습니다. 8,192토큰 요청 네 개와 32,768토큰 요청 하나는 캐시 합계가 4 GiB로 같고, 스텝마다 읽는 양과 Q·K 비교 횟수도 같습니다. 차이는 스텝 하나가 끝날 때 몇 개의 요청이 토큰을 하나씩 받느냐에 있습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 4 GiB, 다른 출력"
          question="스텝 하나가 20ms라면 두 배치의 서버 출력은 초당 몇 토큰일까요?"
          scope="스텝 시간이 캐시 읽기로 정해져 두 배치가 같다고 둡니다(가정). 가중치 읽기와 스케줄러 시간은 빼고 셉니다."
          steps={[
            { label: "KV 합계(왼쪽)", expression: "8,192토큰 × 4요청 × 128 KiB", result: "4 GiB", reason: "요청마다 1 GiB씩 네 개입니다." },
            { label: "KV 합계(오른쪽)", expression: "32,768토큰 × 1요청 × 128 KiB", result: "4 GiB", reason: "토큰 수가 네 배인 요청 하나라 합계가 같습니다." },
            { label: "스텝당 출력", expression: "요청 4개 × 1토큰, 요청 1개 × 1토큰", result: "4토큰, 1토큰", reason: "디코드 스텝 하나에 요청마다 토큰 하나가 나옵니다." },
            { label: "초당 출력", expression: "4토큰 ÷ 0.02초, 1토큰 ÷ 0.02초", result: "200 토큰/s, 50 토큰/s", reason: "같은 시간 같은 읽기로 네 배의 토큰을 냅니다." },
          ]}
          conclusion="KV 총량과 비교 횟수가 같아도 묶인 요청 수만큼 스텝당 출력 토큰이 늘어 서버 출력은 200 대 50 토큰/s입니다."
          caveats={["20ms는 비교를 위한 값입니다(가정). 실제 스텝 시간은 가중치 읽기, 배치 크기, 커널에 따라 달라집니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실제 디코드에서는 캐시보다 가중치 읽기가 더 큰 몫일 때가 많고, 이때 배치의 이득은 더 커집니다. 가중치는 스텝마다 한 번 읽어 묶인 요청 전체가 나눠 쓰기 때문입니다. 반대로 요청 하나의 TPOT는 배치가 커질수록 조금씩 늘어나므로, 서버 출력과 사용자 체감 사이에서 고릅니다.
          </p>
          <p className="leading-7">
            스텝마다 요청을 바꿔 끼우는 방식은{" "}
            <Link to="/cs/ai/vllm-serving#engine-loop">vLLM 엔진 루프</Link>에서 이어집니다. 지금까지의 층은 모두 FFN이 하나인 dense 구조였고, 다음 절은 그 FFN 자리를 바꾼 MoE로 넘어갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
