import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIRST, SERIAL, LINE, CHECK, PROOF, WAIT } from "./viz/sectionHeads.shorts";
import { useState } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton } from "@/components/code";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import OrderedPipelineViz from "./viz/OrderedPipelineViz";
import BufferSlotReuseViz from "./viz/BufferSlotReuseViz";
import CycleDoneLoopViz from "./viz/CycleDoneLoopViz";
import DefaultStreamLinkViz from "./viz/DefaultStreamLinkViz";
import EventGenerationViz from "./viz/EventGenerationViz";
import PeerDirectionViz from "./viz/PeerDirectionViz";
import ComputeSlotWaitViz from "./viz/ComputeSlotWaitViz";
import ResultIntervalViz from "./viz/ResultIntervalViz";
import InnerRepsViz from "./viz/InnerRepsViz";
import SimulateIoOrderViz from "./viz/SimulateIoOrderViz";
import AsyncOwnershipViz from "./viz/AsyncOwnershipViz";
import TimingJoinViz from "./viz/TimingJoinViz";
import BlockBarrierViz from "./viz/BlockBarrierViz";
import WarpMaskViz from "./viz/WarpMaskViz";
import FencePublishViz from "./viz/FencePublishViz";
import NamedBarrierViz from "./viz/NamedBarrierViz";
import BarrierPhaseViz from "./viz/BarrierPhaseViz";
import LateArrivalViz from "./viz/LateArrivalViz";
import DeviceSyncPlacementViz from "./viz/DeviceSyncPlacementViz";
import MultiGpuHandleViz from "./viz/MultiGpuHandleViz";
import ScaleOutViz from "./viz/ScaleOutViz";
import { codeRefs,fileTrees } from "./codeRefs";
const GUIDE="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-programming-guide/index.html";
const API="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-runtime-api/";
const PTX="https://docs.nvidia.com/cuda/archive/13.0.2/parallel-thread-execution/index.html#parallel-synchronization-and-communication-instructions-bar";
export default function Article(){const [codeKey,setCodeKey]=useState<string|null>(null);return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">1. 앞 작업이 끝나기 전에 무엇을 시작해도 될까?</h2>
  <ShortExplainer spec={FIRST} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">계산이 빨라도 입력을 보내고 결과를 가져오는 동안 다음 일을 시작하지 못하면 전체 시간이 길어진다. 그렇다고 모든 기다림을 없애면 아직 도착하지 않은 입력을 읽거나 옮기던 결과를 덮어쓸 수 있다.</p>
<p className="leading-8">
            두 작업이 각각 언제 시작하고 끝나는지 시간표에 그려 보자. 값을 넘길 때와 저장 공간을 다시 쓸 때 필요한 순서를 정하고 CUDA 코드에서는 그 순서를 어떻게 표현하는지 살핀다.
          </p>
</div>
  </section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">2. 7을 보내고 1을 더한 뒤 8을 돌려받는다</h2>
  <NumericPath title="숫자 7이 오가는 경로" steps={[{label:"입력 전송",value:"7을 계산 장치로"},{label:"계산",value:"7 + 1 = 8"},{label:"결과 전송",value:"8이 돌아온 뒤 읽기"}]}/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">계산 장치에 숫자 7을 보내 1을 더한다고 하자. 장치는 입력이 도착해야 계산을 시작할 수 있다. 결과를 쓰는 쪽도 8이 돌아온 뒤에야 그 값을 읽을 수 있다.</p>
<p className="leading-8">저장 공간이 따로 있는 두 작업이라면 하나를 계산하는 동안 다른 하나의 입력을 보낼 수 있다. 먼저 끝나야 할 일끼리 화살표로 연결한 다음 어떤 일을 겹칠 수 있는지 살핀다.</p>
<p className="leading-8">
            작업을 맡긴 쪽이 지시를 다 보냈어도 장치는 여전히 값을 옮기고 계산할 수 있다. 지시를 받았다는 신호만 보고 결과를 읽으면 아직 값이 도착하지 않았을 수도 있다. 시간표에 요청한 시점과 값이 도착한 시점을 따로 표시하는 이유다.
          </p>
<p className="leading-8">두 결과를 한꺼번에 쓰려면 A와 B가 모두 돌아와야 한다. 먼저 도착한 결과부터 쓴다면 A가 돌아왔을 때 A의 뒷일을 바로 시작할 수 있다. 누가 무슨 값을 쓰느냐에 따라 기다려야 하는 범위가 달라진다. 여기서는 두 결과가 다 돌아온 시점을 전체 작업의 끝으로 정한다.</p>
</div>
  </section>
<section id="case" data-teach-level="0" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">3. 두 묶음을 차례로 처리하면 18 ms가 걸린다</h2>
  <ShortExplainer spec={SERIAL} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">크기가 같은 입력 묶음 A와 B를 처리하자. 한 묶음을 보내는 데 2 ms, 계산하는 데 5 ms, 가져오는 데 2 ms가 걸린다고 가정한다. 두 묶음은 서로의 결과를 쓰지 않고 저장 공간도 따로 쓴다. A에 든 숫자 7이 계산을 마치면 8이 된다.</p>
<p className="leading-8">계산할 자리는 하나다. 보내기와 가져오기에 서로 독립된 통로를 쓰고 시작 비용과 다른 작업의 간섭은 없다고 가정한다. A가 완전히 끝난 뒤 B를 시작하면 9 + 9 = 18 ms가 걸린다. 여기서 정한 시간은 순서와 자원 제약을 보여 주는 모형의 값이다.</p>
<p className="leading-8">1 ms는 1초의 1,000분의 1이다. 계산 시간 5 ms는 숫자가 많이 든 한 묶음 전체를 처리하는 시간이다. 시간표에서는 묶음 전체를 보고, 그 안에서 값이 어떻게 바뀌는지는 7 하나를 골라 따라간다.</p>
<p className="leading-8">보내기 2 ms는 통로를 쓸 수 있게 된 뒤 옮기는 데 드는 시간이다. B를 보내 달라고 요청하더라도 통로가 사용 중이면 시작부터 늦어진다. 계산 시간 5 ms에도 입력이나 자리가 준비될 때까지 기다린 시간은 들어 있지 않다.</p>
<p className="leading-8">먼저 A의 결과가 2 + 5 + 2 = 9 ms에 돌아온다. 그때 B를 보내면 입력이 11 ms에 도착하고 16 ms에 계산이 끝난다. 결과가 돌아오면 18 ms다. 값을 넘기는 순서는 맞지만 A를 계산하는 동안 보내는 통로가 빈다. 이 시간에 B를 보내면 어떻게 될까?</p>
</div>
  </section>
<section id="picture" data-teach-level="1" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">4. A를 계산하는 동안 B를 보내면 14 ms에 끝난다</h2>
  <OrderedPipelineViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">A를 0~2 ms에 보내고 2~7 ms에 계산하면 7~9 ms에 결과가 돌아온다. B는 비어 있는 통로로 2~4 ms에 보낸다. 계산 자리는 A가 쓰고 있어 B를 7~12 ms에 계산한 뒤 12~14 ms에 결과를 가져온다.</p>
<p className="leading-8">그림의 세 번째 장면에서는 같은 조건에서 저장 자리 두 벌을 번갈아 쓰며 C와 D까지 처리한다. 다른 작업이 아직 값을 읽거나 옮기는 자리는 덮어쓰지 않는다.</p>
<p className="leading-8">그림에서 가로 위치가 같으면 같은 시각이다. 서로 다른 줄의 상자가 같은 시간대를 차지하면 두 일이 그때 함께 진행된다. 한 줄에서 상자가 겹친다면 한 자원에 두 일을 동시에 맡겨 모형의 조건을 어긴 셈이다. 각 상자에 적힌 A와 B를 따라가며 그 묶음의 입력이 준비됐는지 확인한다.</p>
<ComputeSlotWaitViz/>
<p className="leading-8">B는 4 ms에 도착해도 7 ms까지 3 ms를 기다린다. 그동안 A가 계산 자리를 쓰기 때문이다. 이 기다림을 빼면 계산 장치가 하나라는 조건에 맞지 않는다. A의 계산과 B의 전송이 겹쳐도 두 계산은 차례로 이뤄진다.</p>
<p className="leading-8">7~9 ms에는 A의 결과를 가져오면서 B를 계산한다. A의 결과 8은 7 ms에 계산 장치에 있지만 읽는 쪽에는 9 ms에 도착한다. B도 계산이 끝나는 시각은 12 ms, 결과가 돌아오는 시각은 14 ms다. 값이 언제 어디에 준비되는지 함께 봐야 한다.</p>
</div>
  </section>
<section id="why" data-teach-level="2" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">5. 저장 자리는 마지막 사용이 끝나야 다시 쓸 수 있다</h2>
  <BufferSlotReuseViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">B를 일찍 보내도 같은 계산 자리는 A가 끝나야 쓸 수 있다. 일찍 요청한 작업을 실제로 겹쳐서 처리할 수 있는지는 장치가 허용하는 범위와 필요한 순서를 따로 확인해 판단한다.</p>
<p className="leading-8">A의 결과를 옮기는 도중에 같은 자리에 C의 결과를 쓰면 아직 읽지 않은 값이 사라진다. 마지막 읽기가 끝난 뒤에야 다시 쓸 수 있다. 그러려면 작업 순서를 관리할 수단과 특정 지점까지 끝났다고 알리는 표식이 필요하다.</p>
<p className="leading-8">A와 B에 입력과 출력을 담을 자리를 한 벌씩 배정한다. 두 벌이 따로 있으므로 A의 값을 옮기는 동안 B의 값을 쓸 수 있다. 그림은 새 자리를 계속 만드는 대신 두 벌을 돌려 쓴다. 그러려면 다음 묶음이 어느 시점에 그 자리를 쓸지 정해야 한다.</p>
<p className="leading-8">A의 계산이 끝난 7 ms에 C가 그 자리를 쓰면 9 ms까지 옮기던 8을 덮어쓸 수 있다. 그래서 이 모형에서는 한 벌 전체를 9 ms까지 보관한 뒤 C에 넘긴다. 입력과 출력을 따로 관리하면 각 공간의 마지막 사용이 끝났음을 확인한 뒤 일부를 먼저 쓸 수도 있다.</p>
<p className="leading-8">A가 돌아오는 9 ms까지 B를 보내지 않으면 B가 11 ms에야 도착한다. B에는 따로 쓸 자리가 있고 A의 결과도 필요 없으므로 그만큼 기다릴 이유가 없다. 반대로 B가 A의 8을 써야 한다면 A와 B 사이에 지켜야 할 순서가 생겨 시간표를 다시 짜야 한다.</p>
<p className="leading-8">명령을 나눠 넣거나 자리를 네 벌로 늘려도 계산 자리는 하나다. 입력을 미리 준비한다고 동시에 계산할 수 있는 양까지 늘어나지는 않는다. 이 모형에서는 두 벌만 돌려 써도 계산 자리를 계속 채워 9·14·19·24 ms에 결과를 받는다. 추가 공간이 필요한지는 데이터 크기와 대기 시간에 따라 판단한다.</p>
</div>
  </section>
<section id="names" data-teach-level="3" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">6. 스트림에 순서를 정하고 이벤트로 완료를 알린다</h2>
  <ShortExplainer spec={LINE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">명령을 제출하는 CPU 쪽을 호스트(host), 계산하는 GPU 쪽을 장치(device)라고 한다. GPU에서 실행하는 함수는 커널(kernel), 데이터를 잠시 두는 영역은 버퍼(buffer)다. 호스트에서 장치로 보내는 전송은 H2D(host-to-device), 반대로 가져오는 전송은 D2H(device-to-host)라고 줄인다.</p>
<p className="leading-8">
            같은 스트림에 제출한 일은 순서대로 진행한다. 서로 다른 스트림 사이에서는 필요한 지점에 이벤트를 기록해 순서를 정할 수 있다.
          </p>
</div>
  <TermBreakdown title="CUDA에서 작업 순서를 정하는 방법" items={[
{term:"스트림(stream) · 순서가 있는 명령의 묶음",description:"같은 스트림에서 앞 작업이 끝나야 뒤 작업이 진행된다.",example:"A의 H2D, 커널, D2H를 같은 스트림에 차례로 넣는다.",boundary:"스트림을 두 개 만들어도 물리적인 계산 자리가 늘지는 않는다."},
{term:"이벤트(event) · 특정 지점의 완료 표식",description:"기록 시점까지의 작업을 다른 스트림이나 호스트가 기다리거나 완료 여부를 확인할 수 있다.",example:"A의 D2H 뒤에 기록한 이벤트가 완료되면 호스트가 8을 읽는다.",boundary:"이벤트를 가리키는 핸들과 그 핸들에 남긴 여러 기록 중 어느 기록을 기다리는지를 구별한다."},
{term:"동기화(synchronization) · 필요한 순서 맞추기",description:"결과를 읽기 전까지 쓰기가 끝나도록 참여자와 범위를 정한다.",example:"A의 결과를 쓰는 쪽은 A만 기다린다. 독립된 B는 계속 진행할 수 있다.",boundary:"도착 대기와 메모리 접근 순서, 여러 동작을 한 덩어리로 처리하는 원자성은 서로 다른 보장이다."}]}/>
  <ContentBoundary article="cuda-sync-streams"/>
  </section>
<section id="streams" data-teach-level="4" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">7. 첫 결과는 9 ms 뒤에 오고 이후에는 5 ms마다 온다</h2>
  <ResultIntervalViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">A의 호스트 입력 7을 장치로 보낸다. 복사가 끝난 2 ms부터 커널이 7을 읽어 8을 쓴다. 계산을 마친 7 ms에 결과를 가져오기 시작한다. 호스트는 9 ms에 D2H가 끝난 것을 확인한 뒤 8을 읽을 수 있다.</p>
<p className="leading-8">B는 별도 버퍼와 스트림을 쓴다. B의 H2D는 A의 계산과 겹치지만 두 커널은 같은 계산 자리를 쓰므로 차례로 실행한다. 첫 결과를 받기까지는 9 ms, 두 결과를 모두 받기까지는 14 ms다. 같은 일을 길게 반복하면 결과는 5 ms 간격으로 나온다.</p>
<p className="leading-8">네 묶음의 결과는 9·14·19·24 ms에 도착한다. C가 A의 자리를 9 ms 뒤에, D가 B의 자리를 14 ms 뒤에 다시 쓴다. 실제 GPU에서 같은 시간표가 가능한지는 장치가 어떤 작업을 동시에 처리할 수 있는지 확인해야 알 수 있다.</p>
</div>
  <ExplainedFormula question="묶음이 N개일 때 전체 시간과 결과 간격은 어떻게 다를까?" idea="첫 결과를 얻으려면 세 단계가 모두 끝나야 한다. 같은 조건에서 작업과 버퍼가 충분하면 이후 결과는 가장 긴 단계가 걸리는 시간마다 나온다." formula={String.raw`T_N=H+K+D+(N-1)\max(H,K,D)`} mobileFormula={String.raw`\begin{aligned}\tau&=\max(H,K,D)\\T_N&=H+K+D\\&\quad+(N-1)\tau\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}\tau&=\underbrace{\max(H,K,D)}_{\text{독립 단계의 반복 간격}}\\T_N&=H+K+D+(N-1)\tau\\T_2&=2+5+2+5=14\ \mathrm{ms}\end{aligned}`} operations={[{expression:String.raw`\max(H,K,D)`,annotation:["단계별 소요 시간을 비교해","가장 긴 시간을 찾는다."]},{expression:String.raw`H+K+D`,annotation:["첫 결과가 나오려면","세 단계를 모두 거친다."]}]} terms={[{symbol:"H,K,D",name:"단계별 시간",description:"한 묶음에 H2D 2 ms, 커널 5 ms, D2H 2 ms가 걸린다."},{symbol:"N",name:"묶음 수",description:"크기가 같고 서로 독립된 작업의 개수다."},{symbol:String.raw`\tau`,name:"결과 간격",description:"이 모형에서 작업이 계속 이어질 때 결과가 나오는 간격은 5 ms다."}]} assumptions={["양방향 복사 통로가 서로 독립이고 계산 자리는 하나다. 버퍼와 제출한 명령이 충분하며 자원 경합과 시작 비용은 무시한다.","실제 장치에는 복사 엔진이 몇 개 있고 어떻게 동작하는지, 명령을 어떤 순서로 제출했는지 확인해야 한다."]} interpretation="두 묶음은 14 ms, 네 묶음은 24 ms에 끝난다. 5 ms는 결과 사이의 간격이다. 양방향 복사가 같은 자원을 쓰면 복사 시간의 합 H+D도 따로 비교한다."/>
  </section>
<section id="source-pipeline" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">8. 공식 예제는 두 자리를 어떻게 번갈아 쓸까?</h2>
  <CycleDoneLoopViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">NVIDIA의 cuda-samples v13.0에 실린 simpleMultiCopy를 커밋 3f1c5096으로 고정해 읽는다. 코드 패널에는 원문 전체와 저작권 고지를 남겼다. 예제는 네 자리(슬롯)에 각각 입출력 버퍼와 스트림을 만든 뒤 processWithStreams의 인자로 몇 자리를 쓸지 정한다. 여기서는 streams_used=2를 대입해 두 자리를 따라간다.</p>
<InnerRepsViz/>
<p className="leading-8">incKernel은 입력에 1을 더해 출력에 쓴다. g_in[idx]=7을 넣으면 g_out[idx]=8이다. inner_reps=5여도 매번 같은 7에 1을 더하므로 12가 되지 않는다. 원문은 기본 입력이 0이라 검사할 때 1을 기대한다. 여기서 쓴 7은 코드를 따라가기 위해 고른 입력이다.</p>
<p className="leading-8">현재 슬롯이 0이면 다음 슬롯은 (0 + 1) % 2 = 1이다. 호스트가 cycleDone[1]의 완료를 기다린 뒤 0번을 계산하고 1번에 새 입력을 보낸다. 0번의 D2H 뒤에는 cycleDone[0]을 기록한다. 다음 반복은 현재 슬롯이 1, 다음 슬롯이 0이므로 0번을 다시 쓰기 전에 그 기록의 완료를 기다린다.</p>
<p className="leading-8">앞의 2·5·2 ms 시간표는 슬롯 재사용 원리를 보여 주는 모형이다. 원문에는 미리 준비한 입력과 예열 과정이 있어 첫 회차의 출발점이 다르다. 모든 메모리 명령이 제출 순서를 따른다는 옛 주석을 오늘날 모든 장치의 전역 실행 규칙으로 볼 수는 없다.</p>
<SimulateIoOrderViz/>
<p className="leading-8">원문에서 꺼 둔 SIMULATE_IO를 켜면 호스트의 memcpy가 cycleDone 대기보다 먼저 실행된다. 입력을 덮어쓰거나 출력을 읽으려면 각각의 복사가 끝난 뒤로 호스트 접근을 옮겨야 한다. 이 코드를 다른 프로그램에 쓸 때도 버퍼마다 마지막 사용이 끝나는 시점을 다시 확인한다.</p>
</div>
  <div className="flex flex-wrap gap-3">
  <CodeViewButton onClick={()=>setCodeKey("kernel")} label="입력 7에서 출력 8까지 · 58~67행"/>
  <CodeViewButton onClick={()=>setCodeKey("pipeline")} label="두 슬롯을 번갈아 쓰는 반복문 · 286~342행"/>
  </div>
  </section>
<section id="host-memory" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">9. 비동기 호출이 돌아온 뒤에도 복사는 진행될 수 있다</h2>
  <AsyncOwnershipViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">고정 메모리(pinned memory)는 전송 중에도 호스트 메모리의 물리적 위치가 바뀌지 않도록 확보한 메모리다. 원문은 cudaHostAlloc으로 입력과 출력 공간을 각각 확보한다. 이렇게 하면 비동기 복사와 계산을 겹칠 준비가 되지만 실제로 겹치는지는 다른 조건도 확인해야 한다.</p>
<p className="leading-8">
            페이지를 교체할 수 있는 일반 호스트 메모리(pageable memory)는 전송하기 전에 고정된 영역으로 복사해야 할 수 있다. CUDA 런타임 13.0.2의 API 동기화 규칙에 따르면 이 메모리와 장치 사이에서 Async 복사를 요청해도 호스트가 기다릴 수 있다. 준비 과정에서 드라이버가 스트림을 기다릴 수도 있다. 함수 이름에 Async가 붙어도 인자와 상황에 따라 반환 시점이 다르다.
          </p>
<p className="leading-8">A를 보내는 중에 CPU가 입력 7을 9로 덮으면 어느 값이 전송될지 보장할 수 없다. 결과를 가져오는 도중에는 출력을 읽거나 그 공간을 해제해서도 안 된다. 입력은 H2D 뒤에 기록한 이벤트가 완료되면 다시 쓰고, 출력은 D2H 뒤에 기록한 이벤트가 완료되면 읽는다.</p>
<p className="leading-8">기다리지 않고 확인하려면 cudaEventQuery 또는 cudaStreamQuery가 성공했는지 본다. 아직 끝나지 않았다는 cudaErrorNotReady와 실제 오류를 구별한다. 호스트가 기다려도 된다면 해당 이벤트나 스트림의 동기화가 끝난 뒤 버퍼를 쓴다.</p>
</div>
  <CodeViewButton onClick={()=>setCodeKey("buffers")} label="호스트와 장치의 버퍼 확보 · 172~184행"/>
  <SourceApplication source="CUDA Runtime13.0.2 · API synchronization behavior" excerpt="might be synchronous with respect to host" application="A의 입력이 일반 호스트 메모리에 있으면 cudaMemcpyAsync가 복사를 준비하거나 기다리는 동안 호스트도 기다릴 수 있다. 호출 반환 시점과 결과 8의 도착 시점은 따로 확인한다."/>
  </section>
<section id="default-stream" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">10. 기본 스트림은 다른 스트림과 언제 순서를 맞출까?</h2>
  <DefaultStreamLinkViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">스트림 인자로 0을 넘길 때 쓰는 기본 스트림에는 두 모드가 있다. 기존 방식(legacy)에서는 같은 CUDA 컨텍스트 안의 일반 차단형 스트림들과 암묵적으로 순서를 맞춘다. 일반 스트림 A, 기본 스트림, 일반 스트림 B 차례로 일을 넣으면 가운데 작업이 앞뒤를 연결할 수 있다.</p>
<p className="leading-8">cudaStreamNonBlocking으로 만든 스트림은 기존 기본 스트림과의 암묵적인 동기화에서 빠진다. 여기서 NonBlocking은 이 관계에 대한 설정이다. 개별 API 호출에서는 여전히 호스트가 기다릴 수 있다.</p>
<p className="leading-8">스레드별 기본 스트림(per-thread default stream)은 호스트 스레드마다 두는 일반 스트림이다. 기존 방식처럼 여러 스트림이 자동으로 연결된다고 가정하면 안 된다. 두 모드를 섞어 쓰면 기존 기본 스트림과는 동기화한다.</p>
  <p className="leading-8">스레드별 모드를 고르려면 --default-stream per-thread를 쓰거나 헤더를 포함하기 전에 CUDA_API_PER_THREAD_DEFAULT_STREAM을 정의한다. nvcc는 헤더를 자동으로 포함하므로 소스 안에만 정의하면 늦을 수 있다.</p>
<p className="leading-8">기본 스트림의 암묵적인 순서에 의존하는 예제에서 NonBlocking이나 스레드별 모드로 바꾸면 결과나 측정값이 달라질 수 있다. A의 입력과 계산, 출력을 한 스트림에 명시하고 다른 스트림과의 관계는 필요한 곳에만 이벤트로 표시하면 순서를 추적하기 쉽다.</p>
</div>
  </section>
<section id="events" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">11. 이벤트는 기록할 때까지 제출한 작업만 담는다</h2>
  <EventGenerationViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">A와 B가 독립이면 사이에 이벤트를 넣을 필요가 없다. 이번에는 B가 A의 결과 8을 쓴다고 하자. A가 값을 만드는 작업 뒤에 ready를 기록하고, B가 그 값을 쓰는 작업 앞에 cudaStreamWaitEvent를 넣는다. 그러면 장치에서 B가 A의 작업을 기다린다. 호스트가 완료를 기다리는 호출과는 다르다.</p>
<p className="leading-8">cudaEventRecord는 호출할 때까지 해당 스트림에 제출한 작업을 기록한다. 나중에 추가한 작업은 이전 기록에 포함되지 않는다. A의 계산 뒤에 기록하면 장치에 8이 준비되는 시점까지, D2H 뒤에 기록하면 호스트에 8이 도착하는 시점까지 기다릴 수 있다.</p>
<p className="leading-8">처음 만든 이벤트에는 기록한 작업이 없다. B가 먼저 대기를 제출한 뒤 A가 이벤트를 기록하더라도 기존 대기가 나중 기록을 기다리게 바뀌지는 않는다. 이 순서로는 B가 A의 결과를 안전하게 읽는다는 보장이 없다.</p>
<p className="leading-8">같은 핸들에 1회차를 기록하고 B가 대기를 제출한 뒤 2회차를 기록하면 B는 여전히 1회차를 기다린다. B가 대기를 제출하기 전에 2회차를 기록했다면 최신 기록인 2회차를 기다린다. 호스트 스레드가 여럿이면 기록과 대기를 제출하는 순서도 프로그램에서 맞춰야 한다.</p>
<p className="leading-8">버퍼 주소에 회차를 붙여 쓰기, 기록, 대기, 읽기, 재사용을 잇는다. A가 B의 미래 결과를 기다리고 B도 A의 미래 결과를 기다리면 어느 쪽도 진행할 수 없다. 미기록 이벤트를 기다리는 방식으로는 이런 순환을 안전하게 처리할 수 없다.</p>
</div>
  <AlgorithmBlock title="결과 8을 넘기는 의사 코드" input={["서로 다른 스트림 A와 B","장치의 같은 버퍼에서 값을 읽을 작업"]} steps={[{code:"produce(buffer, A)",note:"A가 결과 8을 만든다."},{code:"record(ready, A)",note:"A가 값을 만드는 작업까지 기록한다."},{code:"wait(B, ready)",note:"호출 당시의 기록을 B의 뒷작업이 기다린다."},{code:"consume(buffer, B); record(consumed, B)",note:"버퍼를 다시 쓰려면 마지막 읽기가 끝날 때까지 기다린다."}]} output="원하는 회차의 8을 읽은 뒤 버퍼를 다음 입력에 다시 쓴다."/>
  </section>
<section id="event-time" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">12. 명령을 제출한 시간과 장치에서 끝난 시간을 따로 잰다</h2>
  <TimingJoinViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">CPU 시계로 커널 호출 전후만 재면 비동기 작업이 끝난 시점을 놓친다. 같은 스트림에 시작 이벤트(start), 작업, 종료 이벤트(stop)를 넣는다. 종료를 확인한 뒤 cudaEventElapsedTime으로 두 장치 시각의 차이를 구한다. 시간 기록을 끈 이벤트로도 순서를 정할 수 있지만 경과 시간은 구할 수 없다.</p>
<p className="leading-8">여러 스트림의 전체 시간을 잴 때는 모든 작업 스트림이 시작 이벤트를 기다리게 한다. 작업별 마지막 이벤트는 한 스트림에서 모두 기다린 뒤 거기에 종료 이벤트를 기록한다. 이렇게 하면 모든 일이 종료 기록보다 앞선다. 시간 기록이 켜진 같은 장치의 이벤트 둘을 쓰고 호출의 오류 반환도 확인한다.</p>
<p className="leading-8">simpleMultiCopy는 시작과 종료를 기본 스트림에 기록하고 작업에는 일반 스트림을 쓴다. 기존 기본 스트림의 암묵적인 연결을 이용한 측정이다. 스레드별 모드나 NonBlocking으로 바꾸면 종료 기록이 너무 이를 수 있다. 나중에 cudaDeviceSynchronize가 끝나도 앞서 찍힌 종료 시각은 그대로다.</p>
<p className="leading-8">두 이벤트 사이의 시간에는 다른 작업과 자원을 놓고 경합하거나 기다린 시간도 들어갈 수 있다. CPU에서 입력 준비부터 결과 사용까지 잰 전체 시간과 장치 이벤트 시간, 시간표에 나타난 실제 겹침을 비교한다. 시작 비용과 묶음 크기, 반복 횟수와 예열 조건도 기록한다.</p>
</div>
  <CodeViewButton onClick={()=>setCodeKey("timing")} label="종료 시각 기록과 대기 · 330~339행"/>
  </section>
<section id="block-sync" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">13. 한 블록 안에서 쓴 7을 다른 스레드에 넘긴다</h2>
  <BlockBarrierViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">커널 안의 실행 단위를 스레드(thread)라고 한다. 함께 배치돼 저장 공간을 공유하는 스레드 묶음이 블록(block)이다. 같은 블록의 0번 스레드가 공유 칸에 7을 쓰고 1번이 읽어 8을 만들려면 먼저 쓰기가 끝나야 한다.</p>
<p className="leading-8">__syncthreads()는 참여하는 스레드들이 같은 동기화 지점에 도달할 때까지 기다린다. 그 앞에서 공유 메모리와 전역 메모리에 접근한 결과를 뒤에서 다른 참여 스레드가 올바른 순서로 볼 수 있다. 0번이 값을 쓰고 이 동기화 지점인 배리어(barrier)를 함께 지난 뒤 1번이 읽으면 7을 넘길 수 있다.</p>
<p className="leading-8">이 호출은 다른 블록의 스레드를 기다리지 않는다. 두 스레드가 같은 값에 x++를 해도 읽고 고쳐 쓰는 동작이 하나로 묶이지 않는다. 겹치는 갱신에는 원자적 연산을 쓰거나 별도 공간에 출력한 뒤 합치는 방식을 써야 한다.</p>
<p className="leading-8">조건문 안에서 블록 배리어를 쓰려면 블록 전체에서 조건이 같게 평가돼야 한다. 참여할 스레드가 아직 종료하지 않았는데 다른 경로로 빠져 같은 지점에 오지 않으면 동작이 정의되지 않는다. 블록 전체가 같은 분기를 탄다면 조건문 안에도 배리어를 둘 수 있다.</p>
</div>
  </section>
<section id="warp-sync" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">14. 워프에서 값을 주고받을 때와 메모리를 읽을 때</h2>
  <WarpMaskViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">NVIDIA GPU는 스레드 32개를 워프(warp)로 묶는다. 워프 안의 각 자리가 레인(lane)이다. 0번 레인의 레지스터에서 7을 1번으로 가져올 때는 __shfl_sync를 쓴다. 각 레인의 참과 거짓을 비트로 모을 때는 __ballot_sync를 쓴다. 이름 끝의 _sync만 보고 메모리 쓰기까지 다른 레인에 보인다고 가정하면 안 된다.</p>
<p className="leading-8">공유 메모리에 쓴 7을 다른 레인이 읽을 때 __syncwarp(mask)를 쓰면 참여 레인이 서로 도착하기를 기다리고 메모리 접근 순서도 맞춘다. 마스크의 각 비트는 참여할 레인을 가리킨다. 호출자 자신의 비트를 포함해야 하며 마스크에 든 레인 중 아직 종료하지 않은 레인은 모두 같은 마스크로 해당 호출을 실행해야 한다.</p>
<p className="leading-8">예를 들어 0번과 1번 레인만 통신하고 둘 다 호출한다면 mask=0x3이다. 0번이 값을 쓰고 둘 다 __syncwarp(0x3)를 지난 뒤 1번이 읽는다. 레지스터 값을 직접 가져올 때도 값을 내주는 레인은 반드시 참여해야 한다. 빠진 레인에서 가져온 값은 믿을 수 없다.</p>
<p className="leading-8">독립 스레드 스케줄링을 지원하는 장치에서는 한 워프의 모든 레인이 항상 같은 명령을 실행한다고 가정할 수 없다. 반대로 sm_6x 이하에서 __syncwarp를 쓰려면 실행 경로가 다시 모이는 조건과 활성 마스크에 관한 추가 제약을 지켜야 한다. 대상 장치의 규칙을 확인하고 워프 안의 보장을 블록 사이에 적용하지 않는다.</p>
</div>
  </section>
<section id="memory-fence" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">15. 펜스로 메모리 접근 순서를 정한다</h2>
  <FencePublishViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">펜스(fence)는 호출한 스레드가 메모리에 접근하는 순서를 정한다. __threadfence_block은 블록, __threadfence는 장치, __threadfence_system은 시스템을 범위로 삼는다. 주소가 공유 메모리에 있는지 전역 메모리에 있는지와 그 순서를 누가 관측하는지는 별개다.</p>
<p className="leading-8">값을 만드는 쪽이 data=7을 쓰고 펜스를 실행했다고 해서 읽는 쪽도 그 지점에 도착하지는 않는다. 펜스 하나로 쓰기 결과가 다른 스레드에 보이거나 갱신이 원자적으로 이뤄진다고 보장할 수도 없다. 일반 변수를 표식으로 삼아 동시에 읽고 쓰면 데이터 경쟁이 생겨 동작이 정의되지 않을 수 있다.</p>
<p className="leading-8">한 번만 값을 넘긴다고 하자. data=7을 쓴 뒤 원자적 플래그에 1을 저장할 때 release를 쓴다. 읽는 쪽은 같은 범위의 acquire로 그 1을 확인한 뒤 data를 읽는다. 플래그는 처음에 0이고 다른 쓰기와 충돌하지 않아야 한다. 값을 만든 쪽은 7을 덮어쓰지 않는다. 반복하려면 읽기 완료와 다음 회차까지 연결해야 한다.</p>
<p className="leading-8">이 방식은 release와 acquire로 값을 전달하는 의사 코드다. 일반 플래그나 volatile만으로 같은 동작을 보장할 수 없다. 펜스와 배리어가 각각 무엇을 보장하는지 먼저 따진 뒤 실제 명령 비용과 메모리 대기를 비교한다. 펜스가 언제나 더 빠르다고 단정할 수 없다.</p>
</div>
  <SourceApplication source="CUDA Guide13.0.2 · Memory Fence Functions" excerpt="only affect the ordering of memory operations" application="data=7 뒤에 펜스만 두면 상대가 언제 읽어야 할지 정해지지 않는다. 범위가 맞는 원자적 연산으로 쓰기 완료를 알리거나 알맞은 배리어를 써야 한다."/>
  </section>
<section id="named-async-barrier" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">16. 도착을 알리고 나중에 기다릴 수도 있다</h2>
  <NamedBarrierViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 블록에서 쓰기 완료와 읽기 완료처럼 서로 다른 지점에 대기가 필요할 수 있다. PTX의 번호가 있는 배리어(named barrier)는 0부터 15까지의 번호로 이 지점들을 구별한다. 명시할 스레드 수는 워프 크기의 배수여야 한다. 번호가 다르면 기다리는 대상도 다르다.</p>
<p className="leading-8">PTX 9.0의 예에서는 스레드 64개가 같은 0번 배리어에 모인다. 값을 만드는 쪽은 쓰기를 마친 뒤 bar.arrive 0,64로 도착만 알린다. 읽는 쪽은 bar.sync 0,64를 지난 뒤 값을 읽는다. 읽기가 끝나면 양쪽이 1번 배리어로 반대 방향의 완료를 알려 덮어쓰기를 막는다. 두 쪽 모두 같은 단계에서는 같은 번호를 쓴다.</p>
<BarrierPhaseViz/>
<p className="leading-8">C++의 cuda::barrier는 예상 도착 수와 회차(phase)를 관리하며 도착 알림(arrive)과 대기(wait)를 나눌 수 있다. 둘이 각자 한 번씩 도착하면 예상 수 2가 1, 0으로 줄어 그 회차가 끝난다. 이 예시는 C++에 해당한다. PTX 배리어에 스레드 수 2를 명시할 수는 없다.</p>
<p className="leading-8">모든 참여자가 시작하기 전에 초기화를 끝내야 한다. 각자 값을 쓰고 arrive로 토큰을 받은 뒤 상대의 값에 의존하지 않는 일을 한다. wait(token)이 끝나면 상대의 값을 읽는다. 토큰은 현재 또는 바로 전 회차에 해당해야 한다. 참여자가 빠지면 필요한 도착 수를 채우지 못한다.</p>
<p className="leading-8">CUDA 가이드는 arrive 전의 쓰기가 해당 wait 뒤에 참여자에게 보이는 순서를 설명한다. 연산 능력 등급 8.0 이상에서 관련 배리어 연산에 하드웨어 가속을 제공한다. 블록이나 워프 전체를 단순히 맞출 때는 가이드가 권장하는 __syncthreads와 __syncwarp를 쓴다. 도착과 대기를 나눌 필요가 있는지부터 판단한다.</p>
</div>
  <SourceApplication source="PTX ISA9.0 · bar 생산자/소비자 예" excerpt="bar.arrive 0,64; … bar.sync 0,64;" application="7을 쓴 쪽이 0번 배리어에 도착했음을 알리면 다른 쪽은 같은 0번을 지난 뒤 읽는다. 그 뒤 1번 배리어에서 읽기 완료를 확인해 덮어쓰기를 막는다."/>
  </section>
<section id="sync-overhead-divergence" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">17. 늦게 도착하는 경우와 아예 빠지는 경우를 구별한다</h2>
  <LateArrivalViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">두 스레드가 같은 배리어에 각각 3 μs와 8 μs에 도착한다고 가정하면 먼저 온 쪽은 적어도 5 μs를 기다린다. 이는 작업량 차이에서 온 대기다. 배리어 명령의 처리량과 메모리 접근 순서 때문에 생기는 비용은 따로 있다.</p>
<p className="leading-8">작업량 차이로 생긴 대기는 일을 다시 나누거나 불필요한 동기화를 없애 줄일 수 있다. 참여해야 할 스레드가 종료되지 않은 채 다른 경로만 반복하며 끝내 오지 않는다면 프로그램이 잘못된 것이다. 더 오래 기다리거나 빠른 배리어로 바꿔도 해결되지 않는다.</p>
<p className="leading-8">펜스만 써서 값이 전달되지 않았다면 읽기와 쓰기의 순서를 살피고 쓰기 완료를 어떻게 알렸는지 확인한다. 배리어에서 문제가 생겼다면 참여할 스레드와 분기, 반복 회차, 예상 도착 수를 살핀다.</p>
<DeviceSyncPlacementViz/>
<p className="leading-8">호스트의 cudaDeviceSynchronize는 해당 장치에 앞서 요청한 작업이 끝나기를 기다린다. 이미 제출한 독립 작업이 겹쳐 실행된 사실은 바뀌지 않는다. 다만 A를 맡길 때마다 이 함수를 호출한 뒤 B를 제출하면 B의 제출이 늦어져 앞의 순차 모형처럼 18 ms가 걸릴 수 있다. 마지막 대기와 중간 대기를 구별한다.</p>
</div>
  </section>
<section id="multi-gpu" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">18. 다른 GPU의 이벤트로 어떤 일을 할 수 있을까?</h2>
  <MultiGpuHandleViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">GPU가 둘이면 cudaSetDevice로 호스트 스레드가 쓸 현재 장치를 정한다. cudaMalloc으로 확보한 장치 메모리와 새로 만든 스트림과 이벤트가 이 장치에 속한다. 포인터와 스트림, 이벤트가 어느 장치의 것인지 각각 기록해 둔다.</p>
<p className="leading-8">커널을 실행할 때는 현재 장치와 스트림의 장치가 같아야 한다. GPU 1을 선택하고 GPU 0의 스트림에 커널을 제출하면 실패한다. cudaEventRecord도 이벤트와 스트림이 서로 다른 장치에 속하면 실패한다. cudaEventElapsedTime은 두 이벤트가 서로 다른 장치에 속하면 쓸 수 없다.</p>
<p className="leading-8">반면 cudaStreamWaitEvent로는 다른 장치의 이벤트를 기다릴 수 있다. 이벤트의 장치가 현재 장치와 달라도 cudaEventQuery와 cudaEventSynchronize를 쓸 수 있다. 공식 가이드에서 메모리 복사에 허용하는 조건도 커널 실행과 다르다. 호출별로 확인해야 한다.</p>
<p className="leading-8">GPU 0에서 만든 8을 GPU 1이 쓴다고 하자. GPU 0에서 계산이 끝난 뒤 이벤트를 기록한다. GPU 1의 복사 스트림이 이 이벤트를 기다리고 복사를 마치면 GPU 1에서 값을 읽는다. 원본 공간은 마지막 읽기나 필요한 복사가 끝날 때까지 유지한다. 장치마다 기본 스트림이 따로 있어 두 기본 스트림이 자동으로 서로를 기다리지는 않는다.</p>
</div>
  </section>
<section id="peer-copy" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">19. GPU 1이 GPU 0을 읽으면 값은 어느 쪽으로 갈까?</h2>
  <PeerDirectionViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">GPU 1의 커널이 GPU 0의 메모리를 직접 읽는 경우다. cudaDeviceCanAccessPeer로 1이 0에 접근할 수 있는지 확인한 뒤 GPU 1을 선택한 상태에서 cudaDeviceEnablePeerAccess(0,0)을 호출한다. 접근을 허용하는 방향은 1에서 0으로, 데이터를 가져오는 방향은 0에서 1로 향한다.</p>
<p className="leading-8">우선 장치가 두 개 이상인지 확인한다. 장치끼리 직접 접근하는 P2P의 지원 여부는 실제 PCIe나 NVLink 연결과 플랫폼에 달려 있다. 반대 방향도 필요하면 따로 조회하고 설정한다. 직접 접근할 수 없으면 호스트 메모리를 거치는 경로 등을 준비한다. 같은 서버에 있어도 원격 접근이나 특정 대역폭을 보장하지는 않는다.</p>
<p className="leading-8">cudaMemcpyPeerAsync로 GPU 0의 결과를 GPU 1로 옮길 때도 생성, 복사, 사용 순서를 이벤트로 연결한다. 복사가 끝날 때까지 원본을 덮어쓰거나 목적지를 읽으면 안 된다. 주소가 있는 곳과 읽고 쓰는 주체, 어느 복사나 읽기가 끝나면 다시 쓸 수 있는지 기록한다.</p>
<ScaleOutViz/>
<p className="leading-8">GPU 하나로 20 ms에 끝나던 일을 둘로 나눠 계산 시간이 10 ms가 됐다고 하자. 계산을 마친 뒤 통신에 12 ms가 더 든다면 전체는 22 ms로 오히려 느리다. 계산과 통신을 겹칠 수 있으면 시간표가 달라진다. 어떤 결과가 다음 통신에 필요한지 먼저 살펴야 한다. 장치가 두 개라고 두 배 빨라지지는 않는다.</p>
</div>
  </section>
<section id="limits" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">20. 작업이 겹치지 않으면 순서와 메모리, 자원을 확인한다</h2>
  <ShortExplainer spec={CHECK} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">결과가 8인지, 마지막으로 값을 읽은 뒤 버퍼를 다시 썼는지부터 확인한다. 호스트 입력이 고정 메모리에 있는지, 어느 스트림에 제출했는지, 기본 스트림이나 이벤트가 순서를 더 정했는지도 본다. 결과가 맞는지 확인한 뒤에야 없애도 되는 기다림을 찾을 수 있다.</p>
<p className="leading-8">이어서 복사 통로가 동시 실행을 지원하는지와 자원 사용량을 본다. 계산만으로 이미 메모리 대역폭을 다 썼다면 복사와 계산이 겹쳐도 둘 다 느려질 수 있다. 묶음이 작으면 제출 비용이 커지고 크면 겹칠 기회나 버퍼 여유가 줄어들 수 있다. 전체 입력량을 같게 두고 비교한다.</p>
<p className="leading-8">Nsight Systems에서 호스트 API와 장치의 시간표를 함께 보면 제출 간격과 의존 관계로 인한 대기, 자원 경합을 구별하는 데 도움이 된다. 본문의 14 ms는 가정한 모형의 결과다. 특정 GPU에서 시간을 재거나 CUDA 예제 전체를 실행해 얻은 수치는 아니다.</p>
<p className="leading-8">CPU로 18·14·24 ms와 슬롯 재사용 조건, 입력 7의 결과 8을 따로 검산했다. 실제 측정에서는 드라이버와 툴킷, GPU, 메모리 종류, 기본 스트림 모드를 고정해야 한다. 계산 중 자원 경쟁은 <Link to="/cs/gpu/cuda-register-pressure">레지스터와 배치 한도</Link>에서 이어진다.</p>
</div>
  </section>
<section id="evidence" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">21. 공식 문서는 작업 순서에 관해 무엇을 보장할까?</h2>
  <ShortExplainer spec={PROOF} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">2026-10-04에 확인한 CUDA 13.0.2 문서와 PTX ISA 9.0, cuda-samples v13.0의 고정 원문을 기준으로 삼았다. API가 보장하는 규칙과 모형에서 가정한 시간을 구별한다. 다른 장치에 적용할 때는 해당 툴킷과 장치에서 같은 규칙을 지원하는지 다시 확인한다.</p>
</div>
  <div id="paper-cuda-streams">
  <CitationBlock type="paper" citeKey={1} source="CUDA Runtime13.0.2 · API와 stream 동기화 규칙" href={API+"api-sync-behavior.html"}>
  <p>Async 호출 때 호스트가 기다리는 조건과 일반 메모리의 복사 준비, 기존 방식과 스레드별 기본 스트림의 차이를 살핀다. 이를 바탕으로 A의 버퍼를 언제 다시 쓸 수 있을지 판단한다. 문서는 모든 장치에서 14 ms를 보장하지 않는다.</p>
  <a href={API+"stream-sync-behavior.html"}>기본 스트림 두 모드의 정의</a>
  </CitationBlock>
  </div>
<div id="paper-cuda-events">
  <CitationBlock type="paper" citeKey={2} source="CUDA Runtime13.0.2 · Event와 Stream API" href={API+"group__CUDART__EVENT.html"}>
  <p>이벤트를 기록하는 시점과 대기가 참조할 기록을 고르는 시점을 1·2회차에 적용한다. 빈 이벤트를 기다려도 미래의 작업을 예약할 수 없다. 시간을 잴 때는 완료 여부와 시간 기록 설정, 두 이벤트가 같은 장치에 속하는지 확인한다.</p>
  <a href={API+"group__CUDART__STREAM.html"}>cudaStreamWaitEvent로 다른 장치를 기다리는 규칙</a>
  </CitationBlock>
  </div>
<div id="paper-cuda-source">
  <CitationBlock type="code" citeKey={3} source="NVIDIA cuda-samples v13.0 · simpleMultiCopy" href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/simpleMultiCopy/simpleMultiCopy.cu">
  <p>슬롯 배열과 cycleDone을 따라 재사용 순서를 확인하고 커널의 입력에 7을 대입한다. 원문의 기본 입력과 출력은 0과 1이고 설명에서 쓴 값은 7과 8이다. SIMULATE_IO나 기본 스트림 설정을 바꾸면 호스트 버퍼의 사용 시점과 시간 측정 방법을 다시 살핀다.</p>
  </CitationBlock>
  </div>
<div id="paper-cuda-warp-sync">
  <CitationBlock type="paper" citeKey={4} source="CUDA Guide13.0.2 · Synchronization·Warp Functions" href={GUIDE+"#synchronization-functions"}>
  <p>7을 블록과 워프 안에서 각각 전달해 본다. __syncwarp가 보장하는 메모리 접근 순서와 셔플이나 투표가 전달하는 값을 구별한다. 참여 마스크와 스레드 종료, 분기 조건도 확인한다.</p>
  </CitationBlock>
  </div>
<div id="paper-cuda-memory-fence">
  <CitationBlock type="paper" citeKey={5} source="CUDA Guide13.0.2 · Memory Fence Functions" href={GUIDE+"#memory-fence-functions"}>
  <p>접근 순서, 상대의 도착, 다른 스레드에 값이 보이는지, 연산의 원자성은 별개의 조건이다. 펜스만으로 7을 전달할 때의 데이터 경쟁을 해결할 수 없다. 상대까지 포함하는 범위로 쓰기 완료를 알려야 한다.</p>
  </CitationBlock>
  </div>
<div id="paper-cuda-async-barrier">
  <CitationBlock type="paper" citeKey={6} source="CUDA Guide13.0.2 · Asynchronous Barrier와 PTX9.0 bar" href={GUIDE+"#asynchronous-barrier"}>
  <p>예상 도착 수가 2인 C++ 배리어와 64개 스레드가 참여하는 PTX 배리어를 구별한다. 도착을 알린 뒤 독립된 일을 하고 대기가 끝난 뒤 값을 읽을 때 회차 조건을 지킨다. 두 단계를 나눠도 항상 더 빠르지는 않다.</p>
  <a href={PTX}>PTX에서 값을 만들고 읽는 예제</a>
  </CitationBlock>
  </div>
<div id="paper-cuda-multi-gpu">
  <CitationBlock type="paper" citeKey={7} source="CUDA Guide13.0.2 · Multi-Device System" href={GUIDE+"#multi-device-system"}>
  <p>GPU 0의 8을 GPU 1로 보낼 때 커널 실행과 이벤트 기록, 경과 시간 계산, 다른 장치 대기에 각기 다른 규칙을 적용한다. P2P 접근 허용 방향과 데이터 복사 방향을 구별하고 실제 연결에 따라 지원 여부를 확인한다.</p>
  </CitationBlock>
  </div>
  </section>
<section id="review" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">22. 기다리는 위치를 바꾸면 어떤 결과가 나올까?</h2>
  <ShortExplainer spec={WAIT} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">먼저 필요한 결과가 언제 준비되는지 확인한다. 스트림 수를 정하기 전에 같은 버퍼에 값을 쓰고 읽는 순서와 마지막 사용, 재사용 시점을 이어 보자. 이 순서를 바탕으로 아래 조건이 달라질 때의 결과를 예상할 수 있다.</p>
</div>
  <ReviewPrompts questions={["두 묶음을 보내고 계산하고 가져오는 데 각각 2·5·2 ms가 든다면 왜 5 ms에 전체가 끝날 수 없을까? (7절)","B가 미기록 이벤트에 대기를 제출하고 나서 A가 기록하면 B가 A의 8을 안전하게 읽을 수 있을까? (11절)","GPU 1을 선택하면 GPU 0의 이벤트를 기다리는 호출도 모두 실패할까? (18절)" ]}/>
  </section>
{codeKey&&<CodeSidebar codeRefKey={codeKey} codeRef={codeRefs[codeKey]} onClose={()=>setCodeKey(null)} onNavigate={setCodeKey} codeRefs={codeRefs} fileTrees={fileTrees}/> }</div>}
