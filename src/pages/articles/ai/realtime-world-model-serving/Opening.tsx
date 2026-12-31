import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RT_OVERVIEW, RT_WORKLOAD, RT_STEPS } from "./viz/serving.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(workload) → 3(steps). 숫자는 ../realtime-world-model-serving.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 늦은 토큰은 느릴 뿐, 늦은 프레임은 끊긴다</h2>
        <ShortExplainer spec={RT_OVERVIEW} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            키를 누르면 다음 화면이 바로 그려지는 월드 모델 데모를 서비스로 열어야 한다고 해 보자. 서버를 맡은 사람은 LLM 서빙에서 하던 대로 초당 토큰과 첫 토큰까지의 시간, 그리고 GPU 한 장에 몇 명을 얹을지부터 세기 쉽다.
          </p>
          <p className="leading-7">
            그 계산은 첫 줄부터 어긋난다. 채팅은 토큰이 늦어도 글이 느리게 나올 뿐이지만, 영상 스트림은 프레임이 약속한 시각에 오지 않으면 화면이 멈칫한다. 한쪽은 속도 지표이고 다른 쪽은 마감 지표인 셈이다.
          </p>
          <p className="leading-7">
            영상 월드 모델이 무엇을 배우는지는 <Link to="/cs/ai/interactive-video-world-models">조작할 수 있는 영상 월드 모델</Link> 글에 맡기고, 여기서는 그 모델을 서버에 올렸을 때 계산, 캐시, GPU 점유가 LLM과 어떻게 달라지는지만 따라간다.
          </p>
          <p className="leading-7">
            KV 캐시가 무엇인지는 <Link to="/cs/ai/kv-cache-fundamentals">KV 캐시 기초</Link>에서, 창 밖을 버리는 방식은 <Link to="/cs/ai/sliding-window-kv-and-attention-sinks">Sliding window KV와 attention sink</Link>에서 먼저 다뤘으니 이 둘은 알고 읽으면 좋다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            붙들 것은 세 가지다. 프레임 한 장의 일은 토큰 수에 잡음 제거 횟수를 곱한 만큼 크고, 캐시에는 다 고쳐진 프레임만 올라가며, 사용자 한 명이 GPU를 세션 내내 붙들기 쉽다. 아래 절들에서 이 셋을 숫자로 확인한다.
          </p>
          <p className="leading-7">
            숫자는 모두 설명용 가정이거나 논문이 보고한 값이다. 논문 값은 장비와 조건이 제각각이라 모델끼리 프레임률을 나란히 견주지 않고, 각 값에는 누가 어떤 조건에서 주장했는지를 붙였다.
          </p>
        </div>
        <ContentBoundary article="realtime-world-model-serving" />
      </section>

      <section id="workload" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 프레임 하나의 일: 토큰 수 × 잡음 제거 횟수</h2>
        <ShortExplainer spec={RT_WORKLOAD} />
        <div className={PROSE}>
          <p className="leading-7">
            영상 월드 모델의 한 프레임은 잠재 토큰 몇백 개로 표현된다. 모델은 잡음이 섞인 그 토큰들을 한 번에 고치는 순전파를 여러 번 돌려 깨끗한 프레임을 만드는데, 이 반복을 잡음 제거 스텝이라 부른다.
          </p>
          <p className="leading-7">
            LLM 디코딩에서는 토큰 하나를 만들 때 순전파를 한 번 한다. Dreamer 4 논문의 마인크래프트 예에서 매개변수 16억 개(1.6B)의 동역학 모델은 한 프레임의 256토큰을 한꺼번에 처리한다.
          </p>
          <p className="leading-7">
            한 프레임을 완성하려면 잡음 제거를 위해 순전파를 4번 한다. 같은 토큰도 처리할 때마다 다시 세면 한 프레임에 256 × 4 = 1,024토큰을 처리한다.
          </p>
          <p className="leading-7">
            이 설정을 빌려 마감 계산을 손으로 해 보자. 초당 20장이라고 가정하면 한 장에 쓸 수 있는 시간은 50ms다. 그 안에 모델이 해야 할 일이 실제로 들어가는지가 아래 장부에서 드러난다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 프레임이 마감 안에 들어가나"
          question="256 토큰 × 4번 잡음 제거, 1.6B 모델이면 한 프레임에 계산이 얼마나 들고 50ms 마감 안에 들어갈까?"
          scope="설명용 가정이다. 초당 20장, 프레임당 256 토큰, 잡음 제거 4번, 매개변수 1.6B, 어텐션 계산은 빼고 순전파 한 번이 토큰당 2 × 매개변수 FLOP, GPU 유효 연산 200 TFLOP/s. 제품 사양 값이 아니다."
          steps={[
            { label: "프레임당 누적 토큰 수", expression: "256 × 4", result: "1,024토큰", reason: "순전파를 4번 하며 한 번에 같은 프레임의 256토큰을 모두 처리한다." },
            { label: "초당 토큰 처리량", expression: "1,024 × 20", result: "20,480토큰/초", reason: "스트림 하나가 초당 20장을 만들려면 순전파를 4 × 20 = 80번 한다." },
            { label: "프레임당 계산량", expression: "2 × 1.6e9 × 1,024", result: "약 3.28 TFLOP", reason: "토큰 하나를 한 번 처리할 때 매개변수마다 곱셈과 덧셈을 한 번씩 한다고 본다." },
            { label: "프레임당 시간", expression: "3.28 ÷ 200 × 1,000", result: "약 16.4ms", reason: "유효 연산을 200 TFLOP/s로 가정한 값이며 실제는 커널 효율에 따라 달라진다." },
            { label: "마감 대비", expression: "16.4 ÷ 50", result: "약 33%", reason: "나머지 시간이 캐시 읽기, 복원, 전송, 흔들림 여유 몫이다." },
          ]}
          conclusion="작은 모델이면 한 프레임이 마감의 3분의 1을 쓴다. 모델이 10배 커지면 같은 식이 마감을 넘는다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            서빙에서 중요한 구분이 하나 있다. LLM 디코딩의 순전파는 토큰 하나라 가중치를 읽는 시간이 지배하지만, 영상의 순전파는 한 번에 256 토큰을 처리해 계산이 지배한다. 그래서 요청을 묶어도 시간이 거의 공짜로 늘지 않는다.
          </p>
          <p className="leading-7">
            이 차이는 8절에서 GPU 한 장에 몇 명을 얹을 수 있는지 계산할 때 다시 쓴다. 먼저 잡음 제거 스텝을 줄이면 프레임당 계산량이 어떻게 달라지는지 살펴보자.
          </p>
        </div>
      </section>

      <section id="steps" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 스텝 줄이기 세 갈래와 조건이 다른 논문 값</h2>
        <ShortExplainer spec={RT_STEPS} />
        <div className={PROSE}>
          <p className="leading-7">
            실시간의 대부분은 곱셈의 두 번째 항인 잡음 제거 횟수를 줄이는 데서 나온다. 길은 크게 셋인데, 여러 스텝 교사의 출력을 소수 스텝 학생이 따라 하게 증류하거나, 큰 걸음을 직접 배우거나, 스텝 계산을 재사용한다.
          </p>
          <p className="leading-7">
            첫째는 분포 맞추기 증류다. CausVid는 양방향으로 보는 영상 확산 모델을 앞에서 뒤로만 만드는 모델로 바꾸고, 여러 스텝 교사가 내는 분포를 학생이 따라가게 해 스텝을 50에서 4로 줄였다고 보고한다. 단일 GPU에서 초당 9.4장이 나왔다는 것은 저자 평가다.
          </p>
          <p className="leading-7">
            둘째는 큰 걸음을 직접 배우는 방식이다. Dreamer 4는 스텝 크기를 입력으로 받는 지름길 목표로 학습해 프레임당 순전파 4번으로 한 장을 만든다. 초록은 이를 단일 GPU의 실시간 상호작용이라고 적었지만, 초당 몇 장인지는 열어 본 범위에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            셋째는 계산 재사용이다. DreamZero는 DiT 캐싱으로 유효 스텝을 16에서 4로 줄이고, 마지막에는 스텝을 4에서 1로 줄인 변형으로 추론을 약 350ms에서 약 150ms로 낮췄다고 보고한다. 캐싱의 재사용 규칙은 확인하지 못했다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방법</th>
                <th className="py-2 pr-3">무엇을 신호로 받나</th>
                <th className="py-2">깨지는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">분포 맞추기 증류(50→4)</td>
                <td className="py-2 pr-3">교사의 여러 스텝 출력 분포</td>
                <td className="py-2">교사와 학생을 다시 학습해야 하고 교사 분포가 상한</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">큰 걸음 학습(4번)</td>
                <td className="py-2 pr-3">스텝 크기를 입력으로</td>
                <td className="py-2">모델을 처음부터 그 목표로 학습</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">계산 재사용(16→4, 4→1)</td>
                <td className="py-2 pr-3">캐싱과 스텝 수 변형(DreamZero)</td>
                <td className="py-2">재사용 규칙은 확인하지 못함</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            눈여겨볼 점은 세 방법 모두 서버가 아니라 학습이나 모델 쪽에서 바꾸는 것이라는 데 있다. 서빙 담당이 할 수 있는 일은 이 값을 마감 계산에 정직하게 넣는 것까지이고, 스텝이 줄수록 품질이 어디서 깎이는지는 모델 글이 판정한다.
          </p>
          <p className="leading-7">
            스텝이 줄어도 마감이 닫히지 않는 이유가 하나 더 있다. 프레임을 한 장씩 내지 않고 몇 장을 한 묶음으로 내면 조작이 반영되는 시각이 달라지는데, 다음 절에서 그 이야기를 한다.
          </p>
        </div>
      </section>
    </>
  );
}
