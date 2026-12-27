import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import ParallelPatternViz from "./viz/ParallelPatternViz";
import TpCollectiveViz from "./viz/TpCollectiveViz";

export default function LinkAxis() {
  return (
    <section id="link-axis" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        모델을 나누면 어느 길로 몇 번 통신할까?
      </h2>
      <TpCollectiveViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          70B 모델의 최소 용량 210.4 GiB와 실행 여유분을 한 장에 담을 수 없다면 여러 장에 나눠야 한다. 연결 이름이 NVLink인지 이더넷인지 확인한 뒤, 요청 하나의 각 층에서 어떤 자료가 몇 번 오가는지 본다. 장치들을 촘촘히 이은 내부 연결에서 통신이 끝나는지, 랙 사이의 외부 통신망까지 지나는지도 확인한다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          예를 들어 텐서 병렬도 2로 가중치를 두 장에 나눴다고 하자. 각 가속기는 자기 몫을 계산한 뒤 다음 층으로 가기 전에 집단 통신으로 결과를 합친다. 이 일이 수십 개 층에서 반복되니 짧은 지연도 토큰당 시간(TPOT)에 쌓인다. 모델 전체가 한 장에 들어가면 이 통신이 필요 없어 카드마다 독립적인 복제본을 둘 수 있다.
        </p>
      </div>

      <TermBreakdown
        title="한 요청이 통신하는 세 범위"
        description="요청이 자료를 어디에서 읽고 어디까지 보내는지 따라간다."
        items={[
          {
            term: "장치 내부 HBM",
            description: "한 가속기의 연산 장치가 자기 HBM에서 가중치와 KV 캐시를 읽는 범위다.",
            example: "70B 모델이 한 장에 들어가면 모델을 나눠 계산할 때의 집단 통신을 거치지 않고 토큰을 생성할 수 있다.",
            boundary: "여러 장의 대역폭을 합하면 요청 하나가 실제로 쓰는 HBM 대역폭보다 크게 잡을 수 있다.",
          },
          {
            term: "Scale-up domain",
            description: "가속기 여러 개가 한 모델을 계산하면서 자주 동기화할 수 있도록 촘촘히 연결한 범위다.",
            example: "NVLink와 NVSwitch, UALink와 TPU ICI, NeuronSwitch처럼 시스템마다 구현과 연결할 수 있는 장치 수가 다르다.",
            boundary: "여러 장의 대역폭을 합한 수치와 가속기 한 장의 연결 대역폭은 열을 나눠 적는다.",
          },
          {
            term: "Scale-out network",
            description: "서버와 랙, 클러스터를 넘어 복제본이나 분산 작업을 잇는 네트워크다.",
            example: "인피니밴드나 RoCE 이더넷이 여러 노드에 걸친 데이터 병렬 작업과 파이프라인의 각 구간을 잇는다.",
            boundary: "같은 이더넷도 네트워크 카드 수와 지나가는 스위치 수, 상위 통로를 공유하는 비율과 혼잡 정도에 따라 통신 경로가 달라진다.",
          },
        ]}
      />

      <h3 id="collective-path" className="mt-10 mb-3 scroll-mt-24 break-keep text-xl font-semibold">
        같은 70B 요청도 나눠 계산하는 방식에 따라 통신이 달라진다
      </h3>

      <ParallelPatternViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          텐서 병렬 처리에서는 한 층을 여러 장이 함께 계산한다. 짧은 집단 통신이 자주 일어나 지연에 민감하다. 파이프라인 병렬 처리는 층 묶음 사이에서 활성값을 넘겨 통신 횟수가 줄지만 구간끼리 서로 기다릴 수 있다. 전문가 혼합 모델(MoE)의 전문가 병렬 처리에서는 토큰이 고른 전문가로 흩어졌다 돌아온다. 이런 전체 교환 통신(all-to-all)에서는 특정 장치에 일이 몰리는 정도와 오래 걸리는 요청을 특히 살펴야 한다.
        </p>
        <p className="leading-7">
          먼저 복제본 하나에 필요한 GPU 수와 병렬로 나눌 대상을 정한다. 통신이 어느 연결 범위 안에서 끝나는지 보고 장치를 배치한다. 범위를 넘어가야 한다면 실제 구성 그대로 p95 TPOT를 잰다. 통신량 계산과 배치 원리는 <Link to="/cs/ai/parallelism-strategy-and-placement">병렬화 전략과 배치</Link>에서 자세히 다룬다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="회사마다 연결 방식의 이름이 다른데 무엇을 같은 열에 놓을까?"
          preview="한 범위의 장치 수와 장치당 송신 대역폭, 실제 두 장치 사이의 경로와 집단 통신 결과, 장애 뒤 남은 범위를 기록한다."
        >
          <p className="leading-7">
            NVIDIA의 랙 단위 시스템은 NVLink와 NVSwitch를, 이 사례의 AMD 시스템은 UALink를 쓴다. Google TPU는 ICI, AWS Trainium UltraServer는 NeuronSwitch, Gaudi 3는 내장 이더넷 포트로 연결한다. 스위치 구조와 예약 단위, 장치 배치는 서로 다르다.
          </p>
          <p className="leading-7">
            비교표에는 한 범위 안의 가속기 수, 장치당 실제 송신 대역폭, 두 장치 사이에서 거치는 통로 수를 적는다. 전체 합산(all-reduce)과 전체 교환의 p95, 연결이나 장치 하나가 고장 났을 때 남는 범위도 적는다. 공식 최대치로 후보를 좁힌 뒤 집단 통신을 실제로 측정해 배치를 결정한다.
          </p>
        </ProgressiveDetail>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          여기까지 확인해도 설치하거나 예약할 수 없다면 후보에서 빠진다. 다음 절에서는 자체 랙에 설치할 장비와 랙 단위 통합 시스템, 클라우드에서 빌릴 서비스를 구분한다.
        </p>
      </div>
    </section>
  );
}
