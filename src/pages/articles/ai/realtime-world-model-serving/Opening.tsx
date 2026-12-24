import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REALTIME_WORLD_MODEL_SERVING_SHORT } from "./viz/serving.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(workload) → 3(steps). 숫자는 ../realtime-world-model-serving.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 늦은 토큰은 느린 것이고 늦은 프레임은 끊긴 것입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            키를 누르면 다음 화면이 바로 그려지는 월드 모델 데모를 서비스로 열어야 한다고 해 봅시다. 서버를 맡은 사람은 LLM 서빙에서 하던 대로 초당 토큰과 첫 토큰까지의 시간, 그리고 GPU 한 장에 몇 명을 얹을지부터 셉니다.
          </p>
          <p className="leading-7">
            그 계산은 첫 줄부터 어긋납니다. 채팅은 토큰이 늦으면 글이 느리게 나올 뿐이지만, 영상 스트림은 프레임이 약속한 시각에 오지 않으면 화면이 멈칫합니다. 한쪽은 속도 지표이고 다른 쪽은 마감 지표입니다.
          </p>
          <p className="leading-7">
            이 글은 영상 월드 모델이 무엇을 배우는지를 다시 설명하지 않습니다. 그 모델은 <Link to="/cs/ai/interactive-video-world-models">조작할 수 있는 영상 월드 모델</Link> 글이 다루고, 여기서는 그 모델을 서버에 올렸을 때 계산, 캐시, GPU 점유가 LLM과 어떻게 달라지는지만 따라갑니다.
          </p>
          <p className="leading-7">
            읽기 전에 알아 둘 것은 둘입니다. KV 캐시가 무엇인지는 <Link to="/cs/ai/kv-cache-fundamentals">KV 캐시 기초</Link>에서, 창 밖을 버리는 방식은 <Link to="/cs/ai/sliding-window-kv-and-attention-sinks">Sliding window KV와 attention sink</Link>에서 먼저 다뤘습니다.
          </p>
        </div>
        <ShortExplainer spec={REALTIME_WORLD_MODEL_SERVING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 셋입니다. 프레임 한 장의 일은 토큰 수에 잡음 제거 횟수를 곱한 만큼 크고, 캐시에는 다 고쳐진 프레임만 올라가며, 사용자 한 명이 GPU를 세션 내내 붙들기 쉽습니다. 아래 절들이 이 셋을 숫자로 확인합니다.
          </p>
          <p className="leading-7">
            숫자는 모두 설명용 가정이거나 논문이 보고한 값입니다. 논문 값은 장비와 조건이 제각각이라 모델끼리 프레임률을 나란히 견주지 않고, 각 값에는 누가 어떤 조건에서 주장했는지를 붙였습니다.
          </p>
        </div>
        <ContentBoundary article="realtime-world-model-serving" />
      </section>

      <section id="workload" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 프레임 하나의 일의 양은 토큰 수 × 잡음 제거 횟수입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            영상 월드 모델의 한 프레임은 잠재 토큰 몇백 개로 표현됩니다. 모델은 잡음이 섞인 그 토큰들을 한 번에 고치는 순전파를 여러 번 돌려 깨끗한 프레임을 만듭니다. 이 반복을 잡음 제거 스텝이라 부릅니다.
          </p>
          <p className="leading-7">
            LLM 디코딩은 토큰 하나에 순전파 한 번입니다. 영상은 프레임 하나에 (프레임당 토큰 수) × (잡음 제거 횟수)번이 듭니다. Dreamer 4 논문이 보고한 설정은 프레임당 256 토큰, 프레임마다 4번의 순전파, 1.6B 매개변수의 동역학 모델입니다.
          </p>
          <p className="leading-7">
            이 설정을 빌려 마감 계산을 손으로 해 봅시다. 초당 20장이라고 가정하면 한 장에 쓸 수 있는 시간은 50ms입니다. 아래 장부는 그 안에서 모델이 해야 할 일이 실제로 들어가는지 보입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 프레임이 마감 안에 들어가나"
          question="256 토큰 × 4번 잡음 제거, 1.6B 모델이면 한 프레임에 계산이 얼마나 들고 50ms 마감 안에 들어가나요?"
          scope="설명용 가정입니다. 초당 20장, 프레임당 256 토큰, 잡음 제거 4번, 매개변수 1.6B, 어텐션 계산은 빼고 순전파 한 번이 토큰당 2 × 매개변수 FLOP, GPU 유효 연산 200 TFLOP/s. 제품 사양 값이 아닙니다."
          steps={[
            { label: "프레임당 순전파 수", expression: "256 × 4", result: "1,024번", reason: "토큰 하나에 한 번인 LLM 디코딩과 달리 같은 프레임을 4번 고칩니다." },
            { label: "초당 순전파 수", expression: "1,024 × 20", result: "20,480번/초", reason: "스트림 하나가 매초 이만큼을 요구합니다." },
            { label: "프레임당 계산량", expression: "2 × 1.6e9 × 1,024", result: "약 3.28 TFLOP", reason: "토큰 하나의 순전파가 매개변수당 곱하기와 더하기 2번이라는 어림입니다." },
            { label: "프레임당 시간", expression: "3.28 ÷ 200", result: "약 16.4ms", reason: "유효 연산을 200 TFLOP/s로 가정한 값이고 실제는 커널 효율에 따라 달라집니다." },
            { label: "마감 대비", expression: "16.4 ÷ 50", result: "약 33%", reason: "나머지 시간이 캐시 읽기, 복원, 전송, 흔들림 여유로 쓰입니다." },
          ]}
          conclusion="작은 모델이면 한 프레임이 마감의 3분의 1을 씁니다. 모델이 10배 커지면 같은 식이 마감을 넘습니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            구분 하나가 서빙에서 중요합니다. LLM 디코딩의 순전파는 토큰 하나라 가중치를 읽는 시간이 지배하지만, 영상의 순전파는 한 번에 256 토큰을 처리해 계산이 지배합니다. 그래서 요청을 묶어도 시간이 거의 공짜로 늘지 않습니다.
          </p>
          <p className="leading-7">
            이 차이는 8절에서 GPU 한 장에 몇 명을 얹을 수 있는지 계산할 때 다시 쓰입니다. 먼저 이 1,024번을 줄이는 방법부터 봅니다.
          </p>
        </div>
      </section>

      <section id="steps" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 스텝을 줄이는 방법은 셋이고, 값은 논문마다 조건이 다릅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            실시간의 대부분은 곱하기의 두 번째 항, 잡음 제거 횟수를 줄이는 데서 나옵니다. 방법은 크게 셋입니다. 여러 스텝 교사의 출력을 소수 스텝 학생이 따라 하게 증류하는 것, 큰 걸음을 직접 배우는 것, 스텝 계산을 재사용하는 것입니다.
          </p>
          <p className="leading-7">
            첫째, 분포 맞추기 증류입니다. CausVid는 양방향으로 보는 영상 확산 모델을 앞에서 뒤로만 만드는 모델로 바꾸고, 여러 스텝 교사가 내는 분포를 학생이 따라가게 해 스텝을 50에서 4로 줄였다고 보고합니다. 초당 9.4장이 단일 GPU에서 나왔다는 것이 저자 평가입니다.
          </p>
          <p className="leading-7">
            둘째, 큰 걸음을 직접 배우는 방식입니다. Dreamer 4는 스텝 크기를 입력으로 받는 지름길 목표로 학습해 프레임당 순전파 4번으로 한 장을 만듭니다. 초록은 이를 단일 GPU의 실시간 상호작용이라고 적었지만, 초당 몇 장인지는 열어 본 범위에서 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            셋째, 계산을 재사용하는 방식입니다. DreamZero는 DiT 캐싱으로 유효 스텝을 16에서 4로 줄이고, 마지막에는 스텝을 4에서 1로 줄인 변형으로 추론을 약 350ms에서 약 150ms로 낮췄다고 보고합니다. 캐싱의 재사용 규칙은 확인하지 못했습니다.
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
            세 방법 모두 서버가 아니라 학습이나 모델 쪽에서 바꾸는 것이라는 점이 중요합니다. 서빙 담당이 할 수 있는 일은 이 값을 마감 계산에 정직하게 넣는 것이고, 스텝이 줄수록 품질이 어디서 깎이는지는 모델 글이 판정합니다.
          </p>
          <p className="leading-7">
            스텝이 줄어도 마감이 닫히지 않는 이유가 하나 더 있습니다. 프레임을 한 장씩 내지 않고 몇 장을 한 묶음으로 내면 조작이 반영되는 시각이 달라집니다. 다음 절이 그 이야기입니다.
          </p>
        </div>
      </section>
    </>
  );
}
