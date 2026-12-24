import ContentBoundary from "@/components/articles/content-boundary";
import OverviewViz from "./viz/OverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        두 장의 합계 용량은 한 장의 용량이 아니다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          소비자 GPU 두 장에 MoE 모델을 올렸는데 가중치는 들어갔고 서버도 떴지만 처리량이 기대보다 낮다. 이때 첫 질문은 &ldquo;용량이 모자란가, 통신이 막혔는가&rdquo;다. 둘은 처방이 정반대라 먼저 갈라야 한다.
        </p>
        <p className="leading-7">
          용량 병목이면 더 큰 메모리나 더 적은 비트의 가중치가 답이고, 통신 병목이면 GPU 경계를 덜 넘기는 배치나 더 좁은 payload가 답이다. 용량을 늘려도 GPU 사이 통로는 넓어지지 않는다.
        </p>
        <ContentBoundary article="consumer-gpu-moe-communication-gap" />
        <p className="leading-7">
          GPU가 두 장이면 메모리는 각자 따로다. 한 GPU가 다른 GPU의 메모리를 자기 것처럼 읽을 수 있으려면 NVLink나 CUDA P2P 같은 직접 경로가 있어야 한다. 소비자 카드에는 이 경로가 없는 모델이 있어서 collective가 호스트 메모리를 거칠 수 있다.
        </p>
        <p className="leading-7">
          MoE의 expert parallel은 라우팅 결과에 따라 dispatch와 combine all-to-all을 매 layer critical path에 추가한다. 그래서 GPU 사이 경로의 영향을 직접 받는다. 다만 모든 MoE가 모든 dense TP보다 더 많은 바이트를 보낸다는 뜻은 아니다.
        </p>
        <p className="leading-7">
          이 글은 세 가지를 순서대로 다룬다. 용량과 메모리 대역폭이 각각 무엇으로 정해지는지, 링크 대역폭을 공식 사양 표로 대조하고 실제 경로를 어떻게 재는지, 그리고 expert 배치·통신 정밀도·overlap·병렬화 전략을 어떤 순서로 A/B 검증할지다.
        </p>
        <p className="leading-7">
          상용 서빙이라면 GeForce 드라이버 라이선스도 먼저 확인한다. 이 라이선스는 데이터센터 배포와 상업 호스팅을 허락하지 않는다. 그래서 판정 순서의 맨 앞에 이 단계를 둔다. 이유는 마지막 절에서 다룬다.
        </p>
        <p className="leading-7">
          카드 세대별 스펙 비교는 <a href="/cs/gpu/hw-gpu-comparison">GPU 비교 글</a>이, PCIe·NVLink의 raw bandwidth 공식은 <a href="/cs/gpu/gpu-interconnects">GPU interconnect 글</a>이, MoE의 VRAM·decode bandwidth tradeoff는 <a href="/cs/ai/model-vram-budgeting">model VRAM budgeting 글</a>이 소유한다. 이 글은 그 셋을 &ldquo;소비자 GPU로 MoE를 서빙할 때 병목을 가르는 순서&rdquo;로 잇고 정의는 링크로 재사용한다.
        </p>
      </div>
      <div className="not-prose">
        <OverviewViz />
      </div>
    </section>
  );
}
