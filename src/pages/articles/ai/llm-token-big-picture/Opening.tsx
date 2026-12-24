import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { STOPWATCH_SHORT, SUMMARY_SHORT, TOKEN_SHORT } from "./viz/opening.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview, 1분 요약) → B(stopwatch) → 0(token-ids). 숫자는 llm-token-big-picture.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 질문 하나가 첫 글자로 돌아오기까지</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            채팅 창에 질문을 보내고 첫 글자가 뜰 때까지 1초도 안 걸립니다. 그 사이에 서버는 줄을 세우고, 글자를 숫자로 바꾸고, 숫자 수천 개짜리 벡터를 수십 개 층에 통과시키고, 다음 토큰을 위해 무언가를 저장합니다. 아래 그림이 그 순서를 1분 안에 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글은 새 이론을 세우지 않습니다. 트랜스포머 구조, KV 캐시, 서빙 엔진, 지연 지표, MoE를 다룬 글은 이미 따로 있고, 이 글은 그 조각을 한 장의 지도로 잇습니다. 절마다 짧은 그림 하나를 먼저 보고, 그 아래 문단에서는 그림이 말하지 못한 이유와 함정만 짚습니다.
          </p>
          <p className="leading-7">
            각 조각을 깊이 보려면{" "}
            <Link to="/cs/ai/transformer-architecture#transformer-block">트랜스포머 블록</Link>,{" "}
            <Link to="/cs/ai/kv-cache-fundamentals#kv-shape">KV 캐시 기초</Link>,{" "}
            <Link to="/cs/ai/vllm-serving#engine-loop">vLLM 엔진 루프</Link>,{" "}
            <Link to="/cs/ai/serving-latency-metrics-and-slo#metrics">지연 지표</Link>,{" "}
            <Link to="/cs/ai/moe-routing-and-load-balancing#sparsity">MoE 라우팅</Link>으로 넘어가면 됩니다.
          </p>
          <p className="leading-7">
            지금은 그림의 여덟 장면 순서만 기억해 두면 충분합니다. 다음 절부터는 그 순서대로 한 장면씩 열어, 숫자를 넣어 다시 봅니다.
          </p>
        </div>
        <ContentBoundary article="llm-token-big-picture" />
      </section>

      <section id="stopwatch" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 첫 글자까지의 시간은 클라이언트 스톱워치로 잽니다</h2>
        <ShortExplainer spec={STOPWATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 토큰까지의 시간(TTFT)을 서버 안의 계산 시간으로 오해하기 쉽습니다. 하지만 사용자가 느끼는 기다림은 보낸 순간부터 첫 글자를 받은 순간까지라서, 대기 줄과 네트워크 전송도 똑같이 들어갑니다.
          </p>
          <p className="leading-7">
            그래서 모델을 바꾸지 않아도 TTFT가 나빠질 수 있습니다. 동시 요청이 몰려 줄에서 200ms를 더 서면 TTFT도 정확히 200ms 늘어납니다. 반대로 GPU를 빠른 것으로 바꿔도 줄이 길면 사용자는 차이를 거의 못 느낍니다.
          </p>
          <p className="leading-7">
            첫 토큰 뒤의 속도는 토큰당 시간(TPOT)으로 따로 봅니다. 질문이 길면 prefill이 길어져 TTFT가 커지고, 답이 길면 TPOT가 체감을 정합니다. 두 숫자를 한 평균으로 섞으면 어느 쪽이 문제인지 사라집니다. 분포와 목표 수준을 정하는 법은{" "}
            <Link to="/cs/ai/serving-latency-metrics-and-slo#metrics">지연 지표 글</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            이제 바깥에서 본 시간은 나눴습니다. 다음 절은 그 시간 안쪽, 글자가 숫자가 되는 첫 단계로 들어갑니다.
          </p>
        </div>
      </section>

      <section id="token-ids" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 글자는 정수 ID가 되고, ID는 표의 행 번호입니다</h2>
        <ShortExplainer spec={TOKEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글 전체가 쓰는 작은 사례는 정수 ID 두 개, [42, 17]입니다(번호는 가정). 뒤의 모든 절은 이 두 토큰이 표의 두 행이 되고, 층을 지나고, 캐시에 쌓이는 과정을 같은 숫자로 따라갑니다.
          </p>
          <p className="leading-7">
            임베딩 조회는 계산이라기보다 찾아보기입니다. 42라는 번호에 의미가 있는 것이 아니라, 42번 행에 학습으로 정해진 숫자 4,096개가 들어 있을 뿐입니다. 같은 ID는 어느 문장에서 나오든 같은 행을 꺼내고, 문맥에 따른 차이는 뒤의 층들이 만듭니다.
          </p>
          <p className="leading-7">
            함정은 토크나이저와 표가 한 쌍이라는 점입니다. 다른 모델의 토크나이저로 자르면 같은 문장도 다른 번호가 나오고, 그 번호로 이 모델의 표를 찾으면 엉뚱한 행을 꺼냅니다. 그래서 모델을 내려받을 때 토크나이저 파일을 함께 받습니다.
          </p>
          <p className="leading-7">
            표의 크기는 어휘 수 행에 은닉 차원 열입니다. Llama 3.1 8B의 공식 설정은 어휘 128,256개, 은닉 차원 4,096이고, 근거는 8절에서 설정 파일로 확인합니다. 두 토큰이 2행 4,096열짜리 숫자 묶음이 되었으니, 다음 절은 이 묶음이 층을 지나는 모습을 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
