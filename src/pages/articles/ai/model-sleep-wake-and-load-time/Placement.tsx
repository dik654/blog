import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { MODEL_WAKE_PICK_SHORT } from "./viz/pick.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MODEL_MOVE_TOKENS_SHORT } from "./viz/migrate.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(migrate) → 7(scheduler). 숫자는 ../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자. */
export default function Placement() {
  return (
    <>
      <section id="migrate" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 돌던 요청을 옮길 때는 KV 대신 토큰만 보내 다시 계산한다</h2>
        <ShortExplainer spec={MODEL_MOVE_TOKENS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            올리려는 서버가 다른 모델의 요청을 처리 중이면 자리를 내야 한다. ServerlessLLM 저자들은 돌던 요청을 다른 서버로 옮겨 자리를 만들되, KV 캐시는 보내지 않고 입력과 지금까지 생성한 토큰만 보낸다. 받는 쪽이 그 토큰으로 KV를 다시 계산하는 방식이다.
          </p>
          <p className="leading-7">
            이유는 크기 차이다. 토큰은 보통 수십~수백 KB이고 KV는 수 GB에 이른다(저자 설명). 이 선택은 새로운 원리가 아니라 KV 계층 글의 손익 기준을 같은 요청에 적용한 것이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 돌던 요청을 옮길 때 KV를 보낼까 토큰을 보낼까"
          question="입력 8,192 token에 500 token을 생성한 요청을 다른 서버로 옮길 때, 망이 1 GB/s와 10 GB/s라면 각각 어느 쪽이 빠를까?"
          scope="설명용 가정이다. 8,692 token, token당 KV 131,072 byte, 토큰 id 4 byte, 받는 쪽 prefill 25,000 token/s. 옮기는 사이에 생성이 계속되는 보정과 모델 가중치는 이미 올라와 있다는 전제를 넣지 않았다."
          steps={[
            {
              label: "토큰만 보낼 때 크기",
              expression: "8,692 × 4 byte",
              result: "약 34.8 KB",
              reason: "저자가 말한 수십 KB 규모와 같은 자릿수다.",
            },
            {
              label: "KV를 보낼 때 크기",
              expression: "8,692 × 131,072 byte",
              result: "약 1.14 GB",
              reason: "token마다 128 KiB씩이라 토큰의 3만 배가 넘는다.",
            },
            {
              label: "받는 쪽이 다시 계산",
              expression: "8,692 ÷ 25,000",
              result: "약 0.348초",
              reason: "토큰 전송은 무시할 만큼 짧아서 시간은 거의 재계산이 정한다.",
            },
            {
              label: "KV 전송, 망 1 GB/s",
              expression: "1.14 ÷ 1",
              result: "약 1.14초",
              reason: "재계산 0.348초보다 길어서 토큰만 보내는 쪽이 이긴다.",
            },
            {
              label: "KV 전송, 망 10 GB/s",
              expression: "1.14 ÷ 10",
              result: "약 0.114초",
              reason: "재계산보다 짧아 KV를 보내는 쪽이 이긴다. 기준선 3.3 GB/s를 넘는 망에서는 결론이 뒤집힌다.",
            },
          ]}
          conclusion="토큰만 보내는 선택은 망이 3.3 GB/s 기준선보다 느릴 때 옳고, 100 Gbps급 망에서는 KV 전송이 더 빠를 수 있다."
          caveats={[
            "재계산 동안 그 요청은 새 토큰을 내지 못해 사용자에게 멈춤으로 보인다. 저자들은 원래 서버가 생성을 이어 가다 차이가 작아지면 넘기는 방식으로 이 멈춤을 줄인다고 설명한다.",
            "KV 전송은 받는 쪽 자리를 먼저 잡아야 해서 구현이 복잡하다. 단순함이 토큰만 보내는 쪽의 장점이기도 하다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            KV를 통째로 스냅숏해 옮기는 방식은 수십 초에서 분 단위로 느려서 쓰지 않았다는 것이 저자들의 설명이다. 정리하면 옮기는 길은 둘이고, 어느 쪽이 빠른지는 망 대역폭이 3.3 GB/s 기준선 위냐 아래냐로 갈린다.
          </p>
        </div>
      </section>

      <section id="scheduler" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 어느 서버에 올릴까: 시작이 가장 빠른 곳을 어림해서 고른다</h2>
        <ShortExplainer spec={MODEL_WAKE_PICK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버가 여럿이면 모델이 어느 계층에 있는지가 서버마다 다르다. 스케줄러는 서버마다 대기 시간과 로딩 시간을 어림해서 시작이 가장 빠른 곳으로 요청을 보낸다. ServerlessLLM은 로딩 시간을 대기 시간에 모델 크기 ÷ 가장 느린 계층 대역폭을 더해 구한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세 서버 중 어디서 시작할까"
          question="같은 8B 모델 요청이 왔을 때 서버 A(CPU 메모리에 있음, 다른 모델 처리 중), B(디스크에 있음, 한가함), C(원격에서 받아야 함, 한가함) 중 어디가 가장 빠를까?"
          scope="설명용 가정이다. 모델 16 GB, 2절의 대역폭, A의 현재 요청 대기 5초, A의 돌던 요청을 옮기는 비용은 6절의 재계산 0.348초. 옮길 때 받는 서버의 자리는 있다고 가정한다."
          steps={[
            {
              label: "A에서 기다렸다 시작",
              expression: "5 + 0.64",
              result: "5.64초",
              reason: "메모리에 있어 로딩은 짧지만 대기가 길다.",
            },
            {
              label: "B에서 시작",
              expression: "0 + 2.67",
              result: "약 2.67초",
              reason: "한가해서 대기가 없고 디스크 대역폭이 로딩 시간을 정한다.",
            },
            {
              label: "C에서 시작",
              expression: "0 + 16",
              result: "16초",
              reason: "원격에서 받아야 하므로 가장 느리다.",
            },
            {
              label: "A의 돌던 요청을 옮기고 시작",
              expression: "0.348 + 0.64",
              result: "약 0.99초",
              reason: "A를 비우는 비용이 재계산 0.348초뿐이면 5초 대기보다 훨씬 짧으니 A가 가장 빠르다.",
            },
          ]}
          conclusion="기다리면 A가 5.64초로 B(2.67초)에 지지만, 돌던 요청을 옮기면 A가 약 0.99초로 가장 빠르다."
          caveats={[
            "대기 시간과 로딩 시간은 어림값이라 틀릴 수 있다. 저자들은 어림 오차를 GPU 연산 5 ms, 디스크 로딩 40 ms 안쪽으로 보고하면서 가끔 더 크게 틀리는 경우도 적었다.",
            "옮긴 요청이 받는 서버의 계산을 쓰므로 그 서버의 다른 요청이 느려질 수 있는데, 이 영향은 위 계산에 없다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 어림이 쓸모 있으려면 서버마다 무엇을 들고 있는지를 스케줄러가 알아야 한다. 요청을 사본 가까이 보내는 같은 발상은 접두 캐시를 위한 <Link to="/cs/ai/disaggregated-prefill-decode-serving#routing-estimate">캐시 인식 라우팅</Link>에도 나오는데, 여기서는 접두 대신 가중치 사본이 같은 역할을 한다.
          </p>
        </div>
      </section>
    </>
  );
}
