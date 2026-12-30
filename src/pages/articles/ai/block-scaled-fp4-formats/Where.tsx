import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FP4_BLOCK_SIZE_SHORT } from "./viz/block.shorts";
import { FP4_KV_SHORT } from "./viz/kv.shorts";
import { FP4_DEPLOY_PATHS_SHORT } from "./viz/paths.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(block-size) → 7(kv) → 8(practice). 숫자는 ../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. */
export default function Where() {
  return (
    <>
      <section id="block-size" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 왜 블록을 절반으로 줄이고 배율을 부동소수로 바꿨나</h2>
        <ShortExplainer spec={FP4_BLOCK_SIZE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이웃의 큰 값 하나가 같은 블록의 작은 값을 지우는 일을 막으려는 설계다. 같은 블록에 이상치 3.0이 들어 있으면 배율이 3.0 ÷ 6 = 0.5가 되고, 3절의 네 값 (0.02, 0.11, −0.30, 0.07)은 눈금의 첫 칸 0.5 아래로 떨어져 대부분 0이 된다. 어느 형식의 배율 규칙을 써도 배율은 0.5로 같으니, 차이는 순전히 블록이 이상치를 몇 개나 품느냐에서 온다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            숫자로 보면 복원 값이 (0, 0, −0.25, 0)이라 세 값이 사라지고, 오차 제곱합은 0.0199로 자기 블록에서 배율 0.05를 쓸 때의 1.5 × 10⁻⁴보다 약 133배 크다. 블록을 줄이면 이상치의 피해는 자기 블록 안에 갇히며, 그 대가가 4절에서 센 값당 0.25비트다.
          </p>
          <p className="leading-7">
            NVIDIA는 소개 글에서 E8M0가 배율을 가장 가까운 2의 거듭제곱으로 끌어다 놓는 바람에 블록 최댓값에서 큰 오차를 낼 수 있다고 적었고, 블록당 원소 수를 32개에서 16개로 줄이고 배율을 E4M3로 바꾼 것이 NVFP4의 설계라고 설명한다. 두 변경 가운데 어느 쪽이 오차를 얼마나 줄이는지를 따로 떼어 잰 값은 이 글이 연 자료에서 찾지 못했다.
          </p>
          <p className="leading-7">
            같은 블록의 이웃 이상치는 가중치만의 문제가 아니다. 활성값은 입력마다 이상치가 바뀌니 블록 배율을 실행 중에 계산해야 하고, 가중치처럼 한 번 정해 두고 끝낼 수가 없다. 이 어려움을 줄이는 방법 하나는 <Link to="/cs/ai/smoothquant-activation-smoothing">SmoothQuant 글</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="kv" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 가중치만이 아니라 KV까지: 칸당 576바이트가 352바이트로</h2>
        <ShortExplainer spec={FP4_KV_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가중치만 4비트로 두면 읽는 바이트가 줄고, 활성값까지 내리면 곱셈 자체를 4비트 연산기로 돌릴 수 있으며, KV 캐시를 내리면 긴 맥락과 큰 배치에서 먼저 차는 메모리가 줄어든다. 앞의 둘은 모델 전체의 정밀도 문제이고 KV는 저장 형식의 문제라서, 아래에서는 KV부터 손으로 계산한다.
          </p>
          <p className="leading-7">
            NVIDIA의 KV 캐시 글이 적은 동작은 이렇다. 새 토큰의 키와 값을 NVFP4로 양자화해 캐시에 붙이고, 어텐션을 계산하기 전에 FP8로 되돌린다. 지금 구현이 이 되돌리기를 요구하니 어텐션의 곱셈은 여전히 FP8인 셈이며, 이득을 볼 곳은 저장 공간과 읽는 대역폭뿐이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · KV 한 칸의 바이트"
          question="잠재 압축 어텐션의 KV 칸 하나를 NVFP4로 저장하면 몇 바이트이고, 긴 맥락 전체로는 얼마나 줄까?"
          scope="vLLM 문서가 밝힌 구성이다. 칸마다 잠재 512값과 위치용 64값을 저장하며, 잠재 512값은 NVFP4(16개마다 E4M3 배율 1바이트), 위치 64값은 FP8이다. 층 수 61과 토큰 100만 개(1,000,000)는 설명용 가정이다."
          steps={[
            {
              label: "8비트 저장",
              expression: "512 + 64",
              result: "576바이트",
              reason: "값 하나가 1바이트다. 문서가 FP8 저장과 견주는 기준이 이 값이다.",
            },
            {
              label: "잠재 512값 NVFP4",
              expression: "512 × 4 ÷ 8 = 256, 배율 512 ÷ 16 = 32개 × 1바이트",
              result: "256 + 32 = 288바이트",
              reason: "512 × 4.5 ÷ 8 = 288과 같다. 값당 4.5비트가 이 한 칸에서 그대로 성립한다.",
            },
            {
              label: "위치 64값은 FP8",
              expression: "64 × 1",
              result: "64바이트",
              reason: "vLLM 문서는 위치용 값을 8비트로 둔다. 전체 352바이트 가운데 18%를 차지하는 부분이라 4비트로 내려도 얻는 몫이 작다.",
            },
            {
              label: "합계와 비율",
              expression: "288 + 64 = 352, 352 ÷ 576",
              result: "0.611, 39% 감소",
              reason: "절반까지 줄지 않는 까닭은 위치 64값이 그대로이고 배율 32바이트가 붙어서다. 문서도 576 대 352라고 적는다.",
            },
            {
              label: "61층, 토큰 100만 개",
              expression: "576 × 61 × 10⁶ ÷ 10⁹, 352 × 61 × 10⁶ ÷ 10⁹",
              result: "35.1GB에서 21.5GB",
              reason: "요청 하나가 쓰는 KV다. 같은 메모리에 요청이 1.6배 더 들어간다는 뜻은 되지만, 처리량이 1.6배가 된다는 보장은 아니다.",
            },
          ]}
          conclusion="NVFP4 KV는 칸당 576바이트를 352바이트로 줄여 메모리를 39% 아끼며, 같은 메모리에 약 1.6배의 요청을 담을 수 있게 한다."
          caveats={[
            "층 수와 토큰 수는 가정이고, 문서의 352바이트는 잠재 압축 어텐션 모델 구성에서 나온 값이다. 다른 어텐션 구조의 모델에는 이 계산이 그대로 맞지 않는다.",
            "NVIDIA는 8비트와 견줘 KV 메모리가 약 50% 준다고 적었다. 위치용 값과 배율까지 세면 이 구성에서는 39%이니 조건에 따라 값이 달라진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산을 8비트 저장 글(<Link to="/cs/ai/kv-cache-quantization">KV 캐시 양자화</Link>)의 숫자와 이어 보면 한 칸 576바이트가 똑같이 나온다. 그 글은 8비트로 저장하고 읽는 두 지점의 비율을 풀었고, 여기서는 그 비율 위에 블록 배율을 얹은 셈이다. 어텐션이 고른 칸만 읽는 방식(<Link to="/cs/ai/learned-sparse-attention">학습된 희소 어텐션</Link>)과도 합칠 수 있는데, 그쪽은 읽는 칸 수를 줄이고 이 방식은 칸당 바이트를 줄인다.
          </p>
          <p className="leading-7">
            사정은 층마다 다르다. vLLM 문서에는 슬라이딩 윈도 층과 전체 어텐션 층이 섞인 모델을 위해 전체 어텐션 층만 NVFP4로, 윈도 층은 FP8로 두는 설정(nvfp4_swa_fp8)이 따로 있다. 맥락이 길수록 전체 어텐션 층이 KV 메모리를 지배하므로 이 설정의 이득은 최대 맥락 길이와 함께 커진다고 설명하면서도, 윈도 층의 페이지를 4비트용 크기에 맞추느라 그 층 KV 메모리의 약 11%를 패딩으로 쓴다고 밝히고 있다.
          </p>
        </div>
      </section>

      <section id="practice" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 바뀐 배포 관행: 만든 쪽의 4비트 학습</h2>
        <ShortExplainer spec={FP4_DEPLOY_PATHS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2023년 마이크로스케일링 논문은 4비트 블록 형식을 학습 없이 그대로 적용(direct cast)하면 품질이 크게 떨어진다는 것을 보였다. LLaMA-7B에서 wikitext 퍼플렉시티가 9.488에서 27.201로 올랐고 GPT3-175B의 Lambada 정확도는 0.755에서 0.623으로 내렸으며, 같은 모델의 ARC easy만 0.744 대 0.748로 거의 같았다(저자 평가, 2023년 시점의 4비트 형식과 모델).
          </p>
          <p className="leading-7">
            그 뒤로 접근은 세 길로 갈렸다. 첫째는 학습이 끝난 8비트 체크포인트를 4비트로 후처리하는 길이다. NVIDIA는 DeepSeek-R1-0528을 FP8에서 NVFP4로 바꿨더니 주요 언어 과제의 정확도 저하가 1% 이하였다고 보고한다.
          </p>
          <p className="leading-7">
            일곱 벤치마크의 FP8 대 NVFP4 값은 MMLU-PRO 85 대 84, GPQA 81 대 80, LiveCodeBench 77 대 76, AIME 2024 89 대 91(NVIDIA는 2% 더 높다고 적었다) 같은 식인데, 공급자 자기 보고이며 한 모델의 결과다.
          </p>
          <p className="leading-7">
            둘째는 양자화 오차를 학습에 노출하는 길이다. DeepSeek-V4 보고서는 후속 학습 구간에서 MoE 전문가 가중치와 인덱서의 쿼리·키 경로에 FP4 양자화 인지 학습을 넣었고 전문가 파라미터가 FP4라고 적었다. 같은 보고서가 FP4 학습의 품질 영향을 따로 보고하지 않았으니 여기서도 그 크기는 말하지 않으며, 원리는 <Link to="/cs/ai/quantization-aware-training">양자화 인지 학습 글</Link>에서 풀었다.
          </p>
          <p className="leading-7">
            셋째는 처음부터 4비트로 학습하는 길로, NVIDIA 연구진은 120억 파라미터 모델을 10조 토큰까지 NVFP4로 사전학습했다.
          </p>
          <p className="leading-7">
            이때 쓴 기법은 블록 안 이상치를 줄이는 무작위 하다마드 변환, 순전파와 역전파의 표현을 맞추는 2차원 양자화, 기울기의 편향을 없애는 확률적 반올림, 일부 층의 고정밀 유지이며, 손실과 하류 정확도가 FP8 기준선과 비슷하다고 보고한다(초록 수준, 저자 평가). 무게가 "학습 후에 누군가 양자화한다"에서 "만든 쪽이 4비트를 전제로 학습한다"로 옮겨 가는 셈이다.
          </p>
        </div>
      </section>
    </>
  );
}
