import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits, 절 머리 그림 LIMITS_SHORT) → review(prediction-questions). 질문은 공유 숫자(128 KiB, 4 GiB, 20ms, 0.80·0.20)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 이 지도가 일부러 그리지 않은 것</h2>
        <ShortExplainer spec={LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지도는 길을 보이려고 많은 것을 뺀다. 위치 정보(RoPE), 정규화, 헤드 여러 개를 이어 붙이는 단계, 샘플링 규칙은 그림에 없다. 모두 토큰 하나가 나오는 순서를 바꾸지 않지만, 실제 숫자를 계산할 때는 빠지면 안 된다.
          </p>
          <p className="leading-7">
            숫자의 출처에도 경계가 있다. Llama 3.1 8B는 공식 저장소가 로그인과 사용 동의를 요구해 설정 파일 원문을 직접 열지 못했고 같은 설정을 옮긴 공개 사본으로 값을 확인했지만, Qwen3 두 모델의 설정과 매개변수 수는 공식 저장소에서 확인한 값이다.
          </p>
        </div>
        <ProgressiveDetail
          title="실제 서버에서는 무엇이 더 붙을까?"
          preview="페이지 단위 캐시, 앞부분 공유, 캐시 압축, 추측 디코딩이 같은 길 위에 얹힌다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              서빙 엔진은 캐시를 고정 크기 페이지로 나눠 빈칸 낭비를 줄이고, 여러 요청이 같은 앞부분을 쓰면 그 캐시를 공유한다. 캐시를 8비트로 줄이거나 오래된 줄을 버리는 방식도 있다. 모두 8절의 128 KiB를 어떻게 덜 쓰고 덜 읽을지에 대한 답이다.
            </p>
            <p className="leading-7">
              스텝 시간 20ms와 서버 출력 200 토큰/s는 비교를 위한 가정이다. 실제 스텝 시간은 GPU, 배치 크기, 커널, 가중치 양자화에 따라 크게 달라지므로 측정해야 한다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="prefill과 디코드는 왜 성질이 다를까?"
          preview="prefill은 질문 토큰을 한꺼번에 계산해 연산이 많고, 디코드는 토큰 하나를 위해 가중치와 캐시를 읽어 읽기가 많다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              prefill은 질문 토큰 수천 개를 한 번에 행렬 곱으로 처리하므로 GPU 연산 장치가 바쁘고, 디코드는 토큰 하나를 만들려고 가중치 전체와 캐시를 읽으므로 메모리 대역폭이 먼저 찬다. 그래서 TTFT와 TPOT는 서로 다른 자원에 묶이는 셈이다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            여기서 멈춰도 지도는 완성이다. 마지막 절의 질문으로 각 장면을 바꿔 보면 어느 칸이 어떤 숫자를 움직이는지 스스로 확인할 수 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과가 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 모델에 같은 질문을 보냈는데 오늘은 대기 줄에서 500ms를 더 섰다. prefill 시간이 그대로라면 TTFT와 TPOT는 각각 어떻게 될까? (답: 2절)
          </p>
          <p className="leading-7">
            5절의 예에서 Q를 [0, 1]로 바꾸면 A와 B의 비중은 어떻게 바뀔까? K_A와 V_A는 다시 계산해야 할까? (답: 5절, 6절)
          </p>
          <p className="leading-7">
            Llama 3.1 8B의 KV 헤드가 8개가 아니라 Q 헤드처럼 32개였다면, 8,192토큰 요청 하나의 캐시는 얼마이고 9절의 4 GiB 배치는 몇 GiB가 될까? (답: 8절, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
