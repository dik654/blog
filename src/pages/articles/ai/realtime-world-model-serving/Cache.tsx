import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RT_CHUNK, RT_CACHE, RT_CONTEXT } from "./viz/serving.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(chunk) → 5(cache) → 6(context). 숫자는 ../realtime-world-model-serving.tsx 머리 주석의 공유 숫자. */
export default function Cache() {
  return (
    <>
      <section id="chunk" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 묶음 생성: 처리량은 오르고 반응은 늦어진다</h2>
        <ShortExplainer spec={RT_CHUNK} />
        <div className={PROSE}>
          <p className="leading-7">
            프레임률과 조작 지연은 다른 숫자다. 초당 24장을 내는 서버라도 키를 누른 뒤 그 입력이 첫 화면에 반영되기까지는 한 프레임이 아니라 한 묶음만큼 걸릴 수 있다.
          </p>
          <p className="leading-7">
            잠재 프레임 하나가 화면 여러 장에 해당하도록 시간 방향으로 압축하는 모델이 흔하고, 모델이 잠재 프레임 몇 개를 한 묶음으로 내기 때문이다. 묶음 단위로 만드는 모델에서는 묶음이 시작될 때 읽은 입력으로 묶음 전체가 만들어지므로, 그 사이에 들어온 키는 다음 묶음을 기다린다.
          </p>
          <p className="leading-7">
            묶음이 화면 4장이라는 값은 설명을 위한 가정이다. 시간 압축은 <Link to="/cs/ai/interactive-video-world-models#video-latent">영상 잠재 토큰 예산</Link>에서 다뤘고, 모델마다 배율이 다르며 이 글은 그 값을 확인하지 못했다. 그래도 묶음이 길수록 반응이 느려지는 방향은 모든 모델에서 같다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 묶음 크기가 반응 지연을 정한다"
          question="초당 24장에서 4장 묶음이면 한 장씩 낼 때보다 최악의 반응이 얼마나 늦어질까?"
          scope="설명용 가정이다. 초당 24장, 묶음 4장, 프레임당 계산 16.4ms(2절의 가정), 묶음 안 4장의 계산이 서로 겹치지 않는다는 단순화다."
          steps={[
            { label: "묶음 길이", expression: "4 ÷ 24", result: "167ms", reason: "입력이 묶음 시작 직후에 도착하면 다음 묶음이 시작될 때까지 이만큼 기다린다." },
            { label: "묶음 생성 시간", expression: "4 × 16.4", result: "65.6ms", reason: "다음 묶음의 첫 화면은 묶음 전체를 만든 뒤에야 나온다고 단순화한다." },
            { label: "묶음일 때 최악", expression: "167 + 65.6", result: "약 232.6ms", reason: "기다림과 생성을 더한 값이다." },
            { label: "한 장씩일 때 최악", expression: "1,000 ÷ 24 + 16.4", result: "약 58.1ms", reason: "한 프레임 길이 41.7ms를 기다려 한 장을 만든다." },
            { label: "비율", expression: "232.6 ÷ 58.1", result: "약 4배", reason: "묶음 크기와 같은 배수로 반응이 늦어진다." },
          ]}
          conclusion="묶음 4장은 최악의 반응을 약 58ms에서 약 233ms로 늘린다. 프레임률은 그대로인데 조작감이 달라진다."
          caveats={["묶음 안의 프레임 계산이 병렬이면 생성 시간은 줄고 기다림은 그대로다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            논문 값에도 같은 방향이 보인다. Self Forcing은 H100 한 장에서 4스텝으로, 묶음 단위로 내면 초당 17.0장에 지연 0.69초, 한 장씩 내면 초당 8.9장에 지연 0.45초라고 보고한다(저자 평가, 같은 논문의 두 변형).
          </p>
          <p className="leading-7">
            묶음은 처리량을 올리는 대신 반응을 늦춘다. 공개 모델들이 초당 프레임 수와 별도로 지연을 따로 적고, 상호작용 월드 모델 벤치마크도 반응 지연을 따로 재는 까닭이다. 서비스 지표를 정할 때도 마감 준수율과 조작 반응을 별개 열로 두어야 한다.
          </p>
        </div>
      </section>

      <section id="cache" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 끝난 프레임만 캐시에, 지금 프레임은 매 스텝 다시</h2>
        <ShortExplainer spec={RT_CACHE} />
        <div className={PROSE}>
          <p className="leading-7">
            LLM의 KV 캐시는 토큰 하나가 확정될 때마다 뒤에 붙고, 앞부분이 같은 요청끼리 공유할 수 있다. 구조는 <Link to="/cs/ai/kv-cache-fundamentals#small-case">KV 캐시 기초</Link>의 3→4 위치 예제와 같다.
          </p>
          <p className="leading-7">
            영상에서는 같은 자리에서 값이 확정되는 순간이 다르다. 지금 만들고 있는 프레임의 토큰은 잡음 제거 스텝마다 값이 바뀌므로 그 프레임의 K와 V를 캐시에 붙일 수 없고, 스텝마다 새로 계산하면서 그 앞의 끝난 프레임들을 읽어 참고한다.
          </p>
          <p className="leading-7">
            프레임이 끝나는 순간에야 K와 V를 한 번 확정해 캐시에 올린다. 위 그림의 작업대와 선반이 이 구분인데, 선반은 읽기만 하고 작업대는 4번 고쳐진다.
          </p>
          <p className="leading-7">
            그래서 결과가 둘 따라온다. 매 스텝이 캐시 전체를 읽으므로 프레임당 읽는 양은 캐시 크기의 4배다. 또 캐시를 요청끼리 공유할 앞부분이 없다. 사용자마다 자기 프레임이 다르니 LLM의 앞부분 공유(prefix 공유)가 통하지 않는다.
          </p>
          <p className="leading-7">
            이 구분은 프레임을 앞에서 뒤로 만드는 확산 모델의 일반 구조를 따라 설명한 것이고, 모델마다 구현은 다르다. Dreamer 4 본문에도 KV 캐시가 나오지만 그 구현 세부는 확인하지 못했다. 이 모델이 보고한 192프레임 맥락이 서버에서 어떤 크기인지는 다음 절에서 센다.
          </p>
        </div>
      </section>

      <section id="context" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 몇 초 만에 차는 맥락, 버리면 끊기는 기억</h2>
        <ShortExplainer spec={RT_CONTEXT} />
        <div className={PROSE}>
          <p className="leading-7">
            LLM의 맥락은 긴 문서 하나가 수만 토큰이어도 대화 한 번에는 보통 끝이 있다. 영상 스트림은 초당 토큰이 일정하게 쏟아져 끝이 없다. 같은 가정으로 맥락이 얼마나 빨리 차는지 세어 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 맥락과 캐시 크기"
          question="192프레임 맥락은 몇 초이고 캐시는 몇 GiB이며, 한 시간 동안 유지하려면 얼마가 필요할까?"
          scope="설명용 가정이다. 초당 20장, 프레임당 256 토큰, 맥락 192프레임(Dreamer 4가 보고한 설정), 토큰당 KV 96 KiB(층 24 × K·V 2 × 1,024값 × 2byte)다."
          steps={[
            { label: "맥락 토큰 수", expression: "192 × 256", result: "49,152 토큰", reason: "프레임 수에 프레임당 토큰 수를 곱한다." },
            { label: "맥락이 몇 초인가", expression: "192 ÷ 20", result: "9.6초", reason: "초당 20장이면 맥락이 10초 안에 찬다." },
            { label: "캐시 크기", expression: "49,152 × 96 KiB ÷ 1,024 ÷ 1,024", result: "4.5 GiB", reason: "스트림 하나가 쥐는 캐시다." },
            { label: "프레임당 캐시 읽기", expression: "4.5 GiB × 4번", result: "18 GiB", reason: "잡음 제거 스텝마다 캐시 전체를 읽는다." },
            { label: "초당 읽기", expression: "18 × 20", result: "360 GiB/s", reason: "대역폭 3 TB/s를 가정하면 약 13%다." },
            { label: "한 시간의 토큰", expression: "20 × 3,600 × 256", result: "18,432,000 토큰", reason: "같은 밀도로 한 시간을 유지하는 경우다." },
            { label: "한 시간의 캐시", expression: "18,432,000 × 96 KiB", result: "약 1.65 TiB", reason: "GPU 메모리 80 GiB의 20배가 넘어 그대로는 둘 수 없다." },
          ]}
          conclusion="캐시는 10초 안에 4.5 GiB가 차고, 한 시간 분량은 TiB 단위라 그대로는 못 둔다. 어딘가에서는 버려야 한다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            World Labs의 RTFM 글도 같은 계산을 비슷한 말로 한다. 4K 해상도 초당 60장을 기존 영상 구조로 이으면 초당 10만 토큰이 넘고, 한 시간 지속하려면 1억 토큰이 넘는 맥락을 봐야 한다는 것이다. 글쓴이가 순진한 방식의 크기를 든 것이지 자기 모델의 값은 아니다.
          </p>
          <p className="leading-7">
            그래서 캐시는 앞을 버리며 굴러간다. Self Forcing은 가장 오래된 프레임의 KV를 지우고 새 것을 붙이는 굴러가는 캐시를 쓰며, 이 방식에 맞추려면 학습도 바꿔야 한다고 밝힌다(학습 방식 비교는 <Link to="/cs/ai/interactive-video-world-models#forcing">영상 월드 모델 글</Link>의 몫이다). 학습할 때 마지막 묶음이 첫 묶음을 보지 못하게 어텐션 창을 제한하는 것이 그 조건이다.
          </p>
          <p className="leading-7">
            그 이유로 저자들은 첫 프레임의 잠재가 다른 프레임과 통계가 달라 보이면 깜빡임이 생긴다고 적는다. 모양은 LLM에서 처음 토큰을 지웠을 때 무너지는 현상과 닮았지만, 논문이 둘의 원인이 같다고 말한 것은 아니다. LLM 쪽 설명은 <Link to="/cs/ai/sliding-window-kv-and-attention-sinks#why-sink">attention sink</Link> 절에 있다.
          </p>
          <p className="leading-7">
            LLM과 가장 크게 갈리는 곳은 버린 것의 값이다. 채팅에서는 창 밖 문장을 잊어도 대화가 이어지지만, 영상에서는 버려진 프레임에 있던 문이 카메라가 돌아왔을 때 다른 모양으로 그려진다. 버리는 순간이 곧 기억이 끊기는 순간이다.
          </p>
        </div>
      </section>
    </>
  );
}
