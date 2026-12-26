import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KV_LAYER_OVERLAP_SHORT } from "./viz/layers.shorts";
import { KV_CONNECTOR_SHORT } from "./viz/connector.shorts";
import { KV_NIC_SHARE_SHORT } from "./viz/network.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(connector) → 8(network). 숫자는 ../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자. */
export default function Connectors() {
  return (
    <>
      <section id="connector" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 엔진과 저장소 사이의 연결부는 스케줄러와 워커가 일을 나눠 맡는다</h2>
        <ShortExplainer spec={KV_CONNECTOR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            엔진마다 KV를 놓는 모양이 다르고 저장소도 CPU 메모리, 디스크, 원격으로 제각각이라, 둘을 직접 이으면 조합마다 코드를 새로 써야 한다. 그래서 엔진 쪽에 연결부 한 겹을 두고 그 뒤의 저장소를 갈아 끼운다.
          </p>
          <p className="leading-7">
            vLLM 문서는 연결부를 둘로 나눠 설명한다. 스케줄러와 같은 프로세스에서 도는 스케줄러 쪽 연결부는 어떤 전송을 할지 정하고, 워커 프로세스의 워커 쪽 연결부는 attention 모듈과 함께 KV를 층별로 저장하고 불러온다.
          </p>
          <p className="leading-7">
            이렇게 나누면 &quot;이 요청의 앞부분이 어느 계층에 있나&quot;라는 질문은 스케줄러가 받고, 실제 byte를 옮기는 일은 워커가 맡는다. 그래서 사본이 올 길의 실효 대역폭을 3.3 GB/s 기준선에 견줘 가져올지 다시 계산할지 정하는 판단은 스케줄러 쪽에 넣고, 조각을 묶어 복사 호출마다 붙는 준비 시간을 줄이는 일은 워커 쪽에서 한다.
          </p>
          <p className="leading-7">
            같은 문서에는 연결부 구현이 여럿 나온다. CPU 메모리로 내리는 오프로딩용(CPU 쪽 블록 크기를 token 수로, 쓸 CPU 메모리를 byte로 설정), 이동 라이브러리 위에서 노드 사이로 보내는 것, 여러 연결부를 순서대로 이어 붙이는 다중 연결부 등이다.
          </p>
          <p className="leading-7">
            LMCache는 이 층을 독립된 캐시 계층으로 만든 오픈소스다. 저자들이 핵심으로 드는 것은 이동을 묶어 하고 계산과 입출력을 겹치는 것, 엔진 변화와 분리되는 모듈형 연결부, GPU·CPU·저장소·망에 걸친 캐시를 다루는 제어 API다.
          </p>
        </div>
        <ShortExplainer spec={KV_LAYER_OVERLAP_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 층별로 불러오면 질문 부분의 계산이 가려진다"
          question="8,192 token 앞부분은 CPU 메모리에서 올리고 새 질문 512 token만 계산한다면, 층별로 겹칠 때와 통째로 올린 뒤 계산할 때의 차이는 얼마일까?"
          scope="설명용 가정이다. 32층, 층마다 앞부분 KV 32 MiB, 선로 25 GB/s, 질문 512 token의 prefill 속도 25,000 token/s. 층 l의 계산은 층 l의 앞부분 KV가 올라온 뒤에 시작하고 다음 층 복사와 겹칠 수 있다고 가정한다."
          steps={[
            {
              label: "층 하나를 올리는 시간",
              expression: "33,554,432 byte ÷ 25×10⁹",
              result: "약 1.34 ms",
              reason: "1 GiB ÷ 32층이라 층마다 32 MiB이고, 32층을 합치면 43 ms다.",
            },
            {
              label: "질문 512 token의 층당 계산",
              expression: "512 ÷ 25,000 ÷ 32",
              result: "약 0.64 ms",
              reason: "전체 20.5 ms를 32층으로 나눈 값이다.",
            },
            {
              label: "통째로 올린 뒤 계산",
              expression: "43 + 20.5",
              result: "약 63.5 ms",
              reason: "복사가 끝나야 계산이 시작되니 두 시간이 더해진다.",
            },
            {
              label: "층별로 겹칠 때",
              expression: "32 × 1.34 + 0.64",
              result: "약 43.5 ms",
              reason: "복사가 층당 1.34 ms로 계산보다 느려 선로가 계속 차 있고, 마지막 층의 계산 0.64 ms만 뒤에 붙는다.",
            },
          ]}
          conclusion="층별 불러오기는 질문 부분의 계산 20 ms를 복사 뒤로 숨겨 63.5 ms를 43.5 ms로 줄인다. 그래도 병목이 복사라는 점은 달라지지 않는다."
          caveats={[
            "겹침이 실제로 얼마나 되는지는 연결부 구현과 복사·계산이 쓰는 자원의 경합에 달렸고, 이 값은 가정한 이상적 겹침이다.",
            "질문이 길면 층당 계산이 복사보다 길어져 병목이 계산으로 넘어간다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            LMCache를 vLLM과 함께 쓰면 여러 차례 문답과 문서 분석 부하에서 처리량이 최대 15배 늘었다는 것이 저자들의 보고다(저자 평가이고 부하의 재사용 정도에 크게 달렸다). 같은 저자들은 원격 저장소에서 KV를 가져오는 일이 prefill 지연을 늘릴 수 있다는 점도 짚었다.
          </p>
          <p className="leading-7">
            연결부 구현의 내부(어느 블록을 언제 내리는지, 쫓아내는 규칙)는 이 글의 범위 밖이다. 열어 확인한 것은 연결부 문서의 구성과 설정 이름까지다.
          </p>
        </div>
      </section>

      <section id="network" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 노드 밖으로 나가는 순간 사본은 망 위의 한 줄이 된다</h2>
        <ShortExplainer spec={KV_NIC_SHARE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            다른 서버의 사본을 쓰면 대역폭은 선로 속도가 아니라 그 서버의 NIC를 몇 개 요청이 나눠 쓰느냐로 정해진다. 100 Gbps NIC의 실효 10 GB/s를 요청 네 개가 한꺼번에 가져가면 요청마다 2.5 GB/s이고, 이는 3.3 GB/s 기준선 아래다.
          </p>
          <p className="leading-7">
            그래서 인기 있는 앞부분을 한 서버에만 두면 그 서버에서 가져오는 쪽이 점점 불리해지고, 복사본을 여러 서버에 두거나 스케줄러가 요청을 사본 가까이 보내는 설계가 뒤따른다. 후자는 <Link to="/cs/ai/disaggregated-prefill-decode-serving#paper-mooncake">분리 서빙 글의 Mooncake 절</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            여러 서버가 한 서버에서 동시에 가져가는 상황은 스위치 버퍼를 채우는 다대일 쏠림과 같은 모양이다. 이 쏠림이 망에서 어떻게 막히고 PFC·ECN이 무엇을 다르게 하는지는 <Link to="/cs/gpu/roce-congestion-host-vs-switch#incast">RoCE 혼잡 제어 글</Link>이, 추론에서 RDMA가 필요한 지점은 같은 글의 <Link to="/cs/gpu/roce-congestion-host-vs-switch#inference-need">8절</Link>이 이미 설명했다.
          </p>
          <p className="leading-7">
            신호별 비교(표시, 지연, 스위치 내부 측정값)는 <Link to="/cs/gpu/rdma-congestion-signals">짝글</Link>에 있으니 되풀이하지 않는다. 여기서 가져갈 결론은 하나다. 원격 계층의 대역폭은 선로 속도가 아니라 동시에 가져가는 요청 수로 나눈 값으로 잡아야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
