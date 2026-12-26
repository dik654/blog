import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import StackTable from "@/components/articles/stack-table";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OD_READING } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "When NPUs Are Not Always Faster (arXiv 2605.27435)", href: "https://arxiv.org/abs/2605.27435", note: "2026-12-25 HTML 본문 확인. Snapdragon 8 Gen 3·Hexagon v75·llama.cpp b7588·Q4_0·모델 네 종·표 III·V의 CPU 대 NPU 배수와 Llama-3.2-3B 에너지(22·32·51%). prefill 종단 배수는 그림에만 있어 못 읽음" },
  { label: "Is Your NPU Ready for LLMs? (arXiv 2607.05475)", href: "https://arxiv.org/abs/2607.05475", note: "2026-12-25 HTML 앞 100,000자 확인. 폰 네 종·프레임워크 다섯 종·모델 다섯 종, prefill 1,463.7 대 115.1과 decode 23.0 대 22.8, DDR 읽기 57~60GB/s와 NPU 39.7GB/s, L2 캐시 크기. 뒤 약 24,000자(에너지 절 등)는 못 읽고 에너지 수치는 초록 값" },
  { label: "LLM Inference at the Edge: Mobile, NPU, and GPU Performance Efficiency Trade-offs Under Sustained Load (arXiv 2603.23640)", href: "https://arxiv.org/abs/2603.23640", note: "2026-12-25 초록만 확인. Qwen2.5 1.5B 4비트, 258토큰, 20회, 기기 네 종, 처리량·전력, 저자가 적은 일반화 한계" },
  { label: "LiquidAI/LFM2.5-1.2B-Instruct 모델 카드", href: "https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct", note: "2026-12-25 확인. 기기·엔진·양자화별 속도 표(프롬프트 1K·생성 100 조건), 같은 기기의 Qwen3-1.7B 줄. 헤드라인의 AMD CPU 줄은 양자화·엔진 미표기" },
  { label: "openbmb/MiniCPM5-15B-A2.5B 모델 카드와 config", href: "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B", note: "2026-12-25 확인. 15B 중 2.5B 활성, 기기 한 대에서 52토큰/초(메모리 제한 없음)와 약 3GB에서 30토큰/초, 전문가 선반입 라우팅 학습으로 예측 정확도 약 11% 향상(지표 정의 못 찾음). 공급자 주장" },
];

/** 본문 대응: reading(6절) → sources(7절) → prediction-questions(8절). 숫자는 ../on-device-llm-constraints.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="reading" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 공급자의 속도 한 줄을 읽는 다섯 질문</h2>
        <ShortExplainer spec={OD_READING} />
        <div className={PROSE}>
          <p className="leading-7">
            "폰에서 초당 52토큰"이라는 한 줄에는 대개 조건이 빠져 있다. 아래 다섯 가지가 적혀 있지 않으면 그 숫자는 같은 줄 안에서만 쓸 수 있다.
          </p>
        </div>
        <StackTable
          columns={["질문", "왜 속도가 달라지나", "카드에서 만난 예"]}
          rows={[
            ["어떤 엔진인가", "같은 NPU라도 엔진에 따라 prefill이 12.7배 갈림", "LFM2.5 카드는 CPU 줄에 llama.cpp, NPU 줄에 다른 런타임을 적음"],
            ["몇 비트인가", "읽을 바이트가 곧 상한을 정함(2절)", "같은 카드의 NPU 줄과 헤드라인의 AMD CPU 줄은 양자화 미표기"],
            ["입력 길이는", "prefill 시간과 KV 읽기가 달라짐", "카드 표는 프롬프트 1K·생성 100 조건"],
            ["몇 번째 반복인가", "열이 차면 처리량이 절반 가까이 내려감(5절)", "카드 수치가 식은 기기의 한 번인지 밝히지 않음"],
            ["메모리를 얼마나 쓰나", "상주량이 모자라면 저장 장치에서 읽음", "MiniCPM5 카드는 제한 없음 52토큰/초, 약 3GB에서 30토큰/초"],
          ]}
          caption="마지막 열은 2026-12-25에 연 카드의 표기다. 카드가 조건을 밝히지 않았다고 해서 측정이 틀렸다는 뜻은 아니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            메모리 제한이 걸린 줄은 계산해 볼 만하다. 15B 파라미터를 4.5비트로 두면 15×10⁹ × 4.5 ÷ 8 ≈ 8.4GB이니(가정) 약 3GB는 그 36%만 올려 둔다는 뜻이고, 나머지 전문가는 필요할 때 저장 장치에서 와야 한다. 속도는 52에서 30으로, 58%가 남았다.
          </p>
          <p className="leading-7">
            카드는 어떤 전문가를 미리 가져올지 맞히는 정확도를 학습으로 평균 약 11% 올렸다고 쓰지만, 그 지표의 정의도, 이 속도 하락 중 선반입 실패 탓이 얼마인지도 밝히지 않았다. 활성 파라미터가 2.5B라는 말이 곧 3GB로 돈다는 뜻은 아니라는 점은 <Link to="/cs/ai/total-vs-active-parameters">총량 대 활성량 글</Link>에서 이어 본다.
          </p>
        </div>
        <StackTable
          columns={["유행한 주장", "반대 근거", "깨진 조건"]}
          rows={[
            ["NPU로 넘기면 빠르고 전기도 덜 쓴다", "한 연구: decode 전체 이득 1.05~1.2배, 전부 위임 시 에너지 22~51% 증가. 다른 연구: 엔진에 따라 prefill 12.7배 차", "엔진·모델·프롬프트 길이. 두 연구의 폰과 모델이 달라 직접 비교는 못 함"],
            ["카드의 속도가 곧 쓰는 속도", "한 연구: 반복 두 번에 처리량이 절반 가까이 하락", "열이 찬 뒤. 모델 하나·프롬프트 하나의 결과라 일반화는 저자도 경고"],
          ]}
          caption="초록과 본문에서 직접 읽은 범위의 요약이다. 반증이 없는 주장은 싣지 않았다."
        />
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 직접 열어 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었다. 계산에 쓴 파라미터 수, 가중치당 4.5비트, 읽기 폭 60GB/s는 설명용 가정이지 실제 모델이나 기기의 값이 아니다.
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
          preview="폰별 메모리 사양, 뒤쪽 논문의 에너지 절, 카드 그림의 조건, 애플 계열 기기의 최근 수치."
        >
          <div className={PROSE}>
            <p className="leading-7">
              CPU·GPU·NPU가 한 메모리를 나눠 쓰는 정도와 폰 모델별 대역폭의 공식 사양은 확인하지 못했고, 위의 읽기 폭은 논문의 마이크로벤치마크 값이다. 2607.05475의 뒤쪽 약 24,000자는 읽지 못했다.
          </p>
            <p className="leading-7">
              LFM2.5 카드의 막대 그림은 이미지라 조건을 읽지 못했고, MiniCPM5의 52토큰/초가 어느 양자화와 엔진에서 나왔는지도 카드 문장만으로는 정할 수 없었다. 애플 계열 온디바이스 모델의 2026년 공식 수치는 찾지 못했다.
          </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 숫자를 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            읽기 폭이 40GB/s로 내려가면 0.84GB 모델의 상한은 얼마일까? (답: 약 47토큰/초다. 40을 모델 크기 0.84로 나눈 값으로, 2절의 NPU 쪽 상한과 같다)
          </p>
          <p className="leading-7">
            같은 모델을 3비트(배율 포함 3.5비트)로 두면 60GB/s에서 상한은 얼마일까? (답: 가중치가 약 0.66GB로 줄어 60GB/s에서 약 91토큰/초다, 2절)
          </p>
          <p className="leading-7">
            연산 하나가 2배 빨라지고 그 연산이 토큰 시간의 30%라면 토큰 전체는 몇 배 빨라질까? (답: 1 ÷ (0.7 + 0.15) ≈ 1.18배, 4절)
          </p>
          <p className="leading-7">
            처리량 20토큰/초에 전력 4W인 장치의 토큰당 에너지는 얼마일까? (답: 4 ÷ 20 = 0.2J/토큰, 5절)
          </p>
          <p className="leading-7">
            상주 메모리가 두 배인 모델은 같은 폰에서 속도가 어떻게 달라질까? (답: 대역폭이 같으면 거의 절반이며, 3절의 두 줄이 이 방향을 가리킨다)
          </p>
        </div>
      </section>
    </>
  );
}
