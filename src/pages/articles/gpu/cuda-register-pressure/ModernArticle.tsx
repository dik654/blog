import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPACE, KEEP, API, TEST, CPU, CHECK } from "./viz/sectionHeads.shorts";
import { useState } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton } from "@/components/code";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import AllocationPackingViz, { RegisterOccupancyCurve } from "./viz/AllocationPackingViz";
import TailOccupancyViz from "./viz/TailOccupancyViz";
import ReservationRoundingViz from "./viz/ReservationRoundingViz";
import ExecutionNestingViz from "./viz/ExecutionNestingViz";
import ZoneRemainderViz from "./viz/ZoneRemainderViz";
import ValueReuseViz from "./viz/ValueReuseViz";
import OccupancyStatesViz from "./viz/OccupancyStatesViz";
import TimeAverageViz from "./viz/TimeAverageViz";
import SlotVsWarpDenominatorViz from "./viz/SlotVsWarpDenominatorViz";
import SpillHierarchyViz from "./viz/SpillHierarchyViz";
import SharedSpillBranchViz from "./viz/SharedSpillBranchViz";
import { codeRefs, fileTrees } from "./codeRefs";
const PRACTICES="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-best-practices-guide/index.html#calculating-occupancy";
const GUIDE="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-programming-guide/index.html";
const PTX="https://docs.nvidia.com/cuda/archive/13.0.2/parallel-thread-execution/index.html#pragma-strings-enable-smem-spilling";
const NCU="https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html#sections-and-rules";
export default function Article(){const [codeKey,setCodeKey]=useState<string|null>(null);return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">1. 값을 더 오래 보관하면 왜 함께 일할 자리가 줄어들까?</h2>
  <ShortExplainer spec={SPACE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">중간 계산값을 가까이 두면 다시 가져올 일이 줄어든다. 여러 사람이 한꺼번에 일하려면 각자의 중간값을 모두 담을 공간이 필요하다. 한 사람이 공간을 많이 쓰면 다른 사람이 들어올 자리가 부족할 수 있다.</p>
<p className="leading-8">
            GPU도 비슷한 선택을 한다. 먼저 한 작업에 필요한 저장 칸을 세고 동시에 배치할 수 있는 작업 수를 구한다. 그다음 실제로 더 빨라졌는지 따로 확인한다.
          </p>
</div>
  </section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">2. 묶음 하나에 필요한 저장 공간부터 센다</h2>
  <NumericPath title="몇 묶음을 함께 놓을 수 있을까?" steps={[{label:"필요한 칸",value:"한 사람이 보관할 값"},{label:"예약할 칸",value:"배정 단위로 올림"},{label:"배치할 수",value:"통째로 들어가는 묶음 수"}]}/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            한 사람이 보관해야 할 값의 수와 함께 움직이는 사람 수, 장치의 전체 저장 공간을 안다고 하자. 한 묶음에 얼마만큼의 공간을 예약해야 하는지 계산한 뒤 그 묶음이 통째로 몇 개 들어가는지 센다.
          </p>
<p className="leading-8">
            이 계산에서 나오는 값은 함께 배치할 수 있는 일의 상한이다. 필요한 공간을 모두 확보해도 값이 도착하기를 기다릴 수 있어서 끝내는 데 걸릴 시간은 아직 알 수 없다.
          </p>
</div>
  </section>
<section id="case" data-teach-level="0" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">3. 한 사람당 37칸인데 32명에게 왜 1,280칸을 줄까?</h2>
  <ReservationRoundingViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 작업장에 저장 칸이 65,536개 있고 한 사람이 37칸씩 쓴다고 하자. 32명에게 필요한 칸은 37 × 32 = 1,184개다. 256칸씩 배정하므로 4묶음으로는 부족하다. 5묶음, 곧 1,280칸을 예약하면 96칸이 남는다.</p>
<p className="leading-8">
            128명씩 묶으면 32명 단위가 네 개이고 320명씩 묶으면 열 개다. 함께 움직일 한 묶음을 쪼개 빈 공간에 넣을 수는 없다. 공식 문서의 계산 사례에서 가져온 숫자다. 실제 프로그램의 속도는 따로 재야 한다. 대상 장치와 원문은 8절에서 확인한다.
          </p>
</div>
  </section>
<section id="picture" data-teach-level="1" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">4. 48자리에 4개씩 놓으면 12묶음, 10개씩 놓으면 4묶음이다</h2>
  <AllocationPackingViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">이 작업장에는 네 구역이 있다. 한 구역의 16,384칸을 1,280칸씩 나누면 12자리까지 나온다. 한 자리에 32명씩 들어간다. 구역이 네 곳이니 모두 48자리다.</p>
<p className="leading-8">네 자리씩 쓰는 일은 12묶음을 놓을 수 있다. 열 자리씩 써야 하는 일은 네 묶음을 놓고 나면 여덟 자리만 남는다. 다음 열 자리 묶음은 통째로 들어갈 수 없어서 여덟 자리가 빈다. 그림의 마지막 장면에서는 한 사람이 쓰는 칸 수를 늘려 비교한다.</p>
</div>
  </section>
<section id="why" data-teach-level="2" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">5. 기다리는 동안에도 계산하던 값을 보관해야 한다</h2>
  <ShortExplainer spec={KEEP} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 사람이 계산 결과를 기다리는 사이에 다른 사람의 일을 진행하려면 두 사람의 중간값을 모두 보관해야 한다. 기다리는 사람의 저장 칸을 바로 다른 사람에게 주면 나중에 돌아와 계산을 이어 갈 수 없다.</p>
<p className="leading-8">한 묶음은 공간을 나눠 쓰고 서로 기다리는 규칙도 함께 지킨다. 그래서 빈자리를 더한 수만으로는 배치 여부를 정할 수 없다. 온전한 묶음 하나를 함께 놓을 수 있는지 확인해야 한다. 이제 이 저장 칸과 작업 묶음을 GPU의 용어로 살펴보자.</p>
</div>
  </section>
<section id="names" data-teach-level="3" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">6. 스레드의 값을 레지스터에 보관한다</h2>
  <ExecutionNestingViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">계산을 따라가는 최소 작업 단위를 스레드(thread)라고 한다. NVIDIA GPU는 스레드 32개를 워프(warp)로 묶는다. 여러 워프가 모인 블록(block)을 한 SM에 배치한다. SM은 스레드의 작업을 실행하고 저장 공간을 제공하는 작업장에 해당한다.</p>
<p className="leading-8">
            한 스레드가 값을 가까이 두는 32비트 저장 칸을 레지스터(register), SM에 있는 레지스터 전체를 레지스터 파일(register file)이라고 한다. 값을 만들고 나서 마지막으로 쓸 때까지 보존해야 하는 기간은 생존 구간(live range)이다.
          </p>
</div>
  <TermBreakdown title="GPU의 실행 단위와 저장 공간" items={[
{term:"스레드와 워프, 블록과 SM",description:"한 사람, 32명 묶음, 함께 배치할 일, 작업장에 각각 대응하는 NVIDIA GPU의 실행 단위다.",example:"128스레드 블록은 워프 네 개로 이뤄지며 같은 SM에 놓인다.",boundary:"워프 크기 32와 배치 규칙을 AMD의 다른 세대에 그대로 적용할 수 없다."},
{term:"레지스터와 레지스터 파일",description:"계산값을 담는 32비트 칸이 레지스터이고 SM의 전체 레지스터가 레지스터 파일이다.",example:"64비트 실수인 double을 레지스터에 둘 때는 표현에 최소 두 칸이 필요하다.",boundary:"소스의 변수 하나와 물리 레지스터 하나가 항상 짝을 이루지는 않는다."},
{term:"생존 구간과 레지스터 압력",description:"생존 구간이 겹칠 때 필요한 레지스터 수가 늘어나는 현상을 레지스터 압력(register pressure)이라고 한다.",example:"일찍 만든 값을 나중에 쓰기 전에 다른 중간값이 생기면 둘을 함께 보관해야 한다.",boundary:"실제 배정량에는 최적화와 주소 계산, 대상 장치의 제약도 영향을 준다."}]}/>
  <ContentBoundary article="cuda-register-pressure"/>
  </section>
<section id="trace" data-teach-level="4" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">7. 스레드당 37개를 쓸 때 블록 크기만 바꿔 본다</h2>
  <NumericPath title="스레드당 37개를 쓰는 128스레드 블록" steps={[{label:"워프당 예약",value:"1,184개에서 1,280개로"},{label:"네 구역",value:"12 × 4 = 48워프"},{label:"블록 배치",value:"12 × 4 / 64 = 75%"}]}/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 스레드가 레지스터 37개를 쓰면 워프 하나에 1,184개가 필요하다. 256개 단위로 1,280개를 예약한다. 네 구역에 각각 12워프가 들어가므로 레지스터만 고려하면 최대 48워프가 들어간다.</p>
<p className="leading-8">128스레드 블록은 4워프다. 48 ÷ 4 = 12블록을 넣으면 총 48워프가 배치된다. 이 장치의 최대치인 64워프로 나누면 75%다. 320스레드 블록은 10워프라 4블록, 곧 40워프만 놓을 수 있다. 40 ÷ 64 = 62.5%다. 공식 문서는 이를 반올림해 63%로 적었다.</p>
<p className="leading-8">레지스터 수를 줄이지 않아도 블록 크기를 바꾸면 배치 비율이 달라진다. 75%와 62.5%는 배치할 수 있는 비율이다. 어느 쪽이 더 빨리 끝나는지는 시간을 재 봐야 알 수 있다.</p>
</div>
  </section>
<section id="register-file" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">8. 레지스터 배정 단위와 다른 자원의 한도를 적용한다</h2>
  <ZoneRemainderViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">여기서 계산한 장치의 연산 능력 등급(CC)은 7.0이다. CUDA 모범 사례 가이드 13.0.2의 11.1.1절은 32비트 레지스터 65,536개, 워프당 256개인 배정 단위와 스레드당 37개를 쓰는 128·320스레드 예를 든다. 65,536 × 4바이트는 262,144바이트, 곧 256 KiB다. 다음 식은 이 사례에서 레지스터가 만드는 제약을 나타낸다.</p>
<p className="leading-8">한 스레드에서 쓸 수 있는 최대 255개와 SM 전체의 65,536개는 적용 범위가 다르다. 한 스레드가 상한보다 적게 써도 블록 전체가 들어가지 못할 수 있다. 모든 GPU에서 최대치가 64워프인 것도 아니다. 대상 GPU의 속성과 컴파일한 함수의 사용량을 확인한다.</p>
</div>
  <SourceApplication source="CUDA Best Practices13.0.2 §11.1.1" excerpt="rounded up to the nearest 256 registers per warp" application="37 × 32 = 1,184를 256의 배수인 1,280으로 올린다. 128스레드 블록 12개는 48워프라 75%이고 320스레드 블록 4개는 40워프라 62.5%다."/>
<ExplainedFormula question="배정 단위에 맞춰 예약하면 몇 블록까지 놓을 수 있을까?" idea="워프 하나의 예약량을 올림해 구한 뒤 구역별로 몇 워프가 들어가는지 내림해 센다. 네 구역의 합을 블록당 워프 수로 나눠 온전히 들어가는 블록만 센다." formula={String.raw`\begin{aligned}A&=256\lceil32R/256\rceil\\W_R&=4\lfloor16384/A\rfloor\\B_R&=\lfloor W_R/\lceil T/32\rceil\rfloor\end{aligned}`} mobileFormula={String.raw`\begin{aligned}A&=256\lceil32R/256\rceil\\W_R&=4\lfloor16384/A\rfloor\\B_R&=\lfloor W_R/\lceil T/32\rceil\rfloor\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}A&=\underbrace{256\lceil32R/256\rceil}_{\text{워프 예약량 올림}}\\[3pt]W_R&=\underbrace{4\lfloor16384/A\rfloor}_{\text{네 구역별 수용량 합}}\\[3pt]B_R&=\underbrace{\lfloor W_R/\lceil T/32\rceil\rfloor}_{\text{온전한 블록 수}}\end{aligned}`} operations={[{expression:String.raw`256\lceil32R/256\rceil`,annotation:["32개 스레드의 수요를","256개 단위로 올린다."]},{expression:String.raw`4\lfloor16384/A\rfloor`,annotation:["한 구역에서 내림한 뒤","네 구역을 더한다."]},{expression:String.raw`\lfloor W_R/\lceil T/32\rceil\rfloor`,annotation:["블록당 워프 수로 나눠","온전한 묶음만 센다."]}]} terms={[{symbol:"R",name:"스레드당 레지스터 수",description:"이 예에서는 37개다. 변수 개수로 추정하지 말고 컴파일러가 보고한 배정량을 넣는다."},{symbol:"A",name:"워프당 예약량",description:"256개 단위로 올린 32비트 저장 칸 수다."},{symbol:"W_R",name:"워프 수 상한",description:"레지스터만 보고 구한 워프 수의 상한이다. 블록을 통째로 놓으면 실제 수는 더 작을 수 있다."},{symbol:"T",name:"블록당 스레드 수",description:"이 예에서는 128 또는 320이다."},{symbol:"B_R",name:"블록 수 상한",description:"레지스터만 고려한 상한이다. 다른 자원이 부족하면 더 낮아질 수 있다."}]} assumptions={["연산 능력 등급 7.0에서 구역 네 곳에 256개씩 배정하는 모형을 쓴다.","블록과 스레드 수의 최댓값, 블록당 레지스터 수와 공유 메모리 등 나머지 실행 조건은 따로 확인한다."]} interpretation="37개를 쓰면 A는 1,280이고 W_R은 48이다. T가 128이면 B_R은 12, 320이면 4다. 실제 GPU에서 점유율 API가 계산하는 모든 조건을 포함하는 식은 아니다."/>
<AlgorithmBlock title="자원별 한도를 계산하는 의사 코드" input={["대상 GPU의 속성과 컴파일한 함수의 사용량","블록당 스레드 수 T와 동적 공유 메모리 크기"]} steps={[{code:"실행 한도를 검사하고 대상의 배정 단위를 적용한다",note:"스레드와 블록, 레지스터 한도를 넘는 설정은 실행할 수 없다."},{code:"자원별로 몇 블록이 들어가는지 계산한다",note:"레지스터와 공유 메모리, 워프와 블록의 한도를 모두 블록 수로 바꾼다. 대상에 따라 제약이 더 있을 수 있다."},{code:"B = 모든 블록 한도의 최솟값",note:"가장 먼저 부족해지는 자원이 블록 수를 정한다."},{code:"W = B × ceil(T / warpSize)",note:"대상 장치의 최대 워프 수로 나눠 이론 점유율을 구한다."}]} output="배치할 수 있는 상한이다. 실제 시간은 따로 측정한다."/>
<RegisterOccupancyCurve/>
<div className="prose prose-neutral max-w-none dark:prose-invert">
  <p>
            스레드당 64개를 쓰면 워프당 2,048개라 최대 32워프가 들어간다. 128개를 쓰면 워프당 4,096개라 최대 16워프다. 둘 다 레지스터만 고려한 값이다.
            </p>
  <p>스레드당 96개면 워프당 3,072개다. 한 구역에 5워프씩 모두 20워프가 들어간다. 256스레드 블록 하나에 8워프씩 묶으면 2블록, 곧 16워프를 배치해 점유율은 25%다. 구역 구분 없이 전체를 한 번에 나눠 얻은 21워프를 배치 수로 쓰면 안 된다.
          </p>
  </div>
  </section>
<section id="live-range" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">9. 마지막으로 쓴 값의 자리를 다음 값에 넘긴다</h2>
  <ValueReuseViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            소스에서 선언한 변수 수만 세어서는 실제 레지스터 배정량을 알기 어렵다. 더 쓰지 않는 값의 칸에 새 값을 넣는 방법은 레지스터 재사용(register reuse)이다. 상수나 짧은 계산 결과는 보관해 두는 대신 필요할 때 다시 구할 수 있다. 이 방법은 재계산(rematerialization)이라고 한다.
          </p>
<p className="leading-8">x=7에서 a=x+1=8, y=2a=16을 차례로 구하자. x를 다시 쓰지 않는다면 이 모형에서는 x의 마지막 사용 뒤 그 칸에 a를 둘 수 있다. 하지만 끝에서 a+x를 구한다면 x도 계속 보관해야 한다. 실제 명령과 인자, 주소에 필요한 레지스터까지 포함한 배정량은 대상 장치에 맞춰 컴파일한 결과로 확인한다.</p>
<p className="leading-8">base+i×stride로 주소를 다시 구하려면 이 식의 입력이 남아 있어야 한다. 재계산을 하면 명령과 의존 관계가 더 생기므로 항상 비용이 낮아지지는 않는다. 부동소수점 계산을 옮기거나 합칠 때는 반올림과 프로그램의 의미도 지켜야 한다.</p>
<p className="leading-8">여러 커널을 합치면 중간값을 메모리로 옮기는 횟수를 줄일 수 있다. 동시에 앞의 결과를 뒤에서 쓸 때까지 보존해야 해 다른 중간값과 생존 구간이 겹칠 수 있다. 원래 커널별 레지스터 수를 더하거나 최댓값을 골라 합친 커널의 배정량을 구할 수는 없다. <Link to="/cs/gpu/cuda-compilation-and-isa-analysis#ptxas-optimizations">컴파일 결과와 실제 명령</Link>을 비교하면 배정 결과를 확인할 수 있다.</p>
</div>
  </section>
<section id="residency" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">10. 자리가 있어도 다음 명령을 바로 낼 수 없는 이유</h2>
  <OccupancyStatesViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">자원 한도에서 계산한 최대 배치 비율을 이론 점유율(theoretical occupancy)이라고 한다. 실행 중 실제로 활동 중인 워프 수를 같은 하드웨어 최대치와 비교해 실측 점유율(achieved occupancy)을 구한다. 어느 구간에서 어떤 주기를 분모로 쓸지는 프로파일러의 지표 정의를 따른다.</p>
<p className="leading-8">배치된 워프도 다음 입력이 오기를 기다리면 명령을 낼 수 없다. 아직 작업이 남은 활성 워프(active warp)와 지금 명령을 낼 수 있는 워프(eligible warp)가 다르다. <Link to="/cs/gpu/sm-warp-scheduling-and-issue#issue-scoreboard">명령을 낼 준비가 되는 조건</Link>을 알면 점유율이 높은데도 실행할 명령이 없는 상황을 설명할 수 있다.</p>
<p className="leading-8">이론 점유율이 낮으면 함께 배치할 수 있는 수가 줄어든다. 그래도 값을 충분히 재사용하거나 독립된 계산을 많이 하는 커널이면 원하는 처리율을 낼 수 있다. 조정이 효과가 있었는지는 주어진 일을 끝내는 시간이 줄었는지로 판단한다.</p>
</div>
  </section>
<section id="occupancy-wave" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">11. 마지막 회차에 일감이 적으면 빈자리가 생긴다</h2>
  <TimeAverageViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 스레드에 96개, 한 블록에 256스레드라는 앞의 조건에서 한 SM은 블록 두 개, 곧 16워프를 수용한다. SM 네 개에 블록 열 개를 놓고 각 블록이 같은 시간 동안 일한다고 가정한다. 첫 회차에 여덟 개가 들어가고 다음 회차에 두 개가 남는다.</p>
<p className="leading-8">하드웨어의 최대치는 4 × 64 = 256워프다. 첫 회차의 64워프는 25%, 다음의 16워프는 6.25%다. 두 회차의 시간이 같으면 모든 SM을 전체 시간에 걸쳐 평균한 값은 (25 + 6.25) ÷ 2 = 15.625%다.</p>
  <p className="leading-8">특정 Nsight 지표가 이렇게 나온다는 뜻은 아니다. SM이 활동한 주기만 분모로 쓰면 비어 있는 시간을 처리하는 방식이 달라진다.</p>
<SlotVsWarpDenominatorViz/>
<p className="leading-8">
            SM이 132개인 예에서도 같은 방식으로 센다. SM에 블록 두 개씩이면 모두 264자리다. 전체 300블록을 처리할 때 두 번째 회차에는 36개가 남는다. 36 ÷ 264 ≈ 13.636%는 그 회차에 블록 자리를 얼마나 썼는지 나타낸다. 하드웨어 최대 워프 수를 분모로 삼는 점유율과는 다르다.
          </p>
<p className="leading-8">한 블록의 8워프 중 다섯 개가 먼저 끝나면 세 개가 남는다. 블록은 아직 끝나지 않았지만 활성 워프 수는 줄어든다. 어느 구간에 시간이 많이 들었는지, 같은 블록 안에서도 일감의 차이가 컸는지 살펴야 한다.</p>
</div>
  <TailOccupancyViz/>
  </section>
<section id="spill-path" data-calculation-explained data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">12. 레지스터 밖에 둔 값을 읽으면 얼마나 전송할까?</h2>
  <SpillHierarchyViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            컴파일러가 레지스터에 계속 둘 수 없는 값을 다른 저장 공간으로 옮기는 일을 스필(spill)이라고 한다. 기본 경로는 로컬 메모리(local memory)다. 로컬이라는 이름은 주소를 스레드별로 쓴다는 뜻이다. 실제 저장 공간은 장치 메모리에 있다.
          </p>
<p className="leading-8">스레드마다 한 번 반복할 때 4바이트 값을 정확히 한 번 저장하고 한 번 읽는다고 하자. 2²⁰개 스레드가 1,000번 반복하면 한 방향의 요청량은 1,048,576 × 1,000 × 4 = 4,194,304,000바이트다. 두 방향을 합치면 8,388,608,000바이트, 곧 8.388608 GB 또는 7.8125 GiB다.</p>
<p className="leading-8">이 합은 로컬 메모리에 읽고 쓰도록 요청한 바이트 수다. 1차 캐시(L1)에서 처리할 때도 명령과 내부 대역폭을 쓰지만 모든 바이트가 DRAM까지 내려가지는 않는다. L1에서 놓친 값도 2차 캐시(L2)에서 찾을 수 있다. 실제 전송량은 계층별로 확인한다.</p>
<p className="leading-8">양방향 8.388608 GB가 모두 DRAM을 지나고 이때 유효 대역폭이 3 TB/s라고 추가로 가정하자. 8.388608 GB를 3,000 GB/s로 나누면 약 2.7962 ms다. 다른 계산과 겹치거나 실제 전송량과 대역폭이 달라질 수 있어 커널 시간에 그만큼 더해진다고 단정할 수 없다.</p>
<p className="leading-8">
            실제 기계어인 SASS의 로컬 읽기와 쓰기 명령, 컴파일러 보고서에서 출발한다. 로컬 배열이나 스택에도 같은 주소 공간을 쓰므로 로컬 접근이 전부 스필은 아니다. 정적 보고서의 바이트 수에 스레드 수만 곱하면 반복과 분기를 놓친다. 실제 실행 횟수와 프로파일러 결과를 함께 본다.
          </p>
</div>
  </section>
<section id="shared-spill" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">13. 공유 메모리를 먼저 쓰는 스필도 있다</h2>
  <SharedSpillBranchViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            CUDA 13부터는 옵션을 켜면 스필할 때 공유 메모리(shared memory)를 먼저 쓸 수 있다. 가까운 공간을 활용하면 로컬 메모리에 접근하는 비용을 줄일 기회가 생긴다. 다만 블록당 공유 메모리 사용량이 늘면 다른 블록을 함께 배치하지 못할 수 있다.
          </p>
<p className="leading-8">PTX ISA 9.0의 12.3절에 나온 지시문은 .pragma "enable_smem_spilling";이다. 공유 메모리 공간이 부족하면 나머지는 로컬 메모리로 간다. 따라서 로컬 스필이 0이라고 보고돼도 모든 값이 레지스터에 있다고 볼 수 없다.</p>
<p className="leading-8">이 버전에서는 sm_75 이상을 지원한다. 앞서 본 등급 7.0에는 그대로 적용할 수 없다. 함수별 컴파일에 해당하는 분리 컴파일과 장치 디버그, 재귀 호출을 포함한 전체 프로그램 컴파일, 확장 가능한 전체 프로그램 컴파일에는 제약이 있다. 동적 공유 메모리나 setmaxnreg를 써도 이 옵션을 사용할 수 없다.</p>
  <p className="leading-8">공간을 추정할 때 스레드 수에 관한 실행 한도(launch bounds)를 명시하길 권장한다. 문법상 반드시 입력해야 하는 항목은 아니다.</p>
<p className="leading-8">지원하는 장치에서 비어 있던 공유 메모리를 스필에 쓴다면 새 사용량으로 점유율을 다시 계산한다. 로컬 전송이 줄어 얻은 이득과 동시에 배치할 수 있는 수가 줄어든 비용을 실제 실행 시간으로 비교한다.</p>
</div>
  <SourceApplication source="PTX ISA9.0 §12.3 · Target ISA Notes" excerpt="Requires sm_75 or higher." application="첫 예의 장치는 등급 7.0이어서 이 기능을 지원하지 않는다. 지원하는 GPU로 옮기면 그 장치의 자원과 새 공유 메모리 사용량으로 다시 계산한다."/>
  </section>
<section id="implementation" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">14. 공식 예제의 함수에 블록 수를 대입한다</h2>
  <ShortExplainer spec={API} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            NVIDIA의 cuda-samples v13.0에 실린 simpleOccupancy.cu를 보자. reportPotentialOccupancy 함수는 장치 속성을 읽고 커널과 블록 크기(blockSize), 동적 공유 메모리 크기(dynamicSMem)를 점유율 API에 넘긴다. 반환받는 numBlocks는 한 SM에 동시에 배치할 수 있는 블록 수다.
          </p>
<p className="leading-8">레지스터 37개를 쓰는 예에서 API가 12를 돌려줬다고 하자. blockSize는 128, warpSize는 32, maxThreadsPerMultiProcessor는 2,048이다. 원문 78행은 12 × 128 ÷ 32 = 48, 79행은 2,048 ÷ 32 = 64를 구한다. 81행에서 구한 값은 0.75다.</p>
  <p className="leading-8">320스레드 블록에 numBlocks=4를 대입하면 40 ÷ 64 = 0.625다. 이 숫자는 원문 함수에 조건을 넣어 구했다. 실제 예제가 레지스터 37개를 쓰도록 컴파일했다는 뜻은 아니다.</p>
<p className="leading-8">이 함수에서 쓰는 정수 나눗셈은 여기처럼 블록 크기가 32의 배수일 때 맞는다. 마지막에 일부만 채운 워프까지 세려면 먼저 블록 크기를 워프 크기로 나눈 값을 올림해 ceil(blockSize/warpSize)를 구한다.</p>
<p className="leading-8">
            같은 파일의 square 커널은 정수 배열의 원소를 제곱한다. 0번 블록의 3번 스레드이고 블록 크기가 128이면 원소 번호는 0 × 128 + 3 = 3이다. 배열 범위에 드는 이 원소의 값이 7이라면 49가 된다. 소스의 계산이 짧아도 레지스터 배정량은 따로 확인해야 한다.
          </p>
<p className="leading-8">
            launchConfig는 자동으로 추천받은 크기나 직접 정한 32를 선택한다. 두 이벤트 사이에서 커널을 실행한 뒤 점유율과 경과 시간을 따로 보고한다. 추천한 크기로 실제 시간이 얼마나 걸리는지 따로 확인하는 구조다. 아래에서 원문의 세 함수를 직접 볼 수 있다.
          </p>
</div>
  <div className="my-6 flex flex-wrap gap-3">
  <CodeViewButton onClick={()=>setCodeKey("occupancy")} label="점유율을 구하는 함수 · 62~84행"/>
  <CodeViewButton onClick={()=>setCodeKey("square")} label="정수를 제곱하는 square · 41~49행"/>
  <CodeViewButton onClick={()=>setCodeKey("launch")} label="추천 크기와 측정 · 119~156행"/>
  </div>
  </section>
<section id="release-gate" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">15. 동시에 더 많이 배치해도 처리 시간이 늘 수 있다</h2>
  <ShortExplainer spec={TEST} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            설정을 바꾸기 전과 후에 결과가 같은지 먼저 확인한다. GPU와 컴파일러, 입력과 블록 크기를 고정한 뒤 배정된 레지스터 수와 로컬 메모리, 공유 메모리 사용량을 기록한다. 같은 설정에서 이론 점유율과 실제로 남아 있는 워프 수, 실행 준비를 마친 워프 수, 메모리 계층별 전송량을 함께 본다.
          </p>
<p className="leading-8">
            레지스터 상한을 낮추면 동시에 더 많이 배치할 수도 있지만 스필과 재계산이 늘 수 있다. __launch_bounds__는 스레드와 블록 수의 제약을 컴파일러에 알린다. -maxrregcount와 __maxnreg__는 레지스터 사용을 제어한다. 옵션별 제약과 우선순위는 해당 버전의 문서에서 확인한다. 속도 향상을 보장하는 옵션은 아니다.
          </p>
<p className="leading-8">예를 들어 레지스터를 줄여 점유율을 높여도 반복마다 읽기와 재계산이 늘면 커널이 더 오래 걸릴 수 있다. 레지스터를 더 써서 반복 중 값을 재사용하면 전체 시간이 줄 수도 있다. 실제 경과 시간과 병목이 어떻게 바뀌었는지 살핀다.</p>
<p className="leading-8">예열한 뒤 여러 번 재고 프로파일러의 재실행이나 캐시 상태가 시간에 영향을 주는지 기록한다. 커널의 실행 시간과 사용자가 기다리는 전체 시간은 따로 확인한다. 효과가 없다면 원래 설정으로 돌아간다. <Link to="/cs/gpu/cuda-kernel-fusion">커널 융합</Link>에서는 이 자원 비용과 중간값 전송을 줄인 효과를 함께 비교한다.</p>
</div>
  </section>
<section id="evidence" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">16. 문서와 CPU 계산에서 어디까지 확인했을까?</h2>
  <ShortExplainer spec={CPU} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            문서의 예와 원문 함수에 대입한 계산 외에, CUDA 13.0.96에 포함된 독립 실행형 점유율 계산기를 CPU에서 실행한 기록이 있다. 연산 능력 등급 7.0의 속성을 직접 넣었다. 스레드당 레지스터 수와 블록 크기의 조합이 (37, 128)이면 12블록, (37, 320)이면 4블록, (96, 256)이면 2블록이었다. 실제 GPU에서 속성을 조회하거나 커널 시간을 잰 결과와 구별한다.
          </p>
<p className="leading-8">코드 패널에 BSD 라이선스를 적용한 cuda-samples 원문 전체와 고정 커밋을 실었다. CPU 검산용 예제에는 입력한 장치 속성도 남겼다. 같은 버전의 계산기 헤더를 설치하면 이 수치를 다시 확인할 수 있다. 실제 장비의 레지스터 수와 속도는 장비별로 컴파일하고 측정해야 한다.</p>
</div>
  <div id="paper-cuda-best-practices-occupancy">
  <CitationBlock type="code" citeKey={1} source="CUDA Best Practices13.0.2 §11.1.1" href={PRACTICES}>
  <p>
            연산 능력 등급 7.0의 레지스터 37개 사례에서 용량만 나눌 때 생기는 오차를 배정 단위와 블록 크기로 설명한다. 세대별 상수나 속도 향상 폭을 일반화하지 않는다.
          </p>
  </CitationBlock>
  </div>
<div id="paper-cuda-register-memory">
  <CitationBlock type="code" citeKey={2} source="CUDA Programming Guide13.0.2 · Hardware Multithreading / Occupancy / Local Memory" href={GUIDE}>
  <p>스레드마다 상태를 보존하면서 여러 워프를 배치하는 원리와 자원 및 주소 공간의 범위를 확인한다. 로컬 주소는 스레드별로 쓰고 계층별 전송량은 따로 센다. API의 배치 예측으로 실행 시간을 보장할 수는 없다.</p>
  </CitationBlock>
  </div>
<div id="paper-nsight-compute-registers">
  <CitationBlock type="code" citeKey={3} source="Nsight Compute Profiling Guide · 확인2026-10-04" href={NCU}>
  <p>점유율과 스케줄러, 메모리 지표를 구분한다. 지표 이름과 분모, 대상과 재실행 설정도 확인한다. 이론 점유율과 실측 점유율의 차이가 크다면 작업량의 불균형을 살펴볼 수 있다. 원인을 하나로 확정할 근거는 아니다.</p>
  </CitationBlock>
  </div>
<div id="paper-cuda-occupancy-source">
  <CitationBlock type="code" citeKey={4} source="NVIDIA cuda-samples v13.0 · commit3f1c509" href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/simpleOccupancy/simpleOccupancy.cu">
  <p>
            62~84행에서 블록 수를 워프 비율로 바꾼다. 119~156행에서 추천 크기와 실제 시간을 따로 다룬다. 설명에서는 레지스터 37개 사례의 숫자를 함수에 대입했다. 예제의 실제 레지스터 수나 GPU 속도를 측정하지 않았다.
          </p>
  </CitationBlock>
  </div>
<div id="paper-shared-register-spilling">
  <CitationBlock type="code" citeKey={5} source="PTX ISA9.0 §12.3 · enable_smem_spilling" href={PTX}>
  <p>
            스필할 때 공유 메모리를 먼저 쓰는 옵션을 설명한다. 이 버전은 sm_75 이상이어야 하며 컴파일 모드에 제한이 있어 앞의 7.0 예제에 쓰지 않는다. 로컬 전송량이 줄었다고 전체가 항상 빨라지지는 않는다.
          </p>
  </CitationBlock>
  </div>
  </section>
<section id="review" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">17. 블록 크기나 스필 경로를 바꾸면 무엇이 달라질까?</h2>
  <ShortExplainer spec={CHECK} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">필요한 값을 어디에 얼마나 오래 보관하는지 알면 예약량과 함께 배치할 작업 수를 구할 수 있다. 이 상한을 실제 대기와 전송량, 시간과 구별하면서 조건이 달라질 때의 결과를 예상해 보자.</p>
</div>
  <ReviewPrompts questions={["스레드당 레지스터 37개를 쓸 때 블록을 128스레드에서 320스레드로 늘리면 왜 점유율이 75%에서 62.5%로 줄까? (7절)","양방향 로컬 요청량이 8.388608 GB라면 커널 시간도 2.7962 ms 늘어날까? (12절)","로컬 스필이 0이면 모든 값이 레지스터에 있고 실행도 더 빠르다고 할 수 있을까? (13절)" ]}/>
  </section>
{codeKey&&<CodeSidebar codeRefKey={codeKey} codeRef={codeRefs[codeKey]} onClose={()=>setCodeKey(null)} onNavigate={setCodeKey} codeRefs={codeRefs} fileTrees={fileTrees}/>}
</div>}
