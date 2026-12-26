import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ONDEVICE_ACCEL_SHORT } from "./viz/accel.shorts";
import { OD_HEAT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: npu(4절) → heat(5절). 숫자는 ../on-device-llm-constraints.tsx 머리 주석의 공유 숫자. */
export default function Accel() {
  return (
    <>
      <section id="npu" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. NPU는 어디서 이기고 어디서 질까</h2>
        <ShortExplainer spec={ONDEVICE_ACCEL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NPU는 모양이 고정된 큰 행렬 곱 덩어리를 받을 때 힘을 낸다. 그래서 프롬프트를 한꺼번에 읽는 prefill에서 이득을 기대하게 되는데, 2026년에 나온 측정 두 편은 바로 이 대목에서 결론이 엇갈린다.
          </p>
          <p className="leading-7">
            한 편은 Snapdragon 8 Gen 3의 Hexagon NPU에서 llama.cpp(Q4_0)로 Llama·Qwen 3~8B급 모델 네 종을 재서(프롬프트 약 1,281토큰) prefill은 CPU가 NPU보다 최대 1.6배 빨랐다고 보고한다. 다른 한 편은 폰 네 종에 프레임워크 다섯 종을 얹고는 NPU가 prefill에서 가장 낫다고 보고한다.
          </p>
          <p className="leading-7">
            두 결과를 가른 것이 엔진일 수 있다는 단서는 뒤쪽 논문에 있다. 같은 기기의 Qwen2.5-1.5B NPU prefill이 한 엔진은 1,463.7토큰/초, llama.cpp는 115.1토큰/초로 12.7배 차이였고, 저자들은 llama.cpp의 행렬 곱이 벡터 장치만 쓰고 행렬 가속 장치는 놀린다고 설명한다.
          </p>
          <p className="leading-7">
            그러면 앞 논문의 "CPU가 prefill에서 낫다"는 결과는 llama.cpp의 NPU 경로에 한정된 말일 수 있다. 이것은 두 논문을 나란히 읽은 이 글의 해석일 뿐, 두 논문이 서로를 다루지는 않았고 폰과 모델도 다르다. 단정할 수 있는 것은 같은 NPU라도 엔진이 달라지면 결론이 뒤집힌다는 데까지다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            decode에서는 두 논문의 말이 같다. 앞 논문의 표를 보면 decode 행렬 곱 한 번은 모델 네 종 모두 NPU가 1.55~1.67배 빨랐는데도 토큰 하나의 전체 시간은 1.05~1.2배만 줄었다. 엔진 사이의 차이도 decode에서는 거의 없어 23.0 대 22.8토큰/초였다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 연산 하나가 빨라져도 전체는 덜 빨라지는 이유"
          question="행렬 곱이 1.67배 빨라졌는데 토큰 전체가 1.14배라면, 행렬 곱은 원래 시간의 얼마였을까?"
          scope="Llama-3.2-3B, decode, 같은 논문의 표 값이다. 가속되지 않은 부분은 그대로이고 새 오버헤드는 없다고 놓았다(그렇지 않으면 몫이 실제보다 작게 나온다)."
          steps={[
            { label: "전체 시간의 비", expression: "1 ÷ 1.14", result: "0.877", reason: "전체가 1.14배 빨라지면 시간이 0.877배가 된다." },
            { label: "줄어든 몫", expression: "1 − 0.877", result: "0.123", reason: "시간이 12.3% 줄었다." },
            { label: "연산 하나가 줄이는 비", expression: "1 − 1 ÷ 1.67", result: "0.401", reason: "행렬 곱의 시간은 40.1%가 줄었다." },
            { label: "행렬 곱의 몫", expression: "0.123 ÷ 0.401", result: "약 0.31", reason: "행렬 곱이 원래 토큰 시간의 약 31%였다는 뜻이다." },
          ]}
          conclusion="나머지 약 69%가 줄지 않았거나 늘어서, 연산 하나의 1.67배가 전체에서는 1.14배로 깎인다."
          caveats={["같은 계산을 모델 세 종에 하면 몫이 약 0.13~0.44로 퍼진다. 저자는 스케줄링 오버헤드와 백엔드 전환을 원인으로 들며, 몫의 실제 값은 측정하지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            읽기 폭도 한몫한다. 뒤쪽 논문의 마이크로벤치마크에서 NPU의 DDR 읽기는 39.7GB/s로 CPU·GPU의 57~60GB/s보다 좁았고, 그 NPU의 L2 캐시는 약 1MB라 CPU 클러스터 하나의 약 12MB보다 작았다. 2절의 식대로면 읽기 폭이 좁은 길은 decode 상한도 낮다.
          </p>
          <p className="leading-7">
            두 논문이 겹치는 결론은 이렇게 정리된다. decode는 메모리 대역폭에 묶여 NPU가 크게 돕지 못하고, 결과는 프레임워크에 크게 달려 있다. 특히 prefill에서 누가 빠른지는 엔진이 정하니, 폰 한 대의 "NPU 속도" 한 줄만 보고 고르면 틀리기 쉽다.
          </p>
        </div>
      </section>

      <section id="heat" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 오래 돌리면 느려지고, 전기도 먹는다</h2>
        <ShortExplainer spec={OD_HEAT} />
        <div className={PROSE}>
          <p className="leading-7">
            카드의 속도는 대개 기기가 식어 있을 때 한 번 잰 값이다. 한 연구는 같은 질문을 20번 반복해 지속 부하의 처리량을 쟀는데(Qwen2.5 1.5B 4비트, 프롬프트 258토큰), 한 휴대폰은 반복 두 번 만에 처리량이 절반 가까이 떨어졌다.
          </p>
          <p className="leading-7">
            다른 휴대폰은 운영체제가 GPU 주파수의 바닥을 강제해 추론이 결국 끝나 버렸다고 한다. 저자들은 모바일에서는 최고 연산 성능보다 열 관리가 더 중요하다고 결론지으면서, 한 모델과 한 프롬프트로 얻은 플랫폼 단위 결과이니 일반 하드웨어 능력으로 읽지 말라는 단서를 붙였다.
          </p>
          <p className="leading-7">
            처음 초당 20토큰이던 속도가 반으로 줄면 200토큰짜리 답은 10초에서 20초로 늘어난다. 이 값은 설명용 가정이지만, 대화가 길어질수록 같은 질문의 응답 시간이 달라지는 이유로는 충분하다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 토큰 하나에 드는 에너지"
          question="처리량 대 전력으로 보면 어느 장치가 토큰 하나를 더 싸게 만들까?"
          scope="같은 연구가 지속 부하에서 보고한 평균 처리량과 전력이다(Qwen2.5 1.5B 4비트). Hailo-10H의 전력은 2W 미만이라고만 보고돼 2W를 위쪽 값으로 썼다."
          steps={[
            { label: "노트북 GPU", expression: "34.1W ÷ 131.7토큰/초", result: "0.259J/토큰", reason: "와트는 초당 줄이므로 전력을 속도로 나누면 토큰당 줄이 된다." },
            { label: "엣지 NPU", expression: "2W ÷ 6.9토큰/초", result: "0.29J/토큰 미만", reason: "전력이 2W보다 작으니 이 값은 위쪽 한계다." },
            { label: "속도 비", expression: "131.7 ÷ 6.9", result: "약 19배", reason: "저자가 말한 '19배 낮은 처리량에서 에너지 비례성은 같다'와 맞는다." },
          ]}
          conclusion="전력이 작은 장치는 느려도 토큰당 에너지는 비슷할 수 있어서, 밖에서 보이는 속도와 전기 효율은 따로 재야 한다."
          caveats={["두 값 모두 한 모델·한 프롬프트의 플랫폼 단위 결과다.", "Hailo-10H의 한계는 열이 아니라 모듈 안 메모리 대역폭이었다고 저자가 설명한다. 대역폭 상한이 열과 따로 작동한 사례다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            NPU로 넘기면 전기를 덜 쓰리라는 기대도 조건부다. 앞의 Snapdragon 논문은 Llama-3.2-3B를 모두 NPU로 돌리면 CPU만 쓸 때보다 에너지가 프롬프트 약 321토큰에서 22%, 약 641토큰에서 32%, 약 1,281토큰에서 51% 더 들었다고 보고하고, 긴 프롬프트일수록 불리하다고 적는다.
          </p>
          <p className="leading-7">
            반대로 뒤쪽 논문은 스레드 설정, NPU 수면 지연, CPU 폴링 간격 같은 스케줄링 낭비를 줄이면 CPU 주파수 조정만으로 에너지를 최대 39.7%, 에너지 기준 설정으로는 NPU 백엔드의 에너지를 최대 53.2%까지 줄일 수 있다고 한다. 칩 탓이라기보다 소프트웨어가 낭비하는 몫이 크다는 보고다.
          </p>
          <p className="leading-7">
            배치 1 기기에서 이 모든 일이 벌어지는 구조는 <Link to="/cs/ai/llama-cpp-local-inference">llama.cpp 글</Link>이 KV 칸 배열과 층 배치로 풀어 놓았다. 6절에서는 공급자의 속도 한 줄에 이런 조건이 얼마나 빠져 있는지 확인한다.
          </p>
        </div>
      </section>
    </>
  );
}
