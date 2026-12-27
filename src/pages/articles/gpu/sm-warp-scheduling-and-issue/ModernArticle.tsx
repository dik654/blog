import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAP, DELAY, READY, STATE, SIX, PICK, DATA, CHECK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import LaneOccupancyViz from "./viz/LaneOccupancyViz";
import LatencyCoverViz from "./viz/LatencyCoverViz";
import LoadCapacityViz from "./viz/LoadCapacityViz";
import PlacementLimitViz from "./viz/PlacementLimitViz";
import ReadyWorkViz from "./viz/ReadyWorkViz";
import StallBranchViz from "./viz/StallBranchViz";
import SyncwarpMaskViz from "./viz/SyncwarpMaskViz";
export default function Article(){return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">1. 네 묶음이 모두 기다리면 명령을 내보낼 수 없다</h2>
  <ShortExplainer spec={GAP} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">계산 결과가 도착해야 그 값을 쓰는 다음 계산을 시작할 수 있다. 기다리는 사이에 다른 계산을 내보내면 장치가 계속 일한다. 그런데 모든 묶음이 같은 순간에 기다리면 어떻게 될까?</p>
<p className="leading-8">네 묶음이 번갈아 일하는 여섯 눈금을 따라가 보자. 배치된 묶음은 줄곧 네 개다. 그중 지금 명령을 낼 수 있는 묶음이 몇 개인지 세어 보면 장치가 쉬는 이유를 찾을 수 있다.</p>
  </div>
  </section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">2. 다음 명령을 고르려면 무엇이 필요할까?</h2>
  <NumericPath title="한 번의 선택" steps={[{label:"맡은 일",value:"여러 묶음의 다음 명령"},{label:"준비 확인",value:"입력 도착 · 받을 여유"},{label:"이번 선택",value:"명령 하나 또는 빈자리"}]}/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 장치가 여러 묶음을 맡아 다음에 실행할 명령을 고른다. 묶음마다 다음 명령이 무엇인지, 그 명령이 쓸 값이 도착했는지, 처리 장치가 명령을 받을 수 있는지 확인한다. 이 모형에서는 한 번에 명령 하나를 내보내거나 그 자리를 비워 둔다.</p>
<p className="leading-8">명령을 내보낸 뒤 계산을 마칠 때까지 시간이 걸린다. 앞서 보낸 계산이 진행되는 동안 다른 계산을 시작할 수 있다.</p>
  </div>
  </section>
<section id="case" data-teach-level="0" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">3. A의 첫 결과는 눈금 5에, B의 첫 결과는 10에 도착한다</h2>
  <ShortExplainer spec={DELAY} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 선택 장치가 A, B, C, D 네 묶음을 맡는다고 하자. 시간 눈금마다 명령 하나를 내보낼 수 있다. 네 묶음의 첫 명령은 모두 준비돼 있다. 각 묶음의 다음 계산에는 바로 앞 결과가 필요하다고 가정한다.</p>
<p className="leading-8">명령을 내보내는 일을 발행이라고 한다. A와 C, D의 계산 결과는 발행한 눈금에서 4만큼 뒤에 준비된다. B의 첫 명령은 값을 읽어 오므로 8만큼 뒤에 결과가 온다. 1에 시작한 A는 5에, 2에 시작한 B는 10에 다음 계산을 낼 수 있다. 4와 8은 예시로 정한 지연이다.</p>
<p className="leading-8">A, B, C, D, A 순서로 고른다고 하자. 이 순서는 설명을 위해 정했다. 실제 하드웨어의 우선순위는 가정하지 않는다. 여기서는 명령의 뜻을 파악하는 작업이 끝났고 처리 장치에도 여유가 있다고 가정한다. 앞 결과를 기다리는 시간만 살핀다.</p>
  </div>
  </section>
<section id="picture" data-teach-level="1" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">4. B의 읽기가 빨라지면 여섯째 눈금이 채워진다</h2>
  <ReadyWorkViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">처음 네 눈금에는 서로 다른 묶음을 한 번씩 고른다. 다섯째에는 첫 결과를 받은 A가 다시 명령을 낸다. 여섯째에는 네 묶음 중 어느 쪽도 필요한 값을 받지 못해 명령을 낼 수 없다.</p>
<p className="leading-8">그림은 매 눈금이 시작될 때의 상태를 보여 준다. B의 첫 읽기 지연을 8에서 4로 줄여 보자. B가 여섯째 눈금에 준비된다. 묶음은 여전히 네 개지만 이번에는 빈자리가 없다.</p>
  </div>
  </section>
<section id="why" data-teach-level="2" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">5. 입력값만 도착하면 바로 시작할 수 있을까?</h2>
  <ShortExplainer spec={READY} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 묶음이 기다리면 다른 묶음에서 준비된 명령을 고를 수 있다. 이때 앞선 계산의 결과를 어느 명령이 언제 쓸지 추적해야 한다. 그래야 값이 준비되기 전에 그 값을 읽는 계산을 시작하는 실수를 피한다.</p>
<p className="leading-8">값이 도착해도 다음 명령을 아직 해석하지 못했거나 처리 장치에 여유가 없으면 후보에 들지 못한다. 무엇을 기다리는지 알아야 작업을 더 배치하면 효과가 있을지 판단할 수 있다.</p>
  </div>
  </section>
<section id="names" data-teach-level="3" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">6. 배치된 워프 중 어떤 워프가 발행 후보일까?</h2>
  <ShortExplainer spec={STATE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  </div>
  <div className="my-6 overflow-x-auto rounded-xl border">
  <table className="w-full table-fixed text-left text-sm leading-7">
  <caption className="sr-only">앞에서 본 역할과 이름</caption>
  <tbody>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">명령을 함께 진행하는 작업 묶음</th>
  <td className="block break-words p-3 align-top sm:table-cell">NVIDIA GPU는 스레드 32개를 워프(warp) 하나로 묶는다. 그 안의 자리 하나가 레인(lane)이다. 조건에 따라 일부 레인만 현재 명령에 참여할 수 있다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">묶음을 맡는 구역</th>
  <td className="block break-words p-3 align-top sm:table-cell">SM은 스트리밍 멀티프로세서다. H100의 SM은 네 구역으로 나뉜다. 프로파일러에서는 이 하위 구역(subpartition)을 SMSP라고 표시한다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">명령을 고르는 장치</th>
  <td className="block break-words p-3 align-top sm:table-cell">워프 스케줄러(warp scheduler)가 자신이 맡은 워프에서 명령을 골라 내보낸다. 이 동작이 발행(issue)이다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">구역에 배치된 상태</th>
  <td className="block break-words p-3 align-top sm:table-cell">활성(active) 또는 상주(resident) 상태다. 여섯째 눈금에도 A, B, C, D는 모두 이 상태다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">발행 후보</th>
  <td className="block break-words p-3 align-top sm:table-cell">명령 해석을 마치고 필요한 값을 모두 받았으며 실행 장치에 여유가 있으면 발행 가능한 상태(eligible)가 된다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">실제로 선택된 워프</th>
  <td className="block break-words p-3 align-top sm:table-cell">명령을 내보낸 워프를 발행한 워프(issued warp)라고 한다. 준비됐지만 다른 워프가 뽑히면 미선택(not selected) 상태다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">앞 결과가 필요한 관계</th>
  <td className="block break-words p-3 align-top sm:table-cell">명령 사이의 이런 관계를 의존성(dependency)이라고 한다. 스코어보드(scoreboard)는 아직 준비되지 않은 결과를 추적한다. 앞 명령을 발행한 뒤 다음 명령이 쓸 값이 나올 때까지 걸리는 시간이 의존 지연이다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">명령을 보낼 기회와 실행 경로</th>
  <td className="block break-words p-3 align-top sm:table-cell">명령 하나를 낼 기회를 발행 슬롯(issue slot)이라고 한다. 고른 명령을 해당 실행 파이프라인으로 보내는 동작은 디스패치(dispatch)다. 이때 파이프라인이 명령을 받을 수 있어야 한다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">대기 사유에 나오는 장치 이름</th>
  <td className="block break-words p-3 align-top sm:table-cell">Nsight Compute는 L1과 텍스처 캐시를 L1TEX라고 부른다. 로컬, 전역, 표면(surface), 텍스처 연산이 이곳을 거친다. 메모리 입출력(memory input/output)을 줄인 MIO에는 특수 수학 명령과 동적 분기, 공유 메모리 명령 등이 포함된다.</td>
  </tr>
  </tbody>
  </table>
  </div>
  </section>
<section id="trace" data-teach-level="4" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">7. 여섯째 클록에서 가장 빠른 결과도 7에 온다</h2>
  <ShortExplainer spec={SIX} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">이제 눈금 하나를 클록(clock)이라고 하자. 클록 1에 발행한 A의 결과는 5에 온다. 클록 2의 B는 10에, 3의 C는 7에, 4의 D는 8에 다음 명령을 낼 수 있다.</p>
<p className="leading-8">클록 5에는 A가 두 번째 명령을 낸다. 이 결과는 9에 온다. 따라서 클록 6에 보면 다음 준비 시점은 A가 9, B가 10, C가 7, D가 8이다. 가장 이른 시점도 7이다. 활성 워프는 4개지만 발행 가능한 워프는 0개이고 실제로 명령을 낸 워프도 0개다.</p>
<p className="leading-8">여섯 번 중 다섯 번 명령을 내고 한 번은 쉬었다. B의 첫 읽기 지연만 4로 바꿔 보면 B가 2 + 4 = 6에 준비돼 마지막 자리를 채운다.</p>
  </div>
  </section>
<section id="sm-structure" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">8. H100 SXM5의 발행 상한은 어떻게 구할까?</h2>
  <PlacementLimitViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">CUDA 프로그램은 일을 그리드와 블록, 스레드로 나눈다. 블록 하나는 한 SM에서 실행된다. 블록 안의 스레드는 32개씩 워프로 묶인다. 어느 SM에 어떤 블록이 놓일지, 어느 워프가 먼저 명령을 낼지는 보장되지 않는다.</p>
<p className="leading-8">스레드 256개짜리 블록에는 워프가 8개 있다. 하드웨어가 이들을 스케줄러에 배정한다. 프로그램이 특정 하위 구역의 실행 순서나 여러 워프의 동시 진행에 의존해서는 안 된다. 앞의 A, B, C, D는 배치가 끝난 뒤 한 스케줄러가 맡은 워프 네 개다.</p>
<p className="leading-8">H100의 SM마다 워프 스케줄러가 네 개 있다. 한 스케줄러가 매 클록 워프 명령 하나를 낸다고 보면 SM 하나가 낼 수 있는 명령은 클록당 최대 네 개다. NVIDIA가 공개한 H100 SXM5에는 SM이 132개 있으므로 상한은 클록당 132 × 4 = 528개다.</p>
<p className="leading-8">모든 SM의 스케줄러마다 준비된 명령이 충분하고 명령 종류와 실행 장치도 이 속도를 허용해야 상한에 닿는다. 명령마다 참여하는 레인 수와 연산 수가 달라서 이 수치만으로 FP32 연산 처리량을 구할 수 없다.</p>
  </div>
  <SourceApplication source="CUDA C++ Programming Guide · CC 9.0 Architecture" excerpt="4 warp schedulers" application="앞의 시간표에서 명령을 고르는 장치는 네 스케줄러 중 하나다. 네 구역이 모두 클록마다 하나씩 내보낼 때 SM당 최대 네 개를 발행한다."/>
  </section>
<section id="issue-scoreboard" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">9. 클록 5에는 후보 하나가 있고 6에는 없다</h2>
  <ShortExplainer spec={PICK} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">Nsight Compute의 발행 후보에는 조건이 세 가지다. 다음 명령을 해석했고, 필요한 입력이 모두 준비됐으며, 실행 장치가 그 명령을 받을 수 있어야 한다. 스코어보드에서 대기 표시가 지워져도 다른 두 조건을 확인해야 한다.</p>
<p className="leading-8">클록 6에는 명령 해석이 끝났고 실행 장치에도 여유가 있다고 가정했다. 그러나 A, B, C, D가 쓸 결과는 각각 9, 10, 7, 8에 도착한다. 어느 워프도 입력 조건을 만족하지 못해 이 클록에는 명령을 내보낼 수 없다.</p>
<p className="leading-8">클록 5에는 A만 입력을 받았다. 나머지 두 조건도 갖춘 A가 후보가 되고 B, C, D는 기다린다. 활성 워프 4개 중 준비된 워프가 하나만 있어도 이번 발행은 가능하다.</p>
  </div>
  <SourceApplication source="Nsight Compute Profiling Guide · SM / warp state" excerpt="a decoded instruction, all input dependencies resolved, and for the function unit to be available" application="클록 6에는 네 워프가 모두 입력을 기다린다. B의 첫 지연을 4로 바꾸면 B가 클록 6에 세 조건을 모두 만족한다."/>
  <AlgorithmBlock title="후보를 모아 명령 하나를 고르는 의사코드" input={["배치된 워프와 각 워프의 다음 명령", "기다리는 입력값과 명령 해석 여부, 실행 장치의 여유"]} steps={[{code:"eligible = { w : decoded(w) && inputs_ready(w) && pipe_available(w) }",note:"세 조건을 함께 확인하는 학습 모형이다. 실제 하드웨어의 스코어보드 구현은 생략했다."},{code:"if eligible is empty: leave this issue slot unused",note:"클록 6에는 네 워프가 모두 입력을 기다린다."},{code:"w = select(eligible); issue_and_dispatch(w.next)",note:"선택 정책은 정하지 않는다. 발행과 완료 시점은 다르다."},{code:"record pending result; clear dependency when ready",note:"결과가 도착하면 그 값을 쓸 명령이 나머지 두 조건도 만족하는지 다시 확인한다."}]} output="이번 클록에 발행한 워프 명령 하나 또는 빈 발행 슬롯"/>
  </section>
<section id="profiler-states" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">10. 준비됐어도 다른 워프가 뽑힐 수 있다</h2>
  <StallBranchViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">프로파일러의 not selected는 준비됐지만 다른 워프가 선택됐다는 뜻이다. 클록 1에 A가 뽑혔을 때 B, C, D가 여기에 해당한다. 세 워프 모두 입력은 이미 갖췄다.</p>
<p className="leading-8">long scoreboard는 L1TEX를 거치는 로컬, 전역, 표면, 텍스처 연산의 결과를 기다리는 상태다. 표본은 그 결과를 읽어야 하는 명령에 잡힐 수 있다. 비율만으로 특정 읽기에 몇 클록이 걸렸는지나 HBM 자체의 지연을 알 수는 없다.</p>
<p className="leading-8">short scoreboard는 L1TEX를 거치지 않는 MIO 연산의 결과를 기다리는 상태다. 공유 메모리가 흔한 원인이며 특수 수학 명령이나 동적 분기 등도 포함될 수 있다. wait는 지연이 고정된 실행 명령의 결과와 관련된다. 각 지표의 정의는 대상 장치와 도구에서 확인한다.</p>
<p className="leading-8">math pipe throttle은 해당 연산 파이프라인에 자리가 나기를 기다리는 상태다. 모든 입력이 와도 한 경로에 일이 몰리면 발행이 막힐 수 있다. 이 지표로 발행 뒤 대기열의 길이를 알 수는 없다. 동기화 지점에서 기다리거나 명령을 가져오지 못한 경우도 따로 구별한다.</p>
  </div>
  <ProgressiveDetail title="미선택 비율이 높거나 발행 후보가 적으면 무엇부터 살필까?" preview="표본의 분모와 발행 슬롯 사용률을 확인한 뒤 입력 대기와 실행 경로의 병목을 나눠 살핀다.">
  <p className="leading-8">미선택 비율이 높으면 준비된 후보가 여러 개일 수 있다. 그래도 모든 구간에 워프가 충분하다거나 수를 바꿔 봐야 효과가 없다고 단정하기는 어렵다. 같은 구간의 발행 사용률과 자원 점유, 캐시 지역성을 비교한다.</p>
<p className="leading-8">워프 16개가 머무는데 발행 후보가 평균 한 개 미만이라고 해서 모든 워프가 같은 읽기 결과를 기다린다고 볼 수는 없다. 입력과 동기화 대기, 명령 공급과 실행 경로의 여유를 구별한다. 확인한 원인에 맞춰 캐시와 메모리 요청 묶기, 독립 연산을 살핀다.</p>
<p className="leading-8">실행 경로가 이미 최대 처리량에 도달했다면 워프를 더 배치해도 그 폭은 그대로다. 쉬는 구간이 남는다면 독립 작업을 추가해 일부 대기를 숨길 수 있다. 한 가지 대기 사유의 비율을 시간 단축 비율로 옮겨 쓸 수는 없다.</p>
  </ProgressiveDetail>
  </section>
<section id="latency-hiding" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">11. 네 워프가 번갈아 명령을 내면 지연 4클록을 가릴 수 있다</h2>
  <LatencyCoverViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">각 워프가 다음 명령에 필요한 결과를 4클록 뒤에 받고 한 스케줄러가 매 클록 명령 하나를 낸다고 하자. A, B, C, D를 돌아가며 고르면 A가 다시 준비될 때까지 빈자리를 채울 수 있다. 클록마다 후보가 하나씩만 있어도 이 패턴이 이어진다.</p>
<p className="leading-8">CUDA C++ 안내서가 설명하는 4클록은 연산 능력 등급(CC) 7.x에서 대부분의 산술 명령이 보이는 전형적인 지연이다. 스케줄러가 네 개인 SM에서 워프마다 의존 관계로 이어진 명령이 한 줄씩이면 최대 처리량을 내려면 활성 워프가 4 × 4 = 16개 필요하다. 이 수치를 H100의 모든 명령에서 측정한 시간으로 쓸 수는 없다.</p>
<p className="leading-8">
            안정적인 흐름에서 진행 중인 일의 평균 개수는 도착부터 완료까지의 평균 시간에 처리 속도를 곱한 값이다. 이를 리틀의 법칙(Little’s law)이라고 한다. 워프 네 개가 독립된 일 하나씩을 맡는 방법은 스레드 수준 병렬성(TLP)을, 워프 두 개가 독립된 일 두 개씩을 맡는 방법은 명령 수준 병렬성(ILP)을 활용한다.
          </p>
<p className="leading-8">이 하한은 독립적으로 진행할 일을 담아 둘 워프가 몇 개 필요한지 뜻한다. 매 순간 발행 가능한 워프 수와는 다르다. B의 첫 명령이 8클록을 기다렸을 때처럼 지연이 달라지면 같은 네 워프를 배치해도 빈자리가 생긴다.</p>
  </div>
  <ExplainedFormula question="지연 L 동안 발행을 이어 가려면 독립적인 일이 얼마나 필요할까?" idea="평균 지연에 발행률을 곱해 진행 중인 일의 평균 개수를 구한다. 이를 워프 하나가 독립적으로 유지할 수 있는 일의 수로 나눠 워프 수의 하한을 구한다." formula={String.raw`\begin{aligned}\bar I&=Lr\\W_{\rm res}&\ge\left\lceil\bar I/P\right\rceil\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\bar I&=Lr\\W_{\rm res}&\ge\left\lceil\bar I/P\right\rceil\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}\bar I&=\underbrace{L}_{\text{지연}}\;\underbrace{r}_{\text{발행률}}\\W_{\rm res}&\ge\underbrace{\left\lceil\bar I/P\right\rceil}_{\text{독립 일로 나누고 올림}}\end{aligned}`} operations={[{expression:"Lr",annotation:["클록으로 잰 지연에 클록당 워프 명령 수를 곱한다."]},{expression:"\\lceil\\bar I/P\\rceil",annotation:["워프당 독립적으로 유지할 수 있는 명령 수 P로 나누고 올림한다."]}]} terms={[{symbol:"L",name:"평균 의존 지연",description:"발행부터 해당 결과가 준비되기까지 걸린 평균 클록 수다."},{symbol:"r",name:"목표 평균 발행률",description:"스케줄러 하나가 클록마다 워프 명령 하나를 낸다고 가정한다."},{symbol:"P",name:"워프당 독립 명령 수",description:"앞선 결과를 기다리지 않고 겹쳐 둘 수 있는 명령 수다."},{symbol:"Wres",name:"배치할 워프 수",description:"독립적인 일을 제공하려고 배치한 워프 수다. 매 순간의 발행 후보 수와 구별한다."}]} assumptions={["평균 흐름이 안정돼 있고 같은 단위로 명령을 센다고 가정한다.","실행 파이프라인과 대역폭, 요청 대기열과 레지스터가 필요한 병렬 실행을 허용해야 한다.","작업을 채우고 비우는 시작과 끝, 지연의 변화와 명령 배치는 따로 살핀다."]} interpretation="L = 4이고 r = 1이면 평균 네 개의 일이 진행 중이어야 한다. P = 1이면 워프 네 개, P = 2이면 두 개가 하한이다. 이만큼 배치해도 매번 발행에 성공한다는 보장은 없다."/>
  </section>
<section id="memory-and-bubbles" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">12. 읽기 지연이 500클록이면 진행 중인 요청은 몇 개여야 할까?</h2>
  <LoadCapacityViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">읽기 지연이 500클록이고 클록당 워프의 읽기 명령 하나를 발행한다고 가정하자. 평균 500개 요청이 진행 중이어야 한다. 워프를 16개만 배치한다면 워프당 독립 요청은 평균 500 ÷ 16 = 31.25개다. 각 워프에 같은 수의 자리를 정수로 마련하면 32자리씩 필요하다. 매 순간 모든 워프가 32개씩 요청해야 한다는 뜻은 아니다.</p>
<p className="leading-8">
            여기서 요청 하나는 워프의 읽기 명령 하나다. 레인별 주소나 메모리 섹터를 500개 세는 것이 아니다. 독립적인 메모리 요청을 겹치는 방법을 메모리 수준 병렬성(MLP)이라고 한다. 실제 하드웨어 대기열에 500개를 넣을 수 있는지는 따로 확인해야 한다.
          </p>
<p className="leading-8">요청 대기열, 대역폭, 캐시와 레지스터, 실제 명령 순서가 이만큼 겹쳐 처리하는 일을 허용해야 한다. 반복문을 펼쳐 MLP를 늘리다가 레지스터 사용량이 늘어 함께 머무는 워프가 줄 수도 있다. 요청하는 바이트 수를 줄이거나 캐시에서 더 빨리 가져오는 방법도 비교한다.</p>
<p className="leading-8">후보가 없어 발행 슬롯이 비는 현상을 여기서는 발행 파이프라인의 빈자리(issue pipeline bubble)라고 부른다. 슬롯 하나인 모형에서 1,000클록 중 600번 발행했다면 사용률은 60%, 빈 비율은 40%다. 실측에서는 발행하지 않은 모든 경우가 후보 없음(No Eligible)에 해당하는지 지표의 분모와 원인을 확인한다.</p>
<p className="leading-8">앞에서 살핀 여섯 클록의 빈 비율은 1/6이다. 이 짧은 시간표의 결과를 커널 전체 평균으로 쓸 수 없다. 분산 추론 파이프라인의 한 단계가 쉬는 시간과도 단위가 다르다.</p>
  </div>
  </section>
<section id="divergence" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">13. 명령을 계속 내도 레인의 절반이 쉴 수 있다</h2>
  <LaneOccupancyViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">명령을 내보냈다고 모든 레인이 일을 하는 것은 아니다. 조건에 따라 한 워프의 레인이 서로 다른 경로로 갈라지는 현상을 분기 발산(divergence)이라고 한다. 각 경로의 명령에는 일부 레인만 참여할 수 있다.</p>
<p className="leading-8">분기와 다시 합류하는 명령은 빼고 계산해 보자. 레인 16개가 명령 10개인 A 경로를, 나머지 16개가 명령 10개인 B 경로를 간다고 가정한다. 두 경로에 슬롯 20개를 쓴다. 레인별로 수행한 명령은 160 + 160 = 320개로 가능한 32 × 20 = 640자리의 50%다.</p>
<p className="leading-8">레인 하나가 명령 30개인 예외 경로로 가고 나머지 31개가 명령 10개인 경로로 가면 슬롯 40개를 쓴다. 레인별 유효 명령은 30 + 310 = 340개다. 이용률은 340 ÷ 1,280 = 26.5625%다. 모두 명령 10개인 경로를 갈 때보다 슬롯을 네 배 썼어도 실행 시간까지 네 배라고 단정할 수 없다.</p>
<p className="leading-8">후보가 없는 때와 달리 여기서는 명령을 발행하면서 경로마다 참여 마스크를 바꾼다. 컴파일러가 짧은 분기를 없애고 조건에 맞는 경우만 명령이 효과를 내도록 바꾸거나(predication) 경로를 최적화하기도 한다. 소스의 if 개수만으로 실제 기계어 명령 수를 알 수 없다.</p>
  </div>
  <ProgressiveDetail title="같은 경로를 따르는 입력끼리 모으면 항상 빠를까?" preview="워프 안에서 경로가 덜 갈려도 주소가 흩어지거나 분류 비용이 늘 수 있다.">
  <p className="leading-8">조건을 threadIdx / warpSize처럼 워프 경계에 맞추면 한 워프의 스레드들이 같은 쪽을 택한다. 해당 조건에서 갈림을 피할 수 있어도 다른 데이터에 따라 달라지는 분기까지 사라지지는 않는다.</p>
<p className="leading-8">같은 경로를 따르는 입력끼리 모으는 일과 연속된 주소의 요청을 묶는 일(coalescing)은 목표가 다르다. 분류 때문에 주소가 흩어지거나 일의 균형이 깨질 수 있다. 분류와 재배치에 드는 비용까지 넣어 전체 실행 시간을 비교한다.</p>
  </ProgressiveDetail>
  </section>
<section id="thread-scheduling" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">14. 레인마다 따로 진행해도 동기화는 필요하다</h2>
  <SyncwarpMaskViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            Volta부터 독립 스레드 스케줄링(independent thread scheduling)은 각 스레드의 프로그램 카운터와 호출 스택을 따로 관리한다. 갈라진 경로를 더 유연하게 실행할 수 있지만 스핀록의 교착이나 잘못된 통신 문제까지 자동으로 사라지지는 않는다.
          </p>
<p className="leading-8">필요한 값을 쓰기 전에 읽거나, 일부 참여자가 도달하지 못하는 지점에서 기다리면 문제가 생긴다. 같은 워프라는 이유로 매번 같은 지점에 함께 도착한다고 가정할 수 없다.</p>
<p className="leading-8">__syncwarp(mask)는 지정한 참여 스레드가 서로 기다리고 메모리 접근 순서를 지키도록 한다. 호출한 스레드 자신의 비트가 마스크에 있어야 한다. 마스크에 포함됐고 아직 끝나지 않은 스레드는 모두 같은 마스크로 대응하는 호출을 실행해야 한다. 임의의 마스크로 빠진 참여자를 대신할 수 없다.</p>
<p className="leading-8">레인끼리 값을 교환하는 셔플이나 조건을 모으는 투표의 *_sync 연산에도 참여 마스크와 대응 호출 규칙이 있다. 각 연산의 규칙에 맞게 데이터를 주고받고 동기화해야 한다. 임의의 위치에 __syncwarp 하나를 더해도 이후 모든 경로의 안전이 보장되지는 않는다.</p>
  </div>
  <ProgressiveDetail title="기존 워프 동기화 코드를 왜 다시 확인할까?" preview="독립적으로 진행할 수 있는 스레드들이 같은 보조로 움직인다고 가정할 수 없다.">
  <p className="leading-8">워프 안에서 값을 교환하는 코드는 어느 스레드가 무엇을 쓴 뒤 언제 다른 스레드가 읽는지 확인한다. __syncwarp가 보장하는 메모리 순서는 참여자 사이에만 적용된다. 블록 전체나 다른 블록까지 적용되지는 않는다.</p>
<p className="leading-8">CC 6.x 이하를 대상으로 할 때는 마스크의 참여 스레드가 같은 지점에 모여 __syncwarp를 실행하고 마스크를 합친 값도 활성 마스크와 일치해야 한다. 세대별 문서의 조건을 확인한다. 앞의 슬롯 계산은 레인이 따로 진행해도 각 경로의 일을 수행하는 데 드는 비용을 보여 준다. 실제 스케줄러의 선택 정책은 모형에 넣지 않았다.</p>
  </ProgressiveDetail>
  </section>
<section id="evidence" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">15. 여섯 클록의 시간표에서 어떤 값이 가정일까?</h2>
  <ShortExplainer spec={DATA} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">워프 네 개의 시간표와 읽기 지연 8클록, 500클록은 설명을 위해 정했다. 실제 하드웨어 코드나 GPU의 실행 기록에서 가져온 수치가 아니다. 실행 단위와 발행 후보의 조건, 동기화 규칙과 측정 지표의 뜻은 공식 문서와 대조한다.</p>
<p className="leading-8">산술 지연 4클록과 활성 워프 16개는 CC 7.x와 최대 처리량이라는 조건에서 나온다. H100 SXM5의 SM 132개와 SM당 스케줄러 네 개는 별도의 제품 자료에서 확인한 값이다. 서로 다른 근거를 하나의 측정 결과로 섞지 않는다.</p>
  </div>
  <div id="paper-cuda-simt-multithreading" className="scroll-mt-20">
  <CitationBlock source="CUDA C++ Programming Guide 12.8.1 · SIMT, Hardware Multithreading, Multiprocessor Level" citeKey={1} href="https://docs.nvidia.com/cuda/archive/12.8.1/cuda-c-programming-guide/index.html">스레드 32개짜리 워프와 의존 지연, CC 7.x의 4클록과 활성 워프 16개 조건, 분기와 참여 마스크 규칙을 확인한다. 앞의 여섯 클록은 설명을 위한 가정이다.</CitationBlock>
  </div>
  <div id="paper-nsight-compute-scheduler" className="scroll-mt-20">
  <CitationBlock source="Nsight Compute Profiling Guide · SM, Scheduler Statistics, Warp Stall Reasons" citeKey={2} href="https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html">발행 후보가 되기 위한 세 조건과 대기, 미선택의 뜻을 2026년 10월 4일 확인했다. 결과를 기다리는 명령에서 잡힌 표본만으로 전체 실행 시간의 원인을 단정할 수 없다.</CitationBlock>
  </div>
  <div id="paper-hopper-sm-diagram" className="scroll-mt-20">
  <CitationBlock source="NVIDIA Hopper Architecture In-Depth · H100 SXM5와 SM 구성" citeKey={3} href="https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/">H100 SXM5의 SM 132개와 SM당 스케줄러 네 개로 클록당 워프 명령 528개라는 상한을 계산했다. 다른 모델이나 세대에 공통인 값도, 실제 커널의 처리량도 아니다.</CitationBlock>
  </div>
  </section>
<section id="limits" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">16. 빈자리를 채운 뒤에는 실제로 끝낸 일을 잰다</h2>
  <ShortExplainer spec={CHECK} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">여섯째 클록에는 네 워프가 모두 다음 명령에 쓸 값을 기다렸다. B의 읽기 결과가 일찍 오면 워프를 더 배치하지 않고도 그 자리를 채울 수 있다.</p>
<p className="leading-8">실제 커널에서는 발행 후보 수와 발행률, 활성 레인, 자원 점유와 메모리, 실행 파이프라인을 함께 살핀다. 워프를 더 배치하거나 의존 관계를 줄였을 때 전체 시간이 줄었는지 같은 조건에서 비교한다.</p>
  </div>
  <p className="leading-8">저장 공간이 동시 배치 수를 얼마나 제한하는지는 <Link className="text-sky-700 underline" to="/cs/gpu/cuda-register-pressure#residency">레지스터와 동시 배치 글</Link>에서, 데이터 이동량과 연산 수에 따른 상한은 <Link className="text-sky-700 underline" to="/cs/gpu/gpu-memory-hierarchy-and-roofline">메모리 계층과 루프라인 글</Link>에서 계산한다. <Link className="text-sky-700 underline" to="/cs/gpu/amd-gpu-execution-and-hip#names">AMD의 웨이브프런트와 CU</Link>는 그 구조의 실행 단위에 맞춰 비교한다.</p>
  <ReviewPrompts questions={["B의 첫 읽기 지연이 8에서 4로 줄면 클록 6의 활성 워프와 발행 후보, 실제 발행 워프 수는 어떻게 달라질까? (7절과 9절)","지연이 4이고 발행률이 1인 모형에서 워프 네 개가 필요해도 매 순간 후보 네 개가 필요하지는 않은 이유는 무엇일까? (11절)","레인 하나가 명령 30개, 나머지 31개가 명령 10개인 경로를 실행하면 발행 슬롯 수와 레인 이용률은 얼마일까? 시간도 같은 배율로 늘어날까? (13절)"]}/>
  </section>
</div>;}
