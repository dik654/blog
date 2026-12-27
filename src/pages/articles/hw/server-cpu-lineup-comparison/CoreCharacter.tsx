import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CoreViz from "./viz/CoreViz";

export default function CoreCharacter() {
  return (
    <section id="core-character" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">같은 128코어라도 작업 속도가 달라지는 이유</h2>
      <CoreViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          같은 세대의 서버 CPU에도 특성이 다른 코어가 있다. 단일 스레드 성능을 우선하는 코어가 있고, 면적과 전력을 아껴 더 많은 코어를 넣도록 설계한 고밀도 코어가 있다. 양쪽 모두 128코어라도 잘 맞는 작업이 다르다.
        </p>

        <p className="leading-7">
          가속기 서버의 CPU는 데이터를 읽고 디코딩하고 전처리한다. 이런 작업은 여러 코어가 나눠 처리할 수 있어 고밀도 코어가 유리한 경우가 많다. 한 스레드가 오래 맡아야 하는 단계가 있다면 그 단계는 단일 스레드 성능에 따라 속도가 정해진다.
        </p>

        <p className="leading-7">
          코어와 메모리, 가속기가 어디에 연결됐는지에 따라 같은 작업에 시간이 두 배나 걸릴 수도 있다. 이때는 코어를 더 사기 전에 장치 배치부터 살펴야 한다.
        </p>
      </div>

      <h3 id="numa-placement" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        다른 소켓에 있는 메모리를 쓰면 어떤 통로가 추가될까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          두 소켓을 쓰는 서버는 메모리와 확장 슬롯이 소켓마다 나뉜다. 가속기도 일부는 0번 소켓의 레인에, 나머지는 1번 소켓의 레인에 연결된다. 0번 소켓의 메모리에서 1번 소켓의 가속기로 데이터를 보내면 소켓 사이의 통로를 한 번 더 지난다.
        </p>

        <p className="leading-7">
          먼저 하드웨어 배치에서 가속기가 연결된 소켓을 찾는다. 데이터를 읽는 프로세스가 그 소켓의 코어와 메모리를 쓰도록 지정하면 이 데이터가 다른 소켓을 거칠 필요가 없다. 소프트웨어 설정으로도 실제 성능이 달라지는 이유다.
        </p>

        <p className="leading-7">
          소켓이 하나면 소켓 사이를 오가는 일도 없다. 레인이 충분하다면 구성이 단순하고 성능을 예측하기도 쉽다. 이 예에서는 레인이나 메모리 용량이 모자랄 때 소켓을 늘리는 방안을 검토한다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="코어 수를 늘려도 처리량이 안 오를 때 확인할 것"
          preview="데이터 공급이나 장치 배치에 문제가 있으면 코어가 기다릴 수 있다. 사용률과 대기 시간을 함께 본다."
        >
          <p className="leading-7">
            먼저 저장 장치에서 읽는 경로를 살핀다. 레인이 부족하거나 다른 장치와 나눠 쓰면 읽기 대역폭이 먼저 한계에 닿는다. 이때는 연결 경로를 바꾼다.
          </p>
          <p className="leading-7">
            다음은 메모리 대역폭이다. 채널이 비었거나 메모리 속도 등급이 낮아지면 전처리가 끝날 때까지 더 기다릴 수 있다. 모듈을 대칭으로 배치하는 것만으로도 나아지는 경우가 있다.
          </p>
          <p className="leading-7">
            마지막으로 프로세스와 가속기가 다른 소켓에 배치됐는지 본다. 소켓 사이를 계속 오가면 사용률은 높아도 작업이 더디다. 여러 가속기를 함께 쓸 때의 통신 배치는 <Link to="/cs/ai/parallelism-strategy-and-placement">병렬화 전략과 배치</Link>에서 살펴본다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
