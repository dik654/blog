import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RT_MEMORY, RT_SESSION, RT_PIPELINE } from "./viz/serving.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(memory) → 8(session) → 9(pipeline). 숫자는 ../realtime-world-model-serving.tsx 머리 주석의 공유 숫자. */
export default function Session() {
  return (
    <>
      <section id="memory" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 캐시 밖의 기억: 안 무너지는 것과 기억하는 것</h2>
        <ShortExplainer spec={RT_MEMORY} />
        <div className={PROSE}>
          <p className="leading-7">
            캐시가 9.6초에 차면 그보다 오래된 장면은 어딘가에 따로 두어야 한다. 서버 입장에서 선택지는 크게 둘로, 그냥 맥락을 길게 잡거나 오래된 프레임을 캐시 밖 저장소에 두고 필요할 때만 불러온다.
          </p>
          <p className="leading-7">
            긴 맥락은 단순하지만 6절의 계산이 그대로 비용이 된다. 맥락이 두 배면 캐시 크기와 프레임당 읽는 양이 두 배가 되고, 마감 안에 들어오는지는 대역폭이 정한다.
          </p>
          <p className="leading-7">
            자세로 찾는 방식은 프레임마다 카메라의 위치와 방향을 함께 저장하고, 지금 자세와 가까운 프레임만 맥락에 올린다. World Labs의 RTFM은 이를 공간 영역마다 다른 맥락 프레임을 쓰는 맥락 저글링이라 부르고, Matrix-Game 3.0은 카메라를 고려한 기억 검색과 주입을 쓴다고 초록에 적었다.
          </p>
          <p className="leading-7">
            이 방식의 값은 서버 쪽 숫자로 나타난다. 저장소는 스트림당 시간에 비례해 계속 늘고, 꺼낼 프레임 몇 장을 고르는 검색이 마감 안에 끝나야 한다. 게다가 자세를 알아야 하므로 자세를 모르는 장면이나 움직이는 물체에는 낡은 기억을 올릴 수 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">서버가 더 쥐는 것</th>
                <th className="py-2">어디서 깨지나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">긴 맥락</td>
                <td className="py-2 pr-3">캐시 크기와 읽기 대역폭</td>
                <td className="py-2">한 시간은 TiB 단위(6절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">자세로 찾아 넣기</td>
                <td className="py-2 pr-3">프레임+자세 저장소와 검색</td>
                <td className="py-2">자세가 필요하고 움직이는 물체는 낡음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            "한 시간 동안 화면이 안 무너진다"와 "돌아온 곳이 같다"는 다른 주장이다. LingBot-World 2.0 논문은 모델이 긴 시간 동안 시각적으로는 안정하지만 자신이 만든 세계를 진짜로 기억하는 것은 아니라고 한계 절에 직접 적었고, 발표 숫자를 읽는 기준은 <Link to="/cs/ai/interactive-video-world-models#events">조작할 수 있는 영상 월드 모델</Link> 글에 정리했다.
          </p>
          <p className="leading-7">
            그러니 글이나 발표에서 기억 시간이나 지속 시간이 나오면 어느 쪽을 잰 숫자인지부터 확인해야 한다. 명시적인 3D로 세계를 만들어 두는 방식은 반응하는 세계가 아니라서 이 글의 범위 밖으로 두었고, 3D 복원은 별도 글이 맡는다.
          </p>
        </div>
      </section>

      <section id="session" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. GPU를 계속 쥐는 사용자 한 명: 묶음과 세션 고정</h2>
        <ShortExplainer spec={RT_SESSION} />
        <div className={PROSE}>
          <p className="leading-7">
            LLM 서버는 요청 여럿을 한 묶음으로 계속 돌려 GPU 한 장에 사용자 수십 명을 얹는다. 그 용량 계산은 <Link to="/cs/ai/llm-serving-capacity">LLM Serving Capacity</Link>에서 보듯 KV 예산을 요청 수로 바꾸는 일이었다.
          </p>
          <p className="leading-7">
            영상 스트림에서는 두 가지가 그 계산을 바꾼다. 2절에서 본 대로 순전파는 계산이 지배해 요청을 묶어도 시간이 거의 공짜로 늘지 않고, 모든 스트림이 같은 마감을 가져 한 프레임이 늦으면 그 사용자의 화면이 바로 끊긴다.
          </p>
          <p className="leading-7">
            그래서 용량의 병목이 메모리가 아니라 마감 안의 계산 시간이 된다. 얼마나 다른지 직접 계산해 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · GPU 한 장에 몇 스트림을 얹나"
          question="1.6B 모델과 140억 모델에서 마감 50ms 안에 GPU 한 장이 몇 스트림을 받고, 스트림당 GPU는 몇 장일까?"
          scope="설명용 가정이다. 초당 20장, 마감 50ms, 프레임당 계산 2 × 매개변수 × 1,024 FLOP, 유효 200 TFLOP/s, GPU 메모리 80 GiB, 가중치는 bf16, 스트림당 캐시 4.5 GiB, 통신·복원·전송 시간은 뺀 하한이다."
          steps={[
            { label: "1.6B 프레임당 시간", expression: "2 × 1.6e9 × 1,024 ÷ 200e12", result: "16.4ms", reason: "2절의 값이다." },
            { label: "마감 안에 들어가는 수", expression: "50 ÷ 16.4", result: "3.05 → 3스트림", reason: "계산 시간만 보면 한 장이 이만큼이다." },
            { label: "여유를 둔 수", expression: "2 × 16.4 = 32.8, 50 − 32.8", result: "2스트림, 여유 17.2ms", reason: "3스트림은 49.2ms로 흔들림 여유가 0.8ms뿐이라 마감을 놓치기 쉽다." },
            { label: "메모리는 병목인가", expression: "(80 − 3) ÷ 4.5", result: "약 17스트림분", reason: "가중치 약 3 GiB를 빼고 캐시 4.5 GiB씩 센 값이라 계산 쪽 2~3이 먼저 한계다." },
            { label: "140억 프레임당 시간", expression: "2 × 14e9 × 1,024 ÷ 200e12", result: "약 143ms", reason: "매개변수가 약 9배면 시간도 약 9배다." },
            { label: "마감 대비 GPU 수", expression: "143 ÷ 50", result: "약 2.9 → GPU 3장", reason: "통신과 동기화 비용을 뺀 하한이라 실제는 더 크다." },
          ]}
          conclusion="작은 모델은 한 장에 2스트림이고 140억 모델은 스트림 하나에 GPU 3장 이상이 든다. 스트림당 GPU 수를 1 미만으로 낮추려면 프레임당 일을 줄이는 수밖에 없다."
          caveats={["이 식은 계산만 본 어림이고 어텐션과 캐시 읽기는 뺐다. 실제 장비 성능과 공개 모델의 GPU 수는 이 글이 확인한 범위 밖이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            공개 자료에 보이는 모양도 이 어림과 같은 방향이다. DreamZero는 140억 모델을 GB200 두 장에서 약 7Hz로 돌렸다고 보고하고, LingBot-World 2.0은 720p 초당 60장을 여러 GPU의 병렬 구성으로 낸다고 적는다. 1.3B 변형은 GPU 한 장에 올라간다고 한다. 모델끼리 프레임률은 나란히 견주지 않는다.
          </p>
          <p className="leading-7">
            이 점유는 부하 분산도 바꾼다. LLM은 요청마다 가장 한가한 서버로 보내면 되지만, 스트림은 캐시가 사용자마다 따로 있고 공유할 앞부분이 없어 한 GPU에 고정된다. 장애가 나면 요청 하나를 다시 보내는 데서 끝나지 않고 그 세계가 사라진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세션을 옮기거나 지킬 때의 비용"
          question="캐시 4.5 GiB를 다른 GPU로 옮기면 얼마나 멈추고, 대기 GPU에 복제해 두면 대역폭이 얼마나 들까?"
          scope="설명용 가정이다. 캐시 4.5 GiB, 토큰당 KV 96 KiB, 프레임당 256 토큰, 초당 20장, GPU 사이 전송 50 GB/s(약 46.6 GiB/s)다."
          steps={[
            { label: "한 번에 옮기기", expression: "4.5 GiB ÷ 46.6 GiB/s", result: "약 97ms", reason: "마감 50ms의 약 두 배라 옮기는 동안 화면이 두 프레임쯤 멈춘다." },
            { label: "프레임당 새로 붙는 캐시", expression: "256 × 96 KiB ÷ 1,024", result: "24 MiB", reason: "캐시는 끝난 프레임이 붙으며 자란다." },
            { label: "초당 복제량", expression: "24 × 20", result: "480 MiB/s", reason: "대기 GPU에 새로 붙는 프레임만 계속 보내면 이만큼이다." },
            { label: "링크 대비", expression: "0.47 GiB/s ÷ 46.6 GiB/s", result: "약 1%", reason: "복제는 싸고 한 번에 옮기는 것만 비싸다." },
          ]}
          conclusion="세션 이동은 마감을 두 번 놓치지만, 이어 복제는 링크의 1% 정도라 감당할 만하다. 대신 대기 GPU의 메모리를 쓴다."
        />
      </section>

      <section id="pipeline" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 잡음 제거 뒤에 남은 길, 부하 때 내주는 품질</h2>
        <ShortExplainer spec={RT_PIPELINE} />
        <div className={PROSE}>
          <p className="leading-7">
            모델의 출력은 잠재 프레임이라, 사용자가 보려면 화면으로 복원하고 영상으로 인코딩해 네트워크로 보내야 한다. 이 뒷길도 마감 50ms 안에 함께 들어가므로, 모델 계산이 33%를 쓰면 남은 시간에 이 일을 다 해야 한다.
          </p>
          <p className="leading-7">
            공개 자료에는 이 구간을 따로 최적화한 흔적이 있다. LingBot-World 2.0은 잠재 생성이 화면 복원을 기다리지 않게 하고 복원을 전용 작업자에서 병렬로 돌린다고 적었고, Matrix-Game 3.0은 복원기 경량화(pruning)와 양자화를 초록에 적었다.
          </p>
          <p className="leading-7">
            LingBot-World 2.0의 후처리기는 중간 프레임을 합성해 화면을 더 부드럽게 만들기도 한다. 다만 그 보간이 프레임률에 얼마나 기여하는지 수치를 논문에서 찾지 못했으니, 보간을 포함한 초당 프레임 수를 보간 없는 값과 견주면 안 된다.
          </p>
          <p className="leading-7">
            부하가 걸릴 때의 선택도 다르다. LLM은 요청을 대기열에 세워 늦게라도 답하지만 영상은 기다리게 할 수 없어, 서버가 내줄 수 있는 것은 스텝 수 줄이기, 해상도 낮추기, 보간으로 메우기 같은 품질이다. 이는 이 글의 설계 추론이며 특정 서비스의 방식을 확인한 것이 아니다.
          </p>
          <p className="leading-7">
            서비스 지표도 그에 맞춰 달라진다. 대기 시간 분포 대신 마감 준수율을 보되, 마감을 지키려고 품질을 얼마나 깎았는지를 함께 봐야 한다. LLM 쪽 지표 정의는 <Link to="/cs/ai/serving-latency-metrics-and-slo">서빙 지연 지표와 SLO</Link>에서 다뤘다.
          </p>
        </div>
      </section>
    </>
  );
}
