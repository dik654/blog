import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FP4_ENGINE_SHORT } from "./viz/engine.shorts";
import { FP4_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "OCP Microscaling Formats (MX) Specification v1.0 (2023-09)",
    href: "https://www.opencompute.org/documents/ocp-microscaling-formats-mx-v1-0-spec-final-pdf",
    note: "PDF 본문 텍스트를 추출해 5.1(블록 정의와 비트 수), 5.3.3(4비트 형식: 부분 정규수, 무한대·NaN 없음, 짝수 반올림, 포화), 5.4.1(E8M0), 6.3(변환 규칙) 문장을 확인. 표와 수식은 텍스트로 나오지 않아 읽지 못함",
  },
  {
    label: "Microscaling Data Formats for Deep Learning (arXiv 2310.10537)",
    href: "https://arxiv.org/html/2310.10537",
    note: "표 1(블록당 원소 32개, 배율 E8M0, MXFP4), 직접 변환 추론 결과(표 2·5·6)와 미세조정 뒤 결과를 확인. 요약 도구로 읽음",
  },
  {
    label: "NVIDIA, Introducing NVFP4 for Efficient and Accurate Low-Precision Inference",
    href: "https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/",
    note: "블록당 원소 16개, E4M3 배율, FP32 텐서 배율, 값 집합, 약 4.5비트, FP16 대비 3.5배·FP8 대비 1.8배, DeepSeek-R1-0528 FP8 대 NVFP4 벤치마크(공급자 주장)",
  },
  {
    label: "NVIDIA, Optimizing Inference for Long Context and Large Batch Sizes with NVFP4 KV Cache",
    href: "https://developer.nvidia.com/blog/optimizing-inference-for-long-context-and-large-batch-sizes-with-nvfp4-kv-cache/",
    note: "새 키·값을 NVFP4로 붙이고 어텐션 전에 FP8로 되돌림, FP8 대비 약 50% 감소, 정확도 손실 1% 미만 주장과 모델·벤치마크 조건",
  },
  {
    label: "vLLM, Quantized KV Cache",
    href: "https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/",
    note: "kv_cache_dtype nvfp4(잠재 512 NVFP4 + 위치 64 FP8 = 352바이트 대 576), 필요 조건(SM100/SM103, FlashInfer, CUDA), 지원하지 않는 조합, nvfp4_swa_fp8과 패딩 11%",
  },
  {
    label: "Pretraining Large Language Models with NVFP4 (arXiv 2509.25149)",
    href: "https://arxiv.org/abs/2509.25149",
    note: "초록만 읽음. 12B 모델, 10조 토큰, 하다마드 변환·2차원 양자화·확률적 반올림·일부 층 고정밀",
  },
  {
    label: "Quantization Hurts Reasoning? (arXiv 2504.04823)",
    href: "https://arxiv.org/abs/2504.04823",
    note: "초록만 읽음. 가중치 8비트·활성 8비트 또는 가중치 4비트·활성 16비트가 무손실, 그 아래는 위험, 모델 크기·출처·과제 난도가 결정 요인, 양자화로 출력이 길어지지 않음",
  },
  {
    label: "DeepSeek-V4 기술 보고서 (arXiv 2606.19348)",
    href: "https://arxiv.org/html/2606.19348v1",
    note: "앞 10만 자만 읽음. 전문가 파라미터 FP4, 후속 학습의 FP4 양자화 인지 학습(전문가 가중치와 인덱서 쿼리·키 경로), 인덱서의 FP4 계산, FP4×FP8 처리량이 현재 하드웨어에서 FP8×FP8과 같다는 문장",
  },
  {
    label: "DeepSeek-V3.2 config.json (Hugging Face)",
    href: "https://huggingface.co/deepseek-ai/DeepSeek-V3.2/raw/main/config.json",
    note: "FP8 e4m3, 배율 ue8m0, 가중치 블록 128 × 128, 잠재 512, 위치 64",
  },
];

/** 본문 대응: 9(hardware) → 10(limits) → 11(sources) → 12(prediction-questions). 숫자는 ../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="hardware" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 받쳐 줘야 할 하드웨어와 엔진</h2>
        <ShortExplainer spec={FP4_ENGINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            4비트 형식은 저장 형식일 뿐이라, 실제로 빨라지려면 연산기와 커널이 그 형식을 알아야 한다. NVIDIA는 5세대 Blackwell 텐서 코어가 NVFP4의 묶음 처리, 동적 배율, 4비트 행렬 곱까지 하드웨어에서 처리한다고 설명한다(공급자 주장).
          </p>
          <p className="leading-7">
            엔진 쪽 조건은 문서에 구체적으로 적혀 있다. vLLM의 NVFP4 KV 캐시(2026-12-25에 읽은 문서 기준)는 FLASHINFER_MLA 백엔드, SM100 또는 SM103 GPU, BF16 활성값, FlashInfer 0.7.4 이상, CUDA 13.4 이상 도구를 요구하며, 일부 모델의 특정 디코드 설정이나 층 건너뛰기 옵션과는 함께 쓸 수 없다. 조건 하나라도 어긋나면 시작할 때 오류가 난다.
          </p>
          <p className="leading-7">
            연산 쪽 이득이 바로 생기는 것도 아니다. DeepSeek-V4 보고서는 FP4와 FP8의 곱 처리량이 현재 하드웨어에서 FP8끼리의 곱과 같다고 적고, 미래 하드웨어에서는 이론상 더 효율적일 수 있다고 덧붙인다. 그러니 지금 4비트에서 얻는 것은 연산이 아니라 메모리 용량과 대역폭이다.
          </p>
          <p className="leading-7">
            KV 캐시도 마찬가지다. 어텐션 전에 FP8로 되돌리는 구현이라 곱셈은 8비트이고, 여기서 다룬 4비트는 저장 형식으로만 쓰인다. 커널이 나아지면서 어떤 이득이 더 생길지는 하드웨어 세대와 소프트웨어 버전을 확인해야 알 수 있다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 어디서 깨지나: 작은 모델, 어려운 과제, 그 아래의 비트</h2>
        <ShortExplainer spec={FP4_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "정확도 1% 이하 저하"는 조건을 떼고 옮길 수 없는 문장이다. NVIDIA의 이 수치는 한 모델(DeepSeek-R1-0528)을 FP8에서 NVFP4로 바꾼 결과이고, KV 글의 "1% 미만"은 Qwen3 480B와 Llama 3.3 70B에서 네 벤치마크로 잰 것이다. 그 글 스스로도 캐시 적중률과 지연 이득이 모델과 맥락 길이에 크게 달렸다고 적는다.
          </p>
          <p className="leading-7">
            독립 연구는 더 신중하다. 추론 모델을 양자화한 한 연구는 가중치 8비트·활성 8비트나 가중치 4비트·활성 16비트까지는 무손실에 가깝다고 보고하면서도, 그보다 낮은 비트는 정확도 위험이 크다고 결론짓는다. 성능을 가르는 요인은 모델 크기, 모델 출처, 과제 난도이며 양자화가 출력을 더 길게 만들지는 않았다고 한다(초록만 읽었고 방향별 크기는 확인하지 못했다).
          </p>
          <p className="leading-7">
            활성값까지 4비트로 내린 사례는 이 글이 확인한 범위에 없다. 위 독립 연구의 무손실 조건도 활성이 8비트 이상이며, vLLM의 NVFP4 KV 설정은 BF16 활성값을 요구한다.
          </p>
          <p className="leading-7">
            형식끼리 견줄 때도 조심해야 한다. NVIDIA는 한 70B 모델의 지식 벤치마크에서 NVFP4 KV가 표준 MX 4비트보다 5% 높았다고 주장하지만, 한 모델의 KV 캐시 실험일 뿐 가중치 정확도와는 다른 이야기다. 블록 크기와 배율 형식 가운데 어느 쪽 덕인지도 나눠 보이지 않았다.
          </p>
          <p className="leading-7">
            2의 거듭제곱 배율을 쓰는 표준 형식에도 하드웨어 호환이라는 장점이 있다. 3절에서 오차가 약 19배라고 한 것은 한 블록의 예일 뿐이라 모델 전체의 차이는 따로 재야 한다. 4비트 아래(삼진·2비트 가중치)는 이 글의 범위 밖이며, 형식 설명과 배포 절차는 <Link to="/cs/ai/quantized-model-deployment">양자화 모델 배포 글</Link>에서 맡는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것이다. 네 값 블록, 이웃 이상치 3.0, 27B 밀집 모델, 61층·토큰 100만 개는 설명하려고 만든 가정이며 측정값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="형식을 나눠 잰 오차, 소형 모델의 손실 크기, 제3자의 4비트 정확도 평가, 4비트 활성 보정 연구, 체크포인트 배포 정밀도는 열어서 확인하지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              OCP 사양의 표(블록 크기와 형식 이름의 표 1)는 PDF에서 텍스트로 나오지 않아 읽지 못했고, 블록당 원소가 32개라는 점은 마이크로스케일링 논문의 표와 NVIDIA 글로 확인했다. NVIDIA 글의 벤치마크와 KV 글의 그림 값은 요약 도구를 거쳐 읽은 근사다.
            </p>
            <p className="leading-7">
              7B~14B에서 16비트 정확도의 95~98%를 회복한다는 제3자에 가까운 평가와 4비트 활성값을 보정하는 후속 연구는 원문을 열지 못해 본문에 쓰지 않았다. DeepSeek-V4가 FP4로 배포하는 체크포인트의 정밀도와 FP4 학습의 품질 영향은 읽은 범위(앞 10만 자)에 없었다.
            </p>
            <p className="leading-7">
              한 모델이 호환을 위해 표준 형식을 골랐다는 서술, 서빙 엔진이 체크포인트 이름만으로 호환을 정하지 못한다고 경고한다는 서술도 확인하지 못했다. 이웃 이상치와 배율 정의가 오차에 미치는 영향은 손계산으로 보였을 뿐 실제 모델의 오차 분포는 재지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            70B 모델 가중치를 4.5비트로 담으면 몇 GB일까? 4.25비트라면? (답: 70 × 10⁹ × 4.5 ÷ 8 ≈ 39.4GB, 4.25비트는 37.2GB, 4절)
          </p>
          <p className="leading-7">
            블록 (0.1, −0.2, 0.3, 0.6)을 부동소수 배율로 양자화하면 오차는 얼마일까? 2의 거듭제곱 배율이라면? (답: 배율 0.6 ÷ 6 = 0.1이라 (1, −2, 3, 6)이 모두 눈금 위에 놓여 오차 0. 2의 거듭제곱은 0.5 ÷ 4 = 0.125, 나눈 값 (0.8, −1.6, 2.4, 4.8)이 (1, −1.5, 2, 4)가 되어 오차 (0.025, 0.0125, 0.05, 0.1), 3절)
          </p>
          <p className="leading-7">
            같은 블록에 이웃 이상치 3.0이 있으면 (0.02, 0.11, −0.30, 0.07)은 어떻게 복원될까? (답: 배율 0.5로 (0, 0, −0.25, 0), 6절)
          </p>
          <p className="leading-7">
            61층, 토큰 10만 개의 KV는 8비트와 NVFP4 구성에서 각각 몇 GB일까? (답: 576바이트 × 61층 × 10⁵토큰 ≈ 3.51GB, 352바이트 × 61층 × 10⁵토큰 ≈ 2.15GB, 7절)
          </p>
          <p className="leading-7">
            NVFP4 KV로 바꾸면 어텐션의 곱셈도 4비트가 될까? (답: 아니요. 어텐션 전에 FP8로 되돌리는 구현이라 곱셈은 8비트이고, 이득은 저장과 읽기 바이트에 있다, 7절과 9절)
          </p>
        </div>
      </section>
    </>
  );
}
