import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FABRIC_TIERS_SHORT } from "./parallelism-strategy-and-placement/viz/fabric-tiers.shorts";
import ParallelismStrategyAndPlacementViz from "./parallelism-strategy-and-placement/viz/ParallelismStrategyAndPlacementViz";
import PcieRouteViz from "./parallelism-strategy-and-placement/viz/PcieRouteViz";
import PlacementMapViz from "./parallelism-strategy-and-placement/viz/PlacementMapViz";
import LinkCostViz from "./parallelism-strategy-and-placement/viz/LinkCostViz";
import PpMicrobatchViz from "./parallelism-strategy-and-placement/viz/PpMicrobatchViz";
import ScalingViz from "./parallelism-strategy-and-placement/viz/ScalingViz";
import RatioEfficiencyViz from "./parallelism-strategy-and-placement/viz/RatioEfficiencyViz";
import OverlapTimelineViz from "./parallelism-strategy-and-placement/viz/OverlapTimelineViz";
import DegreeSearchViz from "./parallelism-strategy-and-placement/viz/DegreeSearchViz";
import KvSplitViz from "./parallelism-strategy-and-placement/viz/KvSplitViz";
import {
  ParallelExecutionMapReturn,
  ParallelExecutionSeriesLocator,
} from "./shared/ParallelExecutionSeriesLocator";

/**
 * Parallelism 전략은 topology 안에서 통신 대 계산 비율을 가장 낮추는 배치다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 이 글은 "네 parallel 축의 degree 를 어느 link 위에 어떻게 배치하고 그 결과를 scaling efficiency 와
 * 통신 대 계산 비율로 판정하는가"만 소유한다. 각 축이 layer 마다 보내는 byte 는
 * tensor-and-pipeline-parallel-inference 가, NVLink·PCIe 경계는 gpu-interconnects 가 소유한다.
 */
export default function ParallelismStrategyAndPlacementArticle() {
  return (
    <div id="overview" className="space-y-16">
      <ParallelExecutionSeriesLocator current="placement" />
      <section id="strategy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          GPU 16장을 어느 축에 몇 장씩 배정할까?
        </h2>
        <ParallelismStrategyAndPlacementViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모델 하나를 여러 GPU에 나눠 올리려면 먼저 TP·PP·DP 각 축에서 작업을 몇 갈래로 나눌지 정한다.
            이 갈래 수가 병렬도(degree)다. 병렬도와 GPU 배정을 함께 정한 것이 병렬화 전략(parallelism strategy)이다.
            각 축에 속한 GPU 묶음을 한눈에 보여 주는 그림이 병렬화 격자(parallelism mesh)다.
            둘 이상의 축을 함께 쓰는 방식을 혼합 병렬화(hybrid parallelism)라고 한다.
          </p>
          <p>
            같은 GPU 16장도 TP 16으로 묶거나 TP 8 × PP 2 또는 TP 8 × DP 2로 나눌 수 있다.
            GPU마다 읽는 가중치(weight)의 양이 비슷해도 어느 링크로 몇 바이트를 보내는지는 다르다.
            이 차이가 토큰 하나를 만드는 시간과 초당 토큰 수를 바꾼다.
          </p>
          <p>
            확장 효율(scaling efficiency)은 GPU 수를 N배로 늘렸을 때 실제 성능이 이상적인 성능에 얼마나 가까운지 나타낸다.
            통신 대 계산 비율(communication-to-computation ratio)은 통신 시간을 계산 시간으로 나눈 값이다.
          </p>
          <p>
            70B FP16 모델을 노드 두 대에 나눠 올린다고 가정한다. 각 노드의 GPU 메모리는 8 × 80 GB다.
            두 비율로 세 후보를 비교한 뒤 병렬도를 정하는 절차를 의사코드(pseudocode)로 살펴본다.
          </p>
          <p>
            각 층에서 병렬화 축별로 주고받는 데이터의 양(byte)과 통신 시간(μs)은{" "}
            <Link to="/cs/ai/tensor-and-pipeline-parallel-inference#decode-impact">앞 글의 통신 계산</Link>에서 구한 값을 쓴다.
            같은 양의 데이터를 보내도 어떤 노드와 링크를 거치느냐에 따라 걸리는 시간이 달라진다.
          </p>
        </div>
        <ContentBoundary article="parallelism-strategy-and-placement" />
      </section>

      <section id="fabric-tiers" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          예시에서 노드 안과 밖의 대역폭은 18배 차이가 난다
        </h2>
        <ShortExplainer spec={FABRIC_TIERS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            격자에 실제 GPU를 배정할 때는 먼저 노드 경계를 살핀다. 이 예에서 한 노드의 GPU 8장은 NVSwitch로 서로 연결된다.
            NVIDIA가 제시한 Hopper 세대의 GPU당 NVLink 대역폭은 900 GB/s다.
            NVSwitch는 여러 NVLink를 한데 모으는 스위치 칩이다. 노드 안에서는 어떤 GPU 쌍이든 같은 속도로 통신한다.
          </p>
          <p>
            다른 노드의 GPU와 통신할 때는 각 GPU에 연결된 네트워크 어댑터를 거친다.
            InfiniBand는 RDMA로 CPU를 거치지 않고 원격 GPU 메모리에 데이터를 쓰는 통신망(fabric)이다.
            400 Gb/s 어댑터의 대역폭은 방향당 50 GB/s다. 대역폭만으로 계산하면 같은 양의 데이터를 옮기는 데 NVSwitch를 쓸 때의 18배가 걸린다.
            고정 지연 시간(latency)도 수 μs에서 십수 μs로 늘어난다.
          </p>
          <p>
            이 차이 때문에 층마다 통신하는 TP는 NVSwitch 도메인 안에 둔다.
            PP는 단계(stage)가 바뀔 때만 통신하므로 노드마다 다른 단계를 맡길 수 있다.
            이 예에서 DP는 복제본끼리 통신할 필요가 없어 복제본을 서로 다른 노드에 둔다.
            vLLM 공식 문서도 TP 크기를 노드당 GPU 수로, PP 크기를 노드 수로 정하라고 권한다.
          </p>
          <p>
            NVLink와 PCIe로 어떤 장치들을 연결하는지, GPU와 어댑터 사이에 어떤 경로가 있는지는{" "}
            <Link to="/cs/gpu/gpu-interconnects#nvlink-device-fabric-boundary">GPU 연결 구조</Link>에서 다룬다.
            InfiniBand와 RoCE를 고르는 기준은{" "}
            <Link to="/cs/gpu/gpu-collective-network#infiniband">GPU 집합 통신망</Link>에서 설명한다.
            여기서는 각 구간의 대역폭과 지연 시간만 있으면 된다.
          </p>
        </div>
        <PcieRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            NVLink가 없는 노드도 흔하다. RTX PRO 6000 같은 PCIe 카드를 8장 꽂은 서버에서는 GPU끼리 통신할 때 PCIe 스위치나 CPU 루트 컴플렉스를 거친다.
            같은 스위치에 연결된 GPU끼리 통신할 때와 CPU 소켓을 건널 때는 경로가 다르다.
            경로에 따라 고정 지연 시간 α와 대역폭 B도 달라진다.
          </p>
          <p>
            노드 사이를 InfiniBand 대신 RoCE로 잇기도 한다. RoCE는 이더넷에서 RDMA를 쓰는 방식이다.
            400 Gb/s라면 방향당 대역폭은 InfiniBand와 비슷하다.
            다만 노드마다 무손실 전송을 설정했는지 확인해야 한다.
            네트워크 카드(NIC)가 GPU 메모리를 직접 읽는 GPUDirect RDMA도 각 노드에서 실제로 작동하는지 살핀다.
          </p>
          <p>
            노드 안에서 TP를 쓸 때도 PCIe로 연결하면 NVSwitch를 쓸 때보다 통신 비용이 크다.
            그래서 모델 복제본(replica) 하나를 노드 하나에 맞추고, 노드를 늘릴 때마다 복제본을 추가하는 방식부터 검토한다.
            이렇게 층마다 오가는 통신을 노드 안에서 끝내면 비싼 노드 간 통신망은 필요할 때 도입해도 된다.
          </p>
        </div>
        <TermBreakdown
          title="배치 계산에 쓰는 연결 방식별 대역폭과 지연 시간"
          description="이 예에서는 사양표의 수치와 현장에서 얻은 값을 함께 쓴다. 실제 α와 B는 nccl-tests로 측정해야 한다."
          items={[
            { term: "NVSwitch 도메인(노드 내부)", description: "GPU 8장이 NVLink로 NVSwitch에 연결돼 있어 어느 쌍이든 통신 속도가 같다.", example: "B = 900 GB/s (Hopper 사양), α ≈ 5 μs", boundary: "이 구성에서 한 도메인에 묶을 수 있는 GPU는 8장까지다. NVL72처럼 랙 전체가 한 도메인인 장비는 구성이 다르다." },
            { term: "InfiniBand(노드 사이)", description: "각 GPU에 연결한 400 Gb/s 어댑터로 RDMA를 쓴다.", example: "B = 50 GB/s (방향당), α ≈ 15 μs", boundary: "GPU당 대역폭은 어댑터 수와 레일 구성에 따라 달라진다. 스위치를 거치면 α가 더 커진다." },
            { term: "PCIe Gen5 x16(NVLink가 없는 노드 내부)", description: "GPU끼리 통신할 때 PCIe 스위치나 CPU 루트 컴플렉스를 거친다. 같은 스위치를 거치는 경로(PIX)와 소켓을 건너는 경로(SYS)는 통신 비용이 다르다.", example: "B ≈ 63 GB/s (방향당 원시 대역폭 계산값). 앞 글의 P2P on/off 계산으로 지연 시간을 추정했다. P2P 설정만 바꿔도 집합 통신(collective) 한 번의 α가 수십 μs까지 달라질 수 있다.", boundary: "P2P를 끄면 데이터가 호스트 메모리를 거친다. 경로는 nvidia-smi topo로, 실제 전송 방식은 NCCL 로그로 확인한다." },
            { term: "RoCE 400G(노드 사이)", description: "이더넷에서 RDMA를 쓴다. 무손실 전송을 위해 PFC·ECN 등을 설정했다고 가정한다.", example: "B = 50 GB/s (방향당 계산값), α는 InfiniBand 이상", boundary: "GPUDirect RDMA가 작동하지 않으면 데이터가 호스트 메모리를 거친다. NVIDIA가 RTX PRO 6000의 지원 여부를 명시하지 않았으므로 노드마다 ib_write_bw --use_cuda로 확인한다." },
          ]}
        />
        <div id="paper-nvlink" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · NVLink and NVLink Switch (product page)"
            citeKey={1}
            href="https://www.nvidia.com/en-us/data-center/nvlink/"
            type="code"
          >
            NVIDIA가 제시한 GPU당 대역폭은 4세대 NVLink가 900 GB/s, 5세대가 1,800 GB/s다.
            NVIDIA의 설명에 따르면 NVLink Switch 칩은 여러 NVLink를 한데 모은다.
            이렇게 연결하면 랙 안의 모든 GPU가 서로 통신할 때(all-to-all) NVLink의 최대 속도를 낼 수 있다.
            여기서는 900 GB/s를 예시 계산의 B로만 쓴다. 실제 집합 통신 대역폭이 이 값에 얼마나 가까운지는 nccl-tests의 busbw로 확인한다.
          </CitationBlock>
        </div>
      </section>

      <section id="placement" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통신이 잦은 축에는 빠른 연결을 배정한다
        </h2>
        <PlacementMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            격자의 각 좌표에 실제 GPU를 하나씩 배정하는 일을 샤드 배치(shard placement)라고 한다.
            TP 8 × PP 2로 정해도 한 TP 그룹의 GPU 여덟 장을 한 노드에 모을 수도, 두 노드에 네 장씩 나눠 놓을 수도 있다.
            두 노드에 나눠 놓으면 매 층의 all-reduce가 InfiniBand를 거친다.
          </p>
          <p>
            실제 연결 구조를 보고 GPU를 배정하는 방식이 토폴로지 기반 배치(topology-aware placement)다.
            통신이 잦은 축일수록 빠른 링크에 배정한다. 층마다 두 번 통신하는 TP에는 NVSwitch를 쓴다.
            단계가 바뀔 때 한 번 통신하는 PP에는 InfiniBand를 쓴다. 이 예에서 DP의 복제본 간 통신은 0번이므로 복제본을 어느 노드에 두어도 된다.
          </p>
        </div>
        <LinkCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            70B FP16 모델을 노드 두 대(각 8 × 80 GB)의 GPU 16장에 배치하는 세 후보를 비교한다.
            디코딩 배치 크기(decode batch)는 64, 은닉 차원(hidden)은 8192로 둔다.
            all-reduce 한 번에 주고받는 데이터는 1 MB로 잡는다.
          </p>
          <p>
            후보 A는 TP 16이다. all-reduce의 통신 고리(ring)가 노드 경계를 두 번 지난다.
            한 번에 약 52.5 μs가 걸리므로 토큰당 160번이면 통신에 8.4 ms가 든다.
            가중치를 읽는 2.6 ms를 더하면 토큰 하나를 만드는 시간(TPOT)은 11 ms다. 통신 시간이 계산 시간의 약 3배다.
          </p>
        </div>
        <PpMicrobatchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            후보 B는 TP 8 × PP 2다. all-reduce가 NVSwitch 안에서 끝나므로 한 번에 7 μs, 토큰당 1.1 ms가 걸린다.
            두 단계 사이에서 활성값(activation) 1 MB를 한 번 전송할 때만 노드 경계를 지나며, 이때 35 μs가 든다.
          </p>
          <p>
            GPU당 가중치는 A와 같은 8.75 GB다. 한 단계에서 가중치를 읽는 데 2.6 ms가 걸린다.
            한 토큰이 두 단계를 차례로 지나므로 가중치를 읽는 시간은 총 5.2 ms이고 TPOT은 약 6.3 ms다.
            마이크로배치(microbatch) 둘을 겹쳐 처리하면 처음에 비어 있던 단계까지 일이 들어온다.
            이때부터는 처리량(throughput)이 겹치지 않을 때의 두 배가 된다.
          </p>
          <p>
            후보 C는 TP 8 × DP 2다. 복제본 하나가 노드 하나에 들어가므로 노드 사이의 통신 시간은 0이다.
            TPOT은 5.2 + 1.1 = 6.3 ms다. 복제본 하나가 토큰을 만드는 속도는 A의 약 1.7배다.
            복제본 둘이 요청을 나눠 맡으면 전체 처리량은 복제본 하나일 때의 두 배가 된다.
          </p>
          <p>
            70B 모델은 노드 하나에 가중치 140 GB를 올려도 KV 캐시를 둘 공간(KV pool)이 남는다. 그래서 C를 고른다.
            405B급처럼 복제본 하나가 한 노드에 들어가지 않는 경우에는 B를 고른다.
          </p>
          <p>
            C의 성능은 프로세스 번호(rank)를 실제 GPU에 어떻게 배정하느냐에 달려 있다.
            한 TP 그룹이 두 노드에 걸치면 통신 한 번에 걸리는 시간이 A와 비슷해진다(50 μs 대 52.5 μs).
            런타임(runtime)이 노드 순서대로 번호를 매긴다고 가정하면 이 차이를 놓치기 쉽다.
            시작 로그에서 각 rank가 어느 GPU와 호스트에 대응하는지 확인한다.
          </p>
        </div>
        <TermBreakdown
          title="70B FP16 모델을 GPU 16장에 배치하는 세 후보의 토큰당 통신 시간"
          description="디코딩 배치 크기 64, 은닉 차원 8192, 층 수 80을 가정한다. NVSwitch는 900 GB/s와 α 5 μs, InfiniBand는 50 GB/s와 α 15 μs로 계산한다."
          items={[
            { term: "A · TP 16", description: "all-reduce의 통신 고리가 노드 경계를 지나므로 층마다 두 번씩 InfiniBand를 쓴다.", example: "통신 8.4 ms + 가중치 읽기 2.6 ms = TPOT 11 ms, 통신 대 계산 비율 3.2", boundary: "GPU 한 장이 맡는 가중치는 후보 B와 같은 양으로, 세 후보 중 가장 적다. 다만 읽는 시간을 아껴도 통신이 길어져 그 이득이 사라진다." },
            { term: "B · TP 8 × PP 2", description: "all-reduce는 노드 안에서 끝난다. 두 단계 사이에서 활성값 1 MB를 한 번 보낼 때만 노드 경계를 지난다.", example: "노드 안 통신 1.1 ms + 노드 간 전송 0.035 ms + 가중치 읽기 2.6 ms × 2 = TPOT 약 6.3 ms. 마이크로배치 둘을 겹치면 정상 상태의 처리량이 2배가 된다.", boundary: "PP로 요청 하나의 처리 시간을 줄일 수는 없다. 마이크로배치가 부족하면 일부 단계가 빈다." },
            { term: "C · TP 8 × DP 2", description: "복제본마다 노드를 하나씩 쓰므로 노드 사이에 통신할 일이 없다.", example: "통신 1.1 ms + 가중치 읽기 5.2 ms = TPOT 6.3 ms, 복제본 하나일 때보다 처리량 2배", boundary: "복제본 하나가 노드 하나에 들어가야 이 구성을 쓸 수 있다." },
          ]}
        />
      </section>

      <section id="scaling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          일의 양을 고정할 때와 GPU마다 일을 늘릴 때의 확장 효율
        </h2>
        <ScalingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            GPU 수를 N배로 늘렸을 때 성능도 N배가 되면 이상적이다.
            성능이 실제로 몇 배가 됐는지 구해 이상적인 배수로 나누면 확장 효율이 나온다.
          </p>
          <p>
            전체 작업량을 고정하고 시간이 얼마나 줄었는지 재는 방식이 강한 확장(strong scaling)이다.
            GPU 수에 비례해 전체 작업량을 늘리고 같은 시간에 끝나는지 재는 방식은 약한 확장(weak scaling)이다.
            이때 GPU 한 장이 맡는 작업량은 그대로다. 같은 구성이라도 어느 쪽을 재느냐에 따라 효율이 달라진다.
          </p>
          <p>
            추론에서 강한 확장을 살펴볼 때는 TP를 늘려 본다. 요청 묶음(batch)의 크기를 고정한 채 GPU 수를 늘리고 토큰당 시간이 얼마나 줄어드는지 잰다.
            앞 절의 후보 C에서 TP 8의 효율을 구하려면 비교 기준이 필요하다.
            GPU 한 장에 모델이 들어가고 토큰당 42 ms가 걸린다고 가정한다.
            이 시간이 6.3 ms로 줄었다. 강한 확장 효율(strong scaling efficiency)은 42 / (8 × 6.3) = 83%다.
          </p>
          <p>
            DP로 복제본을 늘릴 때는 약한 확장을 살핀다. GPU 묶음 수와 요청 수를 함께 두 배로 늘려도 토큰당 시간이 그대로면 초당 토큰 수가 두 배가 된다.
            라우터가 요청을 고르게 나누고 복제본이 독립적으로 작동하면 효율은 100%에 가깝다.
            복제본 하나가 노드에 들어가는 이 예에서는 DP로 처리량을 늘리는 비용이 가장 낮다.
          </p>
          <p>
            강한 확장 효율이 100%에 못 미치는 이유는 암달(Amdahl)의 법칙으로 설명할 수 있다.
            GPU를 늘려도 나눠서 처리할 수 없는 일이 남는다. 이 예에서는 층마다 all-reduce가 끝나기를 기다리는 시간이 여기에 해당한다.
            식은{" "}
            <Link to="/cs/ai/inference-optimization-layers#amdahl">추론 최적화 글의 암달 법칙 절</Link>에서 확인할 수 있다.
            전체 시간의 20분의 1을 줄일 수 없다면 속도 향상의 상한은 20배다.
            먼저 확장 효율을 계산하고, 다음 절에서 통신 비율과 효율의 관계를 살펴본다.
          </p>
          <p>
            Megatron-LM 저자들은 GPU 512장(V100)으로 8.3B 모델을 학습시켰다.
            GPU 한 장을 기준으로 측정한 약한 확장 효율은 74%였다. 모델만 나눠 학습한 구성(8-way model parallel)의 효율은 77%였다.
            학습에서 얻은 수치를 추론에 그대로 적용할 수는 없다.
            다만 TP 8을 한 노드 안에 배치해도 통신과 중복 계산으로 효율을 4분의 1 가까이 잃은 사례다.
          </p>
        </div>
        <ExplainedFormula
          question="GPU를 N배로 늘려 얻은 이득은 이상값의 몇 퍼센트일까?"
          idea="강한 확장에서는 GPU 수를 N배로 늘려 같은 작업에 걸리는 시간을 N분의 1로 줄이면 효율이 100%다. 약한 확장에서는 작업량을 N배로 늘려도 걸리는 시간이 같으면 100%다. 두 식 모두 이상적인 시간을 실제 시간으로 나눈다. 이 예에서 효율의 상한은 1이다."
          formula={String.raw`E_{\text{strong}}(N) = \frac{T(1)}{N\,T(N)},\qquad E_{\text{weak}}(N) = \frac{T(1,\,W)}{T(N,\,N W)}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{E_{\text{strong}}(N)}_{\text{같은 일을 빨리}} = \frac{\underbrace{T(1)}_{\text{GPU 1 장의 시간}}}{\underbrace{N\,T(N)}_{\text{N 장 시간 × N}}},\\[20pt]\underbrace{E_{\text{weak}}(N)}_{\text{N 배 일을 같은 시간에}} = \frac{\underbrace{T(1,\,W)}_{\text{1 장이 일 W 를 하는 시간}}}{\underbrace{T(N,\,N W)}_{\text{N 장이 일 NW 를 하는 시간}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{E_{\text{strong}}(N)}_{\substack{\text{같은 일을}\\[2pt]\text{빨리}}} = \frac{\underbrace{T(1)}_{\text{GPU 1 장의 시간}}}{\underbrace{N\,T(N)}_{\text{N 장 시간 × N}}},\\[18pt]\underbrace{E_{\text{weak}}(N)}_{\substack{\text{N 배 일을}\\[2pt]\text{같은 시간에}}} = \frac{\underbrace{T(1,\,W)}_{\substack{\text{1 장이 일 W 를}\\[2pt]\text{하는 시간}}}}{\underbrace{T(N,\,N W)}_{\substack{\text{N 장이 일 NW 를}\\[2pt]\text{하는 시간}}}}\end{gathered}`}
          operations={[
            { expression: String.raw`N\,T(N)`, annotation: ["GPU N장으로 잰 시간에 N을 곱해", "GPU-시간으로 환산한 실제 비용"] },
            { expression: String.raw`\frac{T(1)}{N\,T(N)}`, annotation: ["GPU 1장의 사용 시간을 실제 비용으로 나눠", "strong scaling efficiency"] },
            { expression: String.raw`T(N,\,N W)`, annotation: ["작업량을 N배로 늘려 GPU N장으로 잰 시간", "weak scaling의 실제값"] },
            { expression: String.raw`\frac{T(1,\,W)}{T(N,\,N W)}`, annotation: ["GPU 1장의 처리 시간을 그 값으로 나눠", "weak scaling efficiency"] },
          ]}
          terms={[
            { symbol: "N", name: "GPU 수의 배수", description: "기준 구성보다 GPU를 몇 배 쓰는지 나타낸다." },
            { symbol: "T(N)", name: "GPU N장의 처리 시간", description: "같은 요청 묶음을 GPU N장으로 처리할 때 토큰 하나를 만드는 시간이다. TP를 늘릴 때 잰다." },
            { symbol: "T(N, NW)", name: "작업량을 N배로 늘렸을 때의 시간", description: "요청 수를 N배로 늘리고 GPU N장으로 처리할 때의 토큰당 시간이다. DP를 늘릴 때 잰다." },
            { symbol: "W", name: "작업량", description: "동시 요청 수나 초당 요청 수처럼 GPU 수에 비례해 늘리는 부하다." },
          ]}
          assumptions={["T(1)은 GPU 한 장에 모델이 들어간다고 가정해 계산한 시간이다. 들어가지 않으면 더 작은 모델이나 메모리가 더 큰 GPU로 기준값을 구한다.", "약한 확장에서는 복제본마다 부하가 고르게 나뉜다고 가정한다."]}
          interpretation="TP 8에서는 토큰 하나에 6.3 ms가 든다. GPU 한 장에서 42 ms가 걸린다고 가정하면 강한 확장 효율은 83%다. 나머지 17%는 all-reduce 지연으로 잃은 몫이다. DP 2에서는 요청이 두 배여도 TPOT이 그대로여서 약한 확장 효율이 100%에 가깝다. TP를 16으로 늘려 노드 경계를 넘으면 토큰당 시간이 11 ms로 늘고 강한 확장 효율은 24%로 떨어진다. GPU를 두 배로 쓰고도 토큰 하나에 걸리는 시간이 늘었다."
        />
        <div id="paper-megatron-scaling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Shoeybi et al. · Megatron-LM (arXiv 1909.08053) · Section 5.1 Scaling Analysis"
            citeKey={2}
            href="https://arxiv.org/abs/1909.08053"
          >
            저자들은 DGX-2H 32대에 V100 512장을 배치했다. 노드 안에서는 NVSwitch 300 GB/s로, 노드 사이는 InfiniBand 100 GB/s로 연결했다.
            모델만 나눈 구성(8-way model parallel)에서 보고한 효율은 77%다.
            GPU 512장에 모델 병렬화와 데이터 병렬화를 함께 적용해 약한 확장 효율도 쟀다.
            성능을 최적화한 GPU 한 장을 기준으로 이 값은 74%였다.
            이 수치는 저자들이 보고한 학습 처리량을 바탕으로 한다.
            같은 노드 안에서도 TP의 효율이 얼마나 낮아질 수 있는지 가늠하는 데만 쓰고 추론 효율에 그대로 적용하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="overlap-bottleneck" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          통신 시간과 계산 시간의 비율이 1을 넘으면 GPU를 늘려도 효과가 있을까?
        </h2>
        <RatioEfficiencyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 단계(step)에서 통신에 걸린 시간을 계산에 걸린 시간으로 나누면 통신 대 계산 비율이 나온다.
            이 값이 0.2라면 통신 시간이 계산 시간의 5분의 1이고, 1을 넘으면 통신에 더 오래 걸린다.
            통신과 계산을 겹치지 않으면 통신 시간만큼 기다려야 한다.
            후보 C는 1.1 / 5.2 = 0.21, 후보 A는 8.4 / 2.6 = 3.2다.
          </p>
          <p>
            이 예에서 후보 C는 가중치를 읽는 데, 후보 A는 통신에 시간이 더 든다.
            모델 한 벌에 쓰는 GPU는 후보 A가 16장으로 후보 C의 두 배다.
            그래도 노드 사이를 오가는 통신 때문에 토큰 하나에 6.3 ms 대신 11 ms가 걸린다.
          </p>
          <p>
            통신과 계산을 겹치면 통신이 끝나기를 기다리는 시간을 줄일 수 있다.
            예를 들어 서로 독립인 all-reduce와 GEMM을 별도의 CUDA 스트림에서 동시에 실행한다.
            통신 시간 중 계산과 겹친 비율이 o라면 기다림으로 남는 몫은 1−o다.
            앞 글의 Ring Attention도 KV를 전송하면서 어텐션을 계산한다.
          </p>
        </div>
        <OverlapTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 작업을 겹치려면 한쪽이 다른 쪽의 결과를 기다리지 않아야 한다.
            TP에서 다음 층은 all-reduce 결과를 곧바로 입력으로 쓰므로 이 두 작업은 겹칠 수 없다.
            대신 GEMM을 작은 조각(chunk)으로 나누면 앞 조각의 all-reduce와 뒤 조각의 GEMM을 겹칠 수 있다.
            서로 다른 스트림에서 작업을 겹칠 수 있는 조건은{" "}
            <Link to="/cs/gpu/cuda-sync-streams#streams">CUDA 스트림의 실행 순서</Link>에서 설명한다.
          </p>
          <p>
            디코딩(decode)에서는 고정 지연 시간 α가 통신과 계산을 겹치는 데 걸림돌이 된다.
            1 MB를 보내는 all-reduce에 걸리는 7 μs 가운데 5 μs가 고정 지연 시간이다.
            데이터를 잘게 나누면 조각마다 α가 다시 든다.
            그래서 디코딩에서는 먼저 TP 그룹을 NVSwitch 안에 배치해 통신 비율을 낮춘다.
            프리필(prefill)처럼 통신 시간 중 실제로 데이터를 보내는 시간이 길 때는 두 작업을 겹치는 효과가 크다.
          </p>
        </div>
        <ExplainedFormula
          question="통신 대 계산 비율과 두 작업이 겹치는 비율로 효율을 어떻게 구할까?"
          idea="한 단계에 걸리는 시간을 구하려면 계산 시간에 계산과 겹치지 않은 통신 시간을 더한다. 통신 대 계산 비율은 R이고 통신 시간 중 o만큼이 계산과 겹친다고 가정한다. 남은 통신 시간은 계산 시간의 R(1−o)배다. 계산 시간을 1로 두고 여기에 남은 몫을 더한 뒤 역수를 구하면 효율이 나온다."
          formula={String.raw`R = \frac{T_{\text{comm}}}{T_{\text{comp}}},\qquad E = \frac{1}{1 + R\,(1-o)}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{R}_{\text{통신 대 계산 비율}} = \frac{\underbrace{T_{\text{comm}}}_{\text{step 당 통신 시간}}}{\underbrace{T_{\text{comp}}}_{\text{step 당 계산 시간}}},\\[20pt]\underbrace{E}_{\text{계산 대비 효율}} = \frac{1}{1 + \underbrace{R\,(1-o)}_{\text{숨기지 못한 통신의 비율}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{R}_{\substack{\text{통신 대}\\[2pt]\text{계산 비율}}} = \frac{\underbrace{T_{\text{comm}}}_{\substack{\text{step 당}\\[2pt]\text{통신 시간}}}}{\underbrace{T_{\text{comp}}}_{\substack{\text{step 당}\\[2pt]\text{계산 시간}}}},\\[16pt]\underbrace{E}_{\substack{\text{계산 대비}\\[2pt]\text{효율}}} = \frac{1}{1 + \underbrace{R\,(1-o)}_{\substack{\text{숨기지 못한}\\[2pt]\text{통신의 비율}}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{T_{\text{comm}}}{T_{\text{comp}}}`, annotation: ["통신 시간을 계산 시간으로 나눠", "통신 대 계산 비율 R"] },
            { expression: String.raw`R\,(1-o)`, annotation: ["비율에 겹치지 못한 몫을 곱해", "한 단계에 더해지는 통신 시간의 비율"] },
            { expression: String.raw`\frac{1}{1 + R\,(1-o)}`, annotation: ["1에 그 몫을 더한 값의 역수를 취해", "계산만 있을 때 대비 실제 효율"] },
          ]}
          terms={[
            { symbol: String.raw`T_{\text{comm}}`, name: "통신 시간", description: "한 단계에서 집합 통신과 파이프라인 단계 사이의 전송에 드는 시간을 합한 값이다. 앞 글의 α + n/B로 계산한다." },
            { symbol: String.raw`T_{\text{comp}}`, name: "계산 시간", description: "한 단계에서 가중치를 읽고 GEMM을 실행하는 시간이다. 디코딩에서는 가중치를 읽는 시간이 대부분이다. 가중치의 바이트 수를 HBM 대역폭으로 나눠 구한다." },
            { symbol: "o", name: "겹치는 비율(overlap)", description: "전체 통신 시간 중 계산과 겹쳐 따로 기다릴 필요가 없는 시간의 비율이다. 0과 1 사이의 값이다." },
            { symbol: "E", name: "계산 대비 효율", description: "통신이 전혀 없을 때를 1로 두고 계산한 한 단계의 효율이다." },
          ]}
          assumptions={["통신과 계산이 같은 GPU 자원을 두고 다투지 않는다고 가정한다. 복사 엔진(copy engine)과 SM이 동시에 작동할 수 있는 조건은 CUDA 스트림 글에서 설명한다.", "고정 지연 시간 α가 대부분을 차지하는 작은 메시지는 조각으로 나눠도 o가 커지지 않는다."]}
          interpretation="후보 C에서 R = 0.21, o = 0이면 E = 83%다. 앞에서 구한 강한 확장 효율 83%와 같다. 후보 A는 R = 3.2일 때 E = 24%이고 o를 0.5로 높여도 효율이 38%에 그친다. 통신 시간의 절반을 계산과 겹쳐도 계산 시간의 1.6배만큼 통신을 더 기다려야 한다. 그래서 두 작업을 얼마나 겹칠지 정하기에 앞서 두 후보의 GPU 배치를 비교한다."
        />
        <ProgressiveDetail
          title="통신 비율이 낮은데도 GPU 수에 비례해 처리량이 늘지 않으면 어디를 살펴볼까?"
          preview="통신 비율이 낮을 때는 링크 외에 처리량을 제한하는 원인을 찾는다. 먼저 라우터가 요청을 고르게 나누는지, 복제본마다 접두사 캐시를 얼마나 자주 재사용하는지 본다. 이어서 PP에서 단계가 비는 시간과 KV 캐시의 여유 공간을 확인한다."
        >
          <p>
            DP에서 라우터가 요청을 한 복제본에 몰아주면 그 복제본의 대기열만 길어진다.
            같은 프롬프트가 다른 복제본으로 가면 앞서 저장한 접두사 캐시(prefix cache)를 쓰지 못해 프리필을 되풀이한다.
            둘 다 요청을 어느 복제본으로 보내느냐에 따라 생기는 문제라 통신 비율에는 드러나지 않는다.
          </p>
          <p>
            PP에서는 동시 요청이 적어 마이크로배치를 채우지 못하면 일부 단계가 빈다. 이렇게 비는 시간(bubble)이 길수록 처리량이 줄어든다.
            단계 수 p와 마이크로배치 수 m으로 빈 시간의 비율 (p−1)/(m+p−1)을 다시 계산한다.
            m이 작으면 PP보다 DP를 쓰는 편이 낫다. KV 캐시 공간이 작아 새 요청을 받지 못하는 경우는 서빙 용량 글에서 다룬다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          TP·PP·DP에 쓸 장치 수를 고르는 순서
        </h2>
        <DegreeSearchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            먼저 복제본 하나에 필요한 메모리로 최소 GPU 수를 구한다.
            한 노드의 GPU로 충분하면 TP를 쓴다. 더 필요하면 노드 안에서는 GPU를 모두 TP로 묶고 노드 수만큼 PP 단계를 둔다.
            나머지 GPU는 모두 DP에 배정한다.
          </p>
          <p>
            vLLM 공식 문서도 GPU 한 장으로는 부족하지만 노드 하나에 모델이 들어가는 경우에 TP를 권한다.
            한 노드에도 들어가지 않으면 TP 크기는 노드당 GPU 수로, PP 크기는 노드 수로 정하라고 한다.
            NVLink가 없는 노드에는 TP 대신 PP를 권한다.
          </p>
          <p>
            다만 NVLink가 없는 노드에서도 TP를 쓴 사례가 있다. RTX PRO 6000 8장을 꽂은 PCIe 노드에서 Kimi K2.5를 서비스한 기록이다.
            이 서버에서는 TP 8과 DCP 8을 함께 썼다. DCP(decode context parallel)는 디코딩할 때 문맥을 나눠 처리하는 방식이다.
            단일 스트림에서 P2P를 켜면 65 tok/s, 끄면 44 tok/s가 나왔다. 모델은 노드 하나에 들어갔다.
          </p>
          <p>
            &quot;PP가 TP만큼 빠르다&quot;는 주장의 근거로 자주 인용하는 MLX 실험의 배치 크기는 1이었다.
            PP는 요청 하나의 처리 시간을 줄여 주지 않는다.
            PCIe 노드에서는 여러 요청을 동시에 보낼 때 TP 8과 TP 4 × PP 2 중 어느 쪽이 더 나은지 같은 부하에서 측정해 비교한다.
          </p>
        </div>
        <KvSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            모델 구조에 따라 KV를 나누는 방식도 달라진다. MLA에서는 TP 그룹의 프로세스마다 압축한 KV를 복제한다.
            그래서 KV 예산 K를 TP로 나눌 수 없다. MLA 모델에서는 DCP를 함께 써서 KV를 시퀀스 축으로 나눈다.
            GQA 모델에서는 TP만으로도 KV를 나눌 수 있다. 다만 KV 헤드 수보다 많은 갈래로 나눌 수는 없다.
          </p>
          <p>
            아래 의사코드는 vLLM의 권고에 메모리와 통신 비율을 확인하는 절차를 더했다. PCIe 노드에서는 앞서 본 두 후보를 비교한다.
          </p>
        </div>
        <AlgorithmBlock
          title="TP·PP·DP의 병렬도 선택(메모리 → 노드 경계 → 처리량)"
          input={["모델 가중치의 바이트 수 W_model, 요청당 KV 바이트 수와 목표 동시 요청 수로 구한 KV 예산 K, 어텐션 구조(GQA의 KV 헤드 수 또는 MLA)", "GPU 메모리 C, 메모리 사용 비율 u, 노드당 GPU 수 g, 노드 수 n", "노드 안의 링크(B_in, α_in), 노드 사이의 링크(B_out, α_out), 층 수 L, 은닉 차원 h, 디코딩 배치 크기 T", "목표 TPOT과 목표 초당 토큰 수"]}
          steps={[
            { code: "g_min ← 가장 작은 g′ 로 W_model / g′ + K_rank(g′) ≤ u·C  — replica 하나에 필요한 최소 GPU 수", note: "K_rank는 각 rank에 필요한 KV 메모리다. GQA에서는 K / min(g′, KV head 수)로 계산한다. MLA에서는 TP로 나눌 수 없으므로 K / DCP로 계산한다. 70B FP16에서 가중치 140 GB + KV 200 GB를 고르게 나누고 GPU 한 장당 72 GB를 쓴다고 가정한다. 최소 GPU 수를 구해 다음 단계에서 올림한다(5 → 8장)." },
            { code: "if g_min ≤ g and node 안이 NVLink: TP ← g_min 을 2 의 거듭제곱으로 올림; PP ← 1", note: "한 노드에 복제본이 들어가면 모든 층의 all-reduce를 NVSwitch 안에서 끝낸다. 헤드 수가 TP로 나누어떨어져야 한다." },
            { code: "elif g_min ≤ g (PCIe node): TP ← g; MLA 면 DCP ← TP; P2P 경로 확인; 후보 TP 4 × PP 2 를 같은 부하로 실측 비교", note: "PCIe 카드 8장을 꽂은 노드에서 TP 8 + DCP 8로 실행한 기록이 있다. 'PCIe면 PP'라는 권고가 이 환경에도 맞는지는 TPOT과 동시 요청 수를 측정해 판단한다." },
            { code: "else: TP ← g; PP ← ceil(g_min / g)", note: "복제본 하나가 한 노드에 들어가지 않을 때만 PP로 여러 노드에 나눠 배치한다. 단계 사이에서 토큰당 hidden × 2 byte를 보내므로 이 예에서는 100GbE로도 대역폭이 충분하다. 요청 하나의 처리 속도는 그대로다." },
            { code: "T_comm ← L·2·(α_in + 2(TP−1)/TP · T·h·2 / B_in) + (PP−1)·(α_out + T·h·2 / B_out)", note: "토큰당 통신 시간은 앞 글의 α + n/B로 계산한다. TP 그룹이 여러 노드에 걸치면 α_in·B_in 대신 α_out·B_out을 쓰므로 통신 시간이 크게 늘어난다." },
            { code: "T_comp ← (W_model / TP) / HBM 대역폭 (decode 기준, PP stage를 모두 더한 token당 시간); R ← T_comm / T_comp", note: "R이 1을 넘으면 TP를 줄이고 그만큼 PP나 DP를 늘린다. TPOT ≈ T_comp + T_comm이 목표를 넘으면 TP를 늘려 T_comp를 줄인다." },
            { code: "DP ← floor(g·n / (TP·PP))", note: "남은 GPU로 복제본을 만들면 복제본 수에 비례해 처리량이 늘어난다. 초당 토큰 수가 목표에 못 미치면 TP를 늘리기보다 노드를 추가해 DP를 늘리는 편이 비용이 적게 든다. PCIe 노드에서는 노드마다 복제본 하나를 두는 구성을 기본으로 삼는다." },
            { code: "placement: TP 그룹의 rank 를 같은 host 의 연속 GPU 에, PP stage 를 host 순서로 배정; 기동 log 에서 rank↔host 대응 확인", note: "격자를 제대로 정해도 한 TP 그룹의 rank가 여러 노드에 흩어지면 통신 시간이 후보 A와 비슷해진다." },
          ]}
          output="TP·PP·DP의 병렬도와 rank↔GPU 배치, 이때 예상하는 TPOT과 통신 대 계산 비율 R"
          repeatUntil="TPOT이 목표 이내이고 R < 1이며 초당 토큰 수가 목표 이상일 때까지 TP·PP·DP를 조정한다."
        />
        <div id="paper-vllm-parallelism" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM project · Parallelism and Scaling (docs)"
            citeKey={3}
            href="https://docs.vllm.ai/en/latest/serving/parallelism_scaling.html"
            type="code"
          >
            vLLM 문서는 모델을 GPU 한 장에 다 올릴 수 없어도 한 노드에 들어가면 텐서 병렬화(tensor parallelism)를 권한다.
            노드 하나에도 들어가지 않으면 tensor_parallel_size를 노드당 GPU 수로 정한다.
            이때 pipeline_parallel_size는 노드 수로 정한다.
            L40S처럼 NVLink가 없는 장비에는 통신 부담이 작은 파이프라인 병렬화(pipeline parallelism)를 권한다.
            TP 그룹을 여러 노드에 걸쳐 배치할 때는 InfiniBand 같은 빠른 어댑터가 필요하다고 설명한다.
            앞의 의사코드는 이 권고에 메모리와 통신 비율을 확인하는 절차를 더한 것이다.
            이 절차를 vLLM의 자동 선택 기능으로 해석하면 안 된다. NVLink가 없는 노드에서는 PP도 직접 성능을 재서 비교할 후보로 두었다.
          </CitationBlock>
        </div>
        <div id="field-rtx6kpro" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="local-inference-lab/rtx6kpro · benchmarks/results.md, models/kimi-k25.md (커밋 1b6de11b, 2026-11-02 확인)"
            citeKey={4}
            href="https://github.com/local-inference-lab/rtx6kpro/blob/main/benchmarks/results.md"
          >
            RTX PRO 6000 8장을 꽂은 PCIe 서버에서 Kimi K2.5 INT4를 vLLM으로 실행한 기록이다.
            TP 8 · DCP 8 · FP8 KV 구성에서 배치 하나를 처리했다.
            P2P를 사용하면 65 tok/s, NCCL_P2P_DISABLE=1로 끄면 44 tok/s가 나왔다.
            이 커뮤니티 위키는 디스코드 대화를 정리한 자료라 측정 조건이 일부 빠져 있다.
            이 수치는 해당 환경에서 관찰한 사례로만 보고, 다른 환경에서도 같은 비율로 빨라진다고 해석하지 않는다.
          </CitationBlock>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            복제본 하나의 KV 캐시로 동시에 몇 건의 요청을 처리할 수 있는지는{" "}
            <Link to="/cs/ai/llm-serving-capacity#capacity">모델 서빙 용량</Link>에서 계산한다.
            서버를 시작할 때 KV 캐시의 크기를 어떻게 정하는지는{" "}
            <Link to="/cs/ai/inference-runtime-anatomy#memory-plan">추론 런타임의 구조</Link>에서 살펴본다.
          </p>
        </div>
      </section>
      <ParallelExecutionMapReturn current="placement" />
    </div>
  );
}
