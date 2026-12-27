import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import ChannelViz from "./viz/ChannelViz";

export default function MemoryChannels() {
  return (
    <section id="memory-channels" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">메모리 채널 수는 대역폭과 최대 용량을 어떻게 바꿀까?</h2>
      <ChannelViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          메모리 채널 수는 CPU가 초당 읽고 쓸 수 있는 데이터의 양과 장착할 수 있는 모듈 수에 영향을 준다. 모듈 수가 늘어나면 최대 용량도 커진다. 두 값은 서버가 가속기에 데이터를 얼마나 빨리 공급할 수 있는지에 영향을 준다.
        </p>

        <p className="leading-7">
          채널 수에 채널당 전송률을 곱하면 이론 대역폭이 나온다. 같은 속도 등급에서 12채널의 대역폭은 8채널의 1.5배다. 디스크에서 학습 데이터를 읽고 전처리해 가속기로 보내는 과정에서 메모리 대역폭을 다 쓴다면 코어를 늘려도 처리량은 오르지 않는다.
        </p>

        <p className="leading-7">
          채널 수에 채널당 모듈 수와 모듈 하나의 용량을 곱하면 전체 용량이 나온다. 한 채널에 모듈 두 개를 꽂으면 전기적 부하가 커져 동작 속도가 낮아지기도 한다. 용량을 늘리면서 대역폭은 줄어들 수 있다.
        </p>
      </div>

      <TermBreakdown
        title="메모리 사양에서 함께 봐야 하는 값"
        description="채널 수가 같아도 실제 모듈 배치와 속도에 따라 결과가 달라진다."
        items={[
          {
            term: "채널 수",
            description: "CPU가 동시에 접근하는 메모리 통로의 수다. 대역폭과 최대 모듈 수를 함께 정한다.",
            example: "같은 속도 등급에서 12채널의 이론 대역폭은 8채널의 1.5배다.",
            boundary: "빈 채널이 있으면 쓸 수 있는 대역폭이 줄어든다. 모듈을 대칭으로 꽂는다.",
          },
          {
            term: "채널당 모듈 수",
            description: "한 채널에 장착할 수 있는 모듈 수다. 전체 메모리 용량의 상한을 정한다.",
            example: "같은 모듈을 채널당 두 개로 늘리면 용량은 두 배가 되지만 동작 속도 등급이 내려갈 수 있다.",
            boundary: "전기적 부하에 따른 제약은 보드와 모듈 종류에 따라 다르다.",
          },
          {
            term: "오류 정정 지원",
            description: "서버나 워크스테이션은 오류 정정 기능이 있는 모듈을 지원하거나 필수로 요구한다.",
            example: "학습이 오래 이어질 때 눈에 띄지 않는 비트 오류를 찾아 바로잡는 데 쓰인다.",
            boundary: "일반 모듈과 그대로 바꿔 쓸 수 있다고 가정하지 않는다. 보드와 CPU의 지원 여부를 확인한다.",
          },
        ]}
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          채널 대역폭과 전기적 부하, 오류 정정의 원리는 <Link to="/cs/gpu/hw-memory">메모리</Link>에서 설명한다. 가속기 서버에서는 메모리 대역폭이 데이터 공급 속도에 한계를 둔다. CPU 제품군을 고르면 사용할 수 있는 채널 수도 정해진다.
        </p>

        <p className="leading-7">
          학습 중 가속기 사용률이 낮고 CPU 쪽 대기 시간이 길다면 데이터 공급이 지연되는지 살핀다. 코어를 늘리기 전에 메모리 채널을 다 채웠는지, 저장 장치에서 읽는 경로에 레인을 충분히 배정했는지 확인한다.
        </p>
      </div>
    </section>
  );
}
