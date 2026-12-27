import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADD, READY, NAME, INDEX, OPT, TEST, SOURCE, CHECK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import CodePanel from "@/components/ui/code-panel";
import ExplainedFormula from "@/components/ui/explained-formula";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "./codeRefs";
import FatbinSelectionViz from "./viz/FatbinSelectionViz";
import ArrayLayoutViz from "./viz/ArrayLayoutViz";
import CompilePathViz from "./viz/CompilePathViz";
import PtxTraceViz from "./viz/PtxTraceViz";
import SassTraceViz from "./viz/SassTraceViz";
import LiveRangeViz from "./viz/LiveRangeViz";
import SharedMemoryLimitViz from "./viz/SharedMemoryLimitViz";
import UnrollCostViz from "./viz/UnrollCostViz";
import FmaRoundingViz from "./viz/FmaRoundingViz";
export default function Article(){const sidebar=useCodeSidebar();return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">1. 7과 5를 더하는 식이 어떻게 GPU 명령이 될까?</h2>
  <ShortExplainer spec={ADD} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">입력 두 개를 더해 결과를 쓰는 프로그램을 생각해 보자. GPU가 이 일을 하려면 두 수를 어디서 읽고 합을 어디에 쓸지 정해 장치가 알아듣는 명령으로 바꿔야 한다.</p>
<p className="leading-8">7과 5를 읽고 12를 쓰는 계산을 따라가 보자. 소스에 적은 식이 배포 파일을 거쳐 어떤 명령으로 실행되는지 알면 새 장치에서 실행이 막힌 이유와 최적화로 달라진 부분을 찾을 수 있다.</p>
  </div>
  </section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">2. 계산할 내용과 실행할 장치를 정해 파일을 만든다</h2>
  <NumericPath title="계산에서 실행까지" steps={[{label:"입력",value:"계산식과 실행 대상"},{label:"변환과 묶기",value:"배포할 파일"},{label:"실행",value:"장치가 읽을 명령"}]} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">변환 도구에 계산을 적은 파일과 실행할 장치를 알려 준다. 그러면 주 프로그램에서 실행할 부분과 계산 장치에 보낼 부분을 묶은 파일이 나온다.</p>
<p className="leading-8">배포 파일에 장치가 읽을 명령을 미리 넣을 수도 있고, 실행할 때 한 번 더 바꿀 중간 표현을 담을 수도 있다. 어떤 형태로 담았느냐에 따라 번역하는 시점이 달라진다.</p>
  </div>
  </section>
<section id="case" data-teach-level="0" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">3. 여덟 자리 가운데 3번에서 두 수를 더한다</h2>
  <ArrayLayoutViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">입력 배열 A와 B에 각각 수가 여덟 개씩 있고 배열 C에 합을 쓴다고 하자. 번호는 0부터 센다. A의 3번 값이 7이고 B의 3번 값이 5라면 C의 3번에 쓸 값은 12다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">작업을 네 개씩 두 묶음으로 나눈다. 첫 묶음의 3번 작업이 두 수를 더한다. 한 수가 4바이트라면 각 배열의 시작 주소에서 3 × 4 = 12바이트 떨어진 곳을 읽고 쓴다.</p>
<p className="leading-8">이번에는 작업 여덟 개가 모두 배열 안의 자리를 맡는다. 뒤에 나올 문서의 명령 예에는 배열 길이를 확인하는 절차가 없다. 배열 길이보다 많은 작업을 띄울 때는 남는 작업이 범위 밖을 읽거나 쓰지 않게 해야 한다.</p>
  </div>
  </section>
<section id="picture" data-teach-level="1" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">4. 명령이 달라져도 읽고 쓰는 위치는 같다</h2>
  <NumericPath title="3번 자리에서 일어나는 일" steps={[{label:"자리 찾기",value:"0×4+3 = 3"},{label:"읽고 더하기",value:"A[3] + B[3] = 7 + 5"},{label:"결과 쓰기",value:"C[3] = 12"}]} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">먼저 자신이 맡은 번호 3을 구한다. 그다음 두 입력의 3번에서 7과 5를 읽어 더한다. 마지막으로 결과 배열의 3번에 합 12를 쓴다.</p>
<p className="leading-8">중간값의 이름과 명령을 묶는 방식이 달라져도 어느 값을 읽어 어디에 쓰는지는 같아야 한다. 낯선 명령이 나오면 이 세 단계 중 어디에 해당하는지 찾아본다.</p>
  </div>
  </section>
<section id="why" data-teach-level="2" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">5. 미리 만든 명령과 중간 표현을 함께 담는 이유</h2>
  <ShortExplainer spec={READY} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">장치용 명령을 미리 만들어 두면 실행할 때 바로 쓸 수 있다. 하지만 다른 종류의 장치는 그 명령을 읽지 못할 수 있다.</p>
<p className="leading-8">중간 표현이 있으면 실행할 장치에 맞춰 나중에 변환할 수 있다. 다만 실행 환경이 중간 표현과 필요한 기능을 지원해야 하고 변환에도 시간이 든다. 배포 파일 안을 보면 처음에만 오래 걸린 이유와 실행 자체가 실패한 이유를 구분하기 쉽다.</p>
  </div>
  </section>
<section id="names" data-teach-level="3" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">6. 소스와 GPU 사이에 어떤 파일과 도구가 있을까?</h2>
  <ShortExplainer spec={NAME} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  </div>
  <div className="my-6 overflow-x-auto rounded-xl border">
  <table className="w-full table-fixed text-left text-sm leading-7">
  <caption className="sr-only">덧셈을 옮기는 단계와 용어</caption>
  <tbody>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">CPU와 GPU의 코드</th>
  <td className="block break-words p-3 align-top sm:table-cell">CPU에서 실행하는 부분은 호스트 코드(host code), GPU에서 실행하는 부분은 장치 코드(device code)다. GPU에서 실행을 시작하는 함수를 커널(kernel)이라고 한다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">컴파일을 지휘하는 도구</th>
  <td className="block break-words p-3 align-top sm:table-cell">nvcc는 여러 컴파일 단계를 호출하는 드라이버다. 내부 도구를 부르는 순서는 버전에 따라 달라질 수 있다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">다시 번역할 수 있는 명령</th>
  <td className="block break-words p-3 align-top sm:table-cell">PTX(Parallel Thread Execution)는 가상 명령어 체계다. GPU에서 실행하려면 해당 장치의 기계어로 바꿔야 한다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">장치용 명령과 파일</th>
  <td className="block break-words p-3 align-top sm:table-cell">SASS는 GPU 세대에 맞춘 기계 명령을 읽을 수 있게 적은 표기다. 그 코드와 부가 정보를 담은 장치용 바이너리 파일이 cubin이다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">여러 이미지를 담은 묶음</th>
  <td className="block break-words p-3 align-top sm:table-cell">팻바이너리(fatbinary)에는 cubin과 PTX 등을 담는다. 미리 컴파일하면 AOT, 실행 환경에서 필요할 때 컴파일하면 JIT라고 한다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">장치의 기능을 나타내는 번호</th>
  <td className="block break-words p-3 align-top sm:table-cell">연산 능력 등급(compute capability)은 8.0과 9.0처럼 GPU가 지원하는 기능을 구분한다. sm_80은 실제 대상, compute_80은 가상 대상이다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">임시로 값을 둘 자리</th>
  <td className="block break-words p-3 align-top sm:table-cell">명령이 가까이에서 값을 읽고 쓰는 자리가 레지스터(register)다. PTX에서는 가상 이름, SASS에서는 물리 번호를 읽는다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">작업을 나누는 단위</th>
  <td className="block break-words p-3 align-top sm:table-cell">스레드(thread)는 작업 하나다. 스레드가 함께 배치되는 묶음이 블록(block)이다. SM은 블록을 실행하는 GPU 안의 연산 장치다.</td>
  </tr>
  </tbody>
  </table>
  </div>
  </section>
<section id="trace" data-teach-level="4" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">7. 0번 블록의 3번 스레드가 12를 기록한다</h2>
  <ShortExplainer spec={INDEX} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">0번 블록이므로 blockIdx.x = 0이다. 블록 크기는 blockDim.x = 4이고 스레드 번호는 threadIdx.x = 3이다. 세 값으로 배열 위치를 구하면 i = 0 × 4 + 3 = 3이다. 다음 블록은 4번부터 7번을 맡는다.</p>
<p className="leading-8">A와 B, C의 시작 주소에 각각 12바이트를 더한다. A에서 7을, B에서 5를 읽고 더해 C에 12를 쓴다. 세 배열의 시작 주소는 달라도 고른 원소의 번호는 모두 3이다.</p>
<p className="leading-8">같은 숫자를 두 자료에 대입해 보자. 하나는 NVIDIA가 공개한 덧셈 함수고 다른 하나는 도구 설명서에 실린 별도 함수의 명령 출력이다. 두 자료에는 같은 덧셈이 나오지만 앞의 소스를 컴파일해 뒤의 출력을 얻었다는 근거는 없다.</p>
  </div>
  </section>
<section id="pipeline" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">8. vectorAdd 함수는 배열 길이를 먼저 확인한다</h2>
  <CompilePathViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">NVIDIA의 cuda-samples v13.0에서 vectorAdd는 스레드 번호로 위치를 구한다. i &lt; numElements일 때 C[i] = A[i] + B[i] + 0.0f를 계산한다. 원본 47~54행에 numElements = 8과 위치 3을 넣으면 검사를 통과해 12를 쓴다.</p>
<p className="leading-8">
            원본 프로그램은 기본값으로 원소 50,000개를 처리한다. 여기서는 함수의 계산을 따라가려고 원소 8개와 블록당 스레드 4개를 가정했다. 원래 설정으로 실행한 결과와 구분한다. 코드 창에 원본과 라이선스를 함께 실었다.
          </p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            NVCC 문서 3절의 기본 경로에서는 장치 코드를 PTX로 바꾸고 ptxas로 지정한 대상의 기계 코드를 만든다. 호스트 컴파일러가 CPU 쪽 코드를 처리하고 필요한 장치 이미지를 배포 파일에 담는다. 코드를 나눠 컴파일한 뒤 장치 코드를 연결할 때는 단계가 더 필요하다.
          </p>
<p className="leading-8">
            실행 기록에 cudafe++나 cicc가 보일 수 있다. NVCC 문서 2.2절은 공개 컴파일 단계와 버전별로 달라질 수 있는 내부 단계를 구분한다. 빌드 절차를 정할 때는 공개 단계에 해당하는 옵션을 쓴다.
          </p>
  </div>
  <CodeViewButton label="vectorAdd 함수와 원본 파일" onClick={()=>sidebar.open("kernel",codeRefs["kernel"])}/>
  <SourceApplication source="NVCC 13.0.2 · §2.2 CUDA Compilation Phases" excerpt="Only compilation phases are stable" application="덧셈을 PTX나 cubin으로 만드는 공개 옵션을 쓴다. 버전마다 달라질 수 있는 내부 호출을 그대로 이어 붙이지 않는다."/>
  </section>
<section id="ptx-and-sass" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">9. 문서의 PTX에서 위치 3과 합 12를 찾는다</h2>
  <PtxTraceViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">CUDA Binary Utilities 13.0.2의 2.1절에 add.o 안에 든 add 함수의 PTX가 나온다. 이 예의 선언은 .version 8.8, .target sm_100, 64비트 주소다. 인자로 세 배열의 포인터만 받고 배열 길이는 받지 않는다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">%r1에 스레드 번호 3, %r2에 블록 번호 0, %r3에 블록 크기 4가 들어간다. mad.lo.s32가 %r4에 위치 3을 넣는다. mul.wide.s32가 4를 곱해 %rd7에 주소 차이 12바이트를 넣는다.</p>
<p className="leading-8">두 ld.global.f32가 7과 5를 읽어 %f1과 %f2에 넣는다. add.f32가 %f3에 합 12를 남긴다. st.global.f32가 C의 시작 주소에서 12바이트 떨어진 곳에 그 값을 쓴다. 이 덧셈에는 부동소수 곱셈을 합치는 연산이나 길이 검사 분기가 없다.</p>
<p className="leading-8">.reg 선언의 .b32 %r&lt;5&gt;, .f32 %f&lt;4&gt;, .b64 %rd&lt;11&gt;은 자료형이 다른 가상 이름 묶음이다. 이름 수를 합해도 실제 스레드당 레지스터 수는 알 수 없다. 쓰지 않은 이름과 값을 보관하는 기간, 64비트 자료형의 폭도 고려해야 한다.</p>
  </div>
  <CodeViewButton label="문서의 PTX 출력 52행" onClick={()=>sidebar.open("ptx",codeRefs["ptx"])}/>
  </section>
<section id="sass-trace" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">10. SASS에서 FADD가 더할 두 값과 합을 찾는다</h2>
  <SassTraceViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  </div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">같은 문서 2.1절의 SASS 예시도 sm_100용 add 함수다. 0010의 S2R은 스레드 번호를 R9에, 0020의 S2UR은 블록 번호를 UR6에 넣는다. 0070의 IMAD가 R0 × UR6 + R9를 계산해 R9에 위치 3을 남긴다.</p>
<p className="leading-8">0090의 IMAD.WIDE가 A의 주소에 3 × 4바이트를 더한다. 00a0의 LDG.E가 7을 R2에 읽는다. 00b0에서 B의 주소를 구하고 00c0에서 5를 R5에 읽는다. 00e0의 FADD가 R9에 합 12를 넣고 00f0의 STG.E가 C의 같은 위치에 기록한다.</p>
<p className="leading-8">PTX에서 인자를 읽던 ld.param은 이 SASS에서 c[0x0][...]를 읽는 LDC 계열 명령으로 나타난다. 인자와 실행 정보를 둔 위치는 이 출력에 해당한다. GPU 세대와 빌드가 달라도 그 위치가 같다고 가정할 수 없다.</p>
<p className="leading-8">코드 창에는 NVIDIA 문서에 실린 명령 출력을 담았다. 여기서 add.o를 컴파일하거나 실행하지 않았고 원래의 .cu와 .cubin 파일도 확보하지 않았다. 문서의 각 명령에 사례의 숫자를 대입해 계산을 따라갔다.</p>
  </div>
  <CodeViewButton label="문서의 SASS 전체와 FADD 결과 저장" onClick={()=>sidebar.open("sass",codeRefs["sass"])}/>
  </section>
<section id="ptxas-optimizations" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">11. 다 쓴 주소 자리에 읽어 온 값을 놓는다</h2>
  <LiveRangeViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">위 SASS의 R2.64는 나란한 32비트 레지스터 한 쌍으로 A[3]의 주소를 나타낸다. LDG.E가 그 주소를 마지막으로 쓰고 나면 R2에 읽어 온 값 7을 담을 수 있다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">값을 만든 때부터 마지막으로 읽을 때까지가 생존 구간(live range)이다. ptxas는 같은 시점에 필요한 값들을 따로 보관할 수 있게 레지스터를 배정한다. R9가 보인다고 배정량이 10개로 정해지지는 않는다. 장치의 배정 단위와 자원 보고를 함께 봐야 한다.</p>
<p className="leading-8">컴파일러는 명령 사이의 의존 관계를 지키면서 순서를 정한다. 값을 일찍 읽으면 도착할 시간을 벌지만 그 값을 오래 보관하느라 레지스터를 더 쓸 수도 있다. 명령 사이가 세 줄 떨어졌다고 세 클록의 지연을 가렸다고 볼 수는 없다.</p>
<p className="leading-8">-maxrregcount나 __launch_bounds__는 레지스터를 배정할 때 제약을 준다. 컴파일러가 계산이나 순서를 바꾸거나 일부 값을 로컬 메모리로 옮길 수 있다. 이렇게 옮기는 일을 스필이라고 한다.</p>
  <p className="leading-8">모든 제약이 같은 스필을 만들지는 않는다. 호출 규약(ABI)이 요구하는 최소치도 있다. 실제 배정과 스필은 -Xptxas -v의 보고와 해당 바이너리로 확인한다.</p>
  </div>
  <CodeViewButton label="R2.64의 주소를 읽고 R2에 값을 놓는 부분" onClick={()=>sidebar.open("liveness",codeRefs["liveness"])}/>
  <p className="leading-8">자원에 따라 동시에 일할 수 있는 스레드 수가 어떻게 달라지는지는 <Link className="text-sky-700 underline" to="/cs/gpu/cuda-register-pressure#live-range">레지스터 압력</Link>에서 살펴본다.</p>
  </section>
<section id="fatbin-and-jit" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">12. 같은 파일에서 A100과 H100이 서로 다른 이미지를 고른다</h2>
  <FatbinSelectionViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">배포 파일에 sm_80 cubin과 compute_90 PTX를 담았다고 하자. 일반 대상의 호환 규칙을 따르고 드라이버가 이 PTX 판본을 이해한다고 가정한다. JIT를 강제하는 환경 설정은 쓰지 않는다.</p>
<p className="leading-8">연산 능력 등급이 8.0인 A100은 sm_80 cubin을 쓸 수 있다. H100은 9.0이라 앞자리 번호가 다르다. 이때는 compute_90 PTX를 JIT로 변환해 실행할 기계 코드를 만든다. PTX를 빼고 sm_80 cubin만 남기면 H100에서 쓸 이미지가 없다.</p>
<p className="leading-8">일반 cubin은 등급 앞자리가 같고 뒷자리가 대상과 같거나 더 큰 GPU에서 쓸 수 있다. 일반 PTX는 필요한 기능을 지원하는 상위 대상으로 바꿀 수 있지만 드라이버가 PTX의 명령어 규격도 이해해야 한다. a나 f가 붙은 대상에는 추가 조건이 있다.</p>
<p className="leading-8">JIT로 만든 결과를 캐시에 두고 다시 쓸 수도 있다. 캐시를 끄거나 저장에 실패하거나 코드와 드라이버가 바뀌면 다시 컴파일할 수 있다. 두 번째 실행이 항상 빠른 것은 아니다. 컴파일러 버전이 달라지면 생성한 코드도 달라질 수 있다.</p>
  </div>
  <CodePanel title="두 이미지를 담는 nvcc 옵션 예" code={"nvcc -gencode arch=compute_80,code=sm_80 \\\n     -gencode arch=compute_90,code=compute_90 app.cu -o app"}/>
  <ProgressiveDetail title="-arch를 줄여 쓰면 a와 f가 붙은 대상도 같은 규칙을 따를까?" preview="아키텍처 전용 대상과 같은 계열 전용 대상에는 각각 다른 제약이 있다.">
  <p className="leading-8">NVCC 13.0.2에서 -arch=sm_100은 가상 대상으로 compute_100을 써서 sm_100 코드와 compute_100 PTX를 넣는 축약이다. -arch=sm_80도 같은 방식이다. -gencode로 sm_80 cubin만 지정할 때와 내용물이 다르다.</p>
<p className="leading-8">ptxas는 일반 sm_XY PTX를 지원하는 상위 대상으로 옮길 수 있다. sm_XYa는 해당 아키텍처에서만 쓰고 sm_XYf는 같은 계열에서 지원하는 뒷자리 번호 범위에서만 쓴다. 예를 들어 sm_90a 전용 기능은 일반 sm_90 기능보다 쓸 수 있는 대상이 좁다.</p>
<p className="leading-8">문서에서 -arch=sm_90a는 코드 목록에 sm_90a와 compute_90, compute_90a를 넣는다. 목록에 일반 PTX도 들어 있지만 전용 기능을 쓰는 모든 코드가 이후 장치에서 작동한다고 보장하지 않는다.</p>
  </ProgressiveDetail>
  </section>
<section id="capabilities" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">13. 장치별 저장 한도와 명령 지원을 따로 확인한다</h2>
  <SharedMemoryLimitViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">연산 능력 등급 8.0과 9.0 모두 SM당 32비트 레지스터가 64K개이고 스레드당 최대 255개다. 스레드마다 128개를 쓰면 레지스터만 따진 상한은 65,536 ÷ 128 = 512스레드다. 블록 배정 단위와 다른 자원을 고려하면 실제로는 더 적을 수 있다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">공유 메모리의 SM당 상한은 8.0에서 164KB, 9.0에서 228KB다. 한 블록이 별도 설정으로 쓸 수 있는 상한은 각각 163KB와 227KB다. 이 표에서 1KB는 1,024바이트다.</p>
  <p className="leading-8">블록당 196KB를 쓰면 8.0의 한도를 넘고 9.0의 한도 안에는 들어간다. 9.0에서도 나머지 실행 조건을 따로 확인해야 한다.</p>
<p className="leading-8">블록당 공유 메모리가 48KB를 넘으면 동적 할당과 해당 함수의 사용 한도 확대 설정(opt-in)을 확인한다. SM 전체 용량과 기본 설정에서 블록 하나가 쓸 수 있는 양은 서로 다르다.</p>
<p className="leading-8">호퍼는 스레드 블록 클러스터와 여러 블록이 접근하는 분산 공유 메모리, 데이터 복사를 돕는 TMA를 도입했다. 여러 워프가 함께 행렬을 계산하는 wgmma는 PTX의 sm_90a 등 명령별 대상 조건을 확인한다. compute_90만 지정해 모든 전용 명령을 쓸 수는 없다.</p>
<p className="leading-8">PTX 명령어 규격 판본과 대상 번호도 따로 읽는다. sm_80은 PTX 7.0, sm_90은 7.8에서 지원 대상에 추가됐다. 이후 컴파일러는 같은 대상을 새 판본으로 표현할 수 있다. 앞의 add 예에서도 .version 8.8과 .target sm_100은 각각 다른 정보를 준다.</p>
  </div>
  </section>
<section id="unrolling" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">14. 네 번씩 묶으면 제어 명령을 얼마나 아낄까?</h2>
  <UnrollCostViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">별도의 반복문을 가정하자. 원소 하나를 처리하는 본문 명령은 b = 4개다. 반복 한 번을 제어하는 명령은 o = 3개다. 앞의 add 함수에서 직접 센 명령 수와 구분한다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">원소를 네 개씩 처리하면 본문 명령 16개와 제어 명령 3개가 든다. 원소당 19 ÷ 4 = 4.75개다. 하나씩 처리할 때의 7개보다 약 32.1% 적다. 입력 개수가 네 개씩 나누어떨어지지 않으면 끝에 남는 원소도 처리해야 한다.</p>
<p className="leading-8">원소 하나를 더 읽을 때마다 32비트 값과 64비트 주소를 함께 보관한다고 하자. 32비트 레지스터가 세 개씩 더 필요하다. 처음에 R₀ = 10개면 U = 4에서는 10 + 3 × 3 = 19개다. U = 2라면 13개, U = 8이라면 31개다.</p>
  </div>
  <ExplainedFormula question="묶음 크기 U를 늘리면 제어 비용과 저장 공간은 어떻게 달라질까?" idea="한 번에 처리할 원소 수가 늘면 원소당 제어 비용이 줄어든다. 더 읽은 값을 함께 보관한다고 가정해 필요한 저장 공간을 계산한다." formula={String.raw`\begin{aligned} I(U)/n&=b+o/U\\ R(U)&\approx R_0+(U-1)\ell\end{aligned}`} mobileFormula={String.raw`\begin{aligned} I(U)/n&=b+o/U\\ R(U)&\approx R_0+(U-1)\ell\end{aligned}`} annotatedFormula={String.raw`\begin{aligned} I(U)/n&=\underbrace{b}_{\text{본문}}+\underbrace{o/U}_{\text{제어 몫}}\\ R(U)&\approx\underbrace{R_0}_{\text{기존}}+\underbrace{(U-1)\ell}_{\text{추가 생존 값}}\end{aligned}`} operations={[{expression:"o/U",annotation:["원소 U개가 제어 명령 o개를 나눠 쓴다."]},{expression:"(U-1)\\ell",annotation:["더 읽은 원소 U−1개마다 32비트 저장 칸 ℓ개가 더 필요하다."]}]} terms={[{symbol:"I(U), n",name:"전체 명령 수와 원소 수",description:"입력 개수 n이 U의 배수일 때 I(U) = n/U × (Ub + o)다."},{symbol:"b, o",name:"본문과 제어",description:"원소당 본문 명령 4개와 반복당 제어 명령 3개를 가정한다."},{symbol:"R₀, ℓ",name:"처음 배정량과 추가 칸 수",description:"처음은 10개다. 원소 하나를 추가하면 값에 한 칸, 주소에 두 칸을 써서 ℓ = 3이다."},{symbol:"U",name:"한 번에 처리할 원소 수",description:"양의 정수로 두고 2, 4, 8을 비교한다."}]} assumptions={["별도 모형으로 센 명령 수다. add의 실제 SASS 명령 수와 구분한다.","마지막에 남는 반복과 다른 최적화는 따로 계산한다.","읽기를 앞당겨 여러 값을 함께 보관한다고 두었다. 실제 레지스터 배정량은 달라질 수 있다."]} interpretation="U가 2, 4, 8일 때 원소당 명령은 5.5개, 4.75개, 4.375개다. 레지스터는 각각 13개, 19개, 31개다. 제어 명령을 아끼는 폭은 줄어드는데 저장할 값은 계속 늘어난다."/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">레지스터를 더 쓰면 SM에 함께 들어갈 블록이 줄거나 스필이 생길 수 있다. 자원 사용량이 그대로여도 명령 크기와 읽기 순서에 따라 비용이 달라진다. 실제로 빨라졌는지는 GPU와 블록 크기를 정해 실행 시간으로 확인한다.</p>
<p className="leading-8">#pragma unroll 1은 해당 반복문을 풀어 쓰지 말라는 지시다. #pragma unroll N은 한 번에 묶을 양의 정수 N을 지정한다. 반복 횟수가 상수라면 지시가 없어도 컴파일러가 자동으로 반복문을 풀 수 있다.</p>
  </div>
  </section>
<section id="classic-optimizations" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">15. 중복된 계산과 쓰이지 않는 값은 언제 없앨 수 있을까?</h2>
  <ShortExplainer spec={OPT} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">결과를 다시 써도 의미가 같다면 중복된 계산을 줄일 수 있다. 이를 공통 부분식 제거(CSE)라고 한다. 두 식이 같은 b[i] × c를 쓰더라도 컴파일러는 중간에 메모리 값이 바뀔 가능성과 부동소수 연산 조건을 확인해야 한다.</p>
<p className="leading-8">결과를 쓰지 않고 관찰할 부수 효과도 없는 계산을 없애는 방법이 죽은 코드 제거(DCE)다. 전역 메모리에 쓰지 않아도 다른 효과가 남을 수 있어 커널 전체를 지울 수 있다고 단정하기 어렵다. 본문이 줄어도 커널을 실행하는 비용은 든다.</p>
<p className="leading-8">컴파일할 때 아는 값을 미리 계산하는 기법을 상수 접기라고 한다. sizeof(float) × 4는 16이 된다. 반면 일반적인 blockDim은 실행할 때 정하므로 임의의 상수로 바꿀 수 없다. 세 최적화를 맡는 내부 도구도 고정돼 있지 않다.</p>
  </div>
  <ProgressiveDetail title="곱셈을 비트 이동으로 바꾸거나 명령을 합쳐도 결과가 같을까?" preview="자료형과 부호, 반올림 방식, 장치가 지원하는 명령을 함께 확인한다.">
  <p className="leading-8">계산의 뜻을 지키면서 더 적절한 연산으로 바꾸는 일을 연산 강도 감소라고 한다. 부호 없는 정수를 적절한 범위에서 4배 하는 일은 왼쪽으로 두 비트 옮기는 일과 같다. 부호 있는 정수의 범위를 넘는 경우와 0을 향해 버리는 나눗셈은 따로 살핀다. 특히 음수를 나누는 결과는 산술 오른쪽 이동과 다를 수 있다.</p>
<p className="leading-8">컴파일러는 대상 장치가 제공하는 기계 명령을 고른다. 문서의 예에서 mad.lo.s32와 주소 계산은 IMAD 계열로, add.f32는 FADD로 나타난다. 나눗셈이 꼭 CALL 하나로 나오거나 부동소수 곱셈과 덧셈이 항상 FFMA로 합쳐지는 것은 아니다.</p>
<p className="leading-8">PTX를 보면 중간 단계에서 중복된 계산이 사라졌는지 알 수 있다. 남아 있던 계산이 이후에 사라질 수도 있으므로 최종 선택은 SASS까지 본다. 일부 명령 종류별 개수가 같아도 두 바이너리 전체가 같다는 보장은 없다.</p>
  </ProgressiveDetail>
  </section>
<section id="floating-options" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">16. 반올림을 한 번 할 때와 두 번 할 때 결과가 다르다</h2>
  <FmaRoundingViz/>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">부동소수 값은 저장할 자릿수가 한정돼 있다. x × 2 × 0.5를 항상 x로 바꿔도 될까? 유한한 x가 아주 크면 첫 곱셈에서 무한대로 넘칠 수 있다. 거기에 0.5를 곱해도 원래 값으로 돌아오지 않는다. 연산 순서와 허용한 근사 조건을 먼저 살핀다.</p>
</div>
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">NVIDIA의 부동소수 연산 문서 2.3절은 곱셈과 덧셈을 합쳐 한 번 반올림하는 FMA와 각각 반올림하는 계산을 비교한다. A = 1 + 2⁻²³, B = −(1 + 2⁻²²)일 때 정확한 A × A + B는 2⁻⁴⁶이다. FMA에서는 이 값이 남지만 곱을 먼저 단정도로 반올림하면 최종값은 0이다.</p>
<p className="leading-8">7과 5, 합 12는 모두 정확히 표현된다. 이 예만 보고 곱셈과 덧셈을 합친 다른 커널도 결과가 같다고 할 수는 없다. -fmad=false는 곱셈과 덧셈을 FMA로 합치는 최적화를 제어한다. 명시한 FMA를 단순 덧셈으로 바꾸는 옵션은 아니다.</p>
  </div>
  <SourceApplication source="Floating Point and IEEE 754 · §2.3" excerpt="rn(X × Y + Z)" application="문서에 나온 A와 B를 넣는다. 한 번 반올림하면 2⁻⁴⁶이 남고 곱을 먼저 반올림하면 작은 항이 사라져 최종값은 0이다."/>
  <ProgressiveDetail title="nvcc -O와 ptxas -O, -G는 무엇이 다를까?" preview="nvcc의 -O는 호스트 쪽 최적화 수준을 정한다. 장치 쪽 디버그와 최적화 옵션은 따로 본다.">
  <p className="leading-8">NVCC 13.0.2의 4.2.3.10절에 따르면 -O는 호스트 코드의 최적화 수준이다. ptxas에는 별도의 -O가 있고 기본값은 3이다. nvcc -O3만 보고 두 단계에 같은 옵션이 전달됐다고 판단할 수 없다.</p>
<p className="leading-8">-G는 장치 디버그 정보를 생성한다. --dopt를 지정하지 않으면 장치 최적화를 끈다. -dopt=on과 함께 쓸 때는 다르다. -G가 없으면 dopt=on을 기본으로 적용한다. 성능 분석에 소스 줄 정보가 필요하면 -lineinfo를 쓰고 실제 배포 설정과 일치하는지 확인한다.</p>
  </ProgressiveDetail>
  </section>
<section id="isa-analysis" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">17. 실행할 이미지와 자원 보고를 맞춰 보고 시간을 잰다</h2>
  <ShortExplainer spec={TEST} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">cuobjdump는 호스트 실행 파일이나 cubin에서 PTX와 SASS, 이미지 목록과 자원 정보를 읽는다. nvdisasm은 cubin의 기계 명령을 풀어 제어 흐름과 레지스터 생존 구간을 보여 준다. 먼저 열어 본 이미지가 실제 장치에서 고를 이미지인지 확인한다.</p>
<p className="leading-8">문서의 -res-usage 출력에서 REG:24가 찍힌 함수는 별도 test.cubin의 calculate다. 이 숫자로 add 함수의 레지스터 수를 알 수 없다. STACK과 LOCAL 같은 정적 자원 정보와 ptxas의 스필 진단도 따로 읽는다.</p>
<p className="leading-8">두 빌드의 명령, 읽기 폭, 분기와 생존 구간을 비교한다. nvdisasm에서 -plr은 레지스터 생존 구간, -g는 소스 줄 정보, -cfg는 제어 흐름을 보여 준다. 명령 표기와 간격만으로 완료 시간과 메모리 지연을 알 수는 없다.</p>
<p className="leading-8">2% 빨라졌다고 나왔다면 같은 GPU와 입력, 같은 실행 범위에서 반복해 변동을 살핀다. SASS가 같아도 CPU 쪽 경로와 실행 설정, 메모리 배치와 캐시 상태는 다를 수 있다. SASS가 바뀌어도 시간 차이의 원인은 프로파일러와 조건을 맞춘 측정으로 확인한다.</p>
  </div>
  <CodeViewButton label="calculate 함수의 REG 항목" onClick={()=>sidebar.open("usage",codeRefs["usage"])}/>
  <CodePanel title="분석 명령 예시로 이 환경에서 실행하지 않았다" code={"nvcc -lineinfo -arch=sm_100 -Xptxas -v kernel.cu -o app\ncuobjdump -lelf -lptx app\ncuobjdump -sass -res-usage app\ncuobjdump -xelf all app\n# 다음 명령에는 추출한 cubin 파일의 이름을 넣는다.\nnvdisasm -plr -g extracted.cubin > extracted.sass\nnvdisasm -cfg extracted.cubin > flow.dot"}/>
  </section>
<section id="evidence" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">18. 덧셈 함수와 명령 출력의 출처를 대조한다</h2>
  <ShortExplainer spec={SOURCE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  </div>
  <div className="space-y-6">
<div id="doc-nvcc-gpu-compilation" className="scroll-mt-20">
  <CitationBlock citeKey={1} source="CUDA Compiler Driver NVCC 13.0.2" href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-compiler-driver-nvcc/index.html">2.2절과 3절은 공개 컴파일 단계, 4절은 옵션, 5절은 가상 대상과 실제 대상의 관계를 설명한다. 내부 도구의 호출 순서까지 보장하지 않는다.</CitationBlock>
  </div>
<div id="doc-ptx-isa" className="scroll-mt-20">
  <CitationBlock citeKey={2} source="Parallel Thread Execution ISA 9.0" href="https://docs.nvidia.com/cuda/archive/13.0.2/parallel-thread-execution/index.html">레지스터와 명령, 대상의 뜻을 확인한다. 문서 판본 9.0과 add 출력의 PTX 판본 8.8은 서로 다르다. 가상 이름 수로 물리 배정량을 정할 수 없다.</CitationBlock>
  </div>
<div id="doc-cuda-binary-utilities" className="scroll-mt-20">
  <CitationBlock citeKey={3} source="CUDA Binary Utilities 13.0.2 · §2.1" href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-binary-utilities/index.html">문서의 add.o 출력에 위치 3, 주소 차이 12바이트, 합 7 + 5 = 12를 대입했다. 원본 바이너리를 확보하거나 GPU에서 직접 측정하지 않았다.</CitationBlock>
  </div>
<div id="doc-compute-capabilities" className="scroll-mt-20">
  <CitationBlock citeKey={4} source="CUDA C++ Programming Guide 13.0.2 · Technical Specifications" href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-programming-guide/index.html#features-and-technical-specifications">연산 능력 등급 8.0과 9.0의 레지스터와 공유 메모리 한도를 확인한다. 특정 커널에 실제로 배정한 양과 실행 시간은 별도로 확인해야 한다.</CitationBlock>
  </div>
<div id="doc-floating-point" className="scroll-mt-20">
  <CitationBlock citeKey={5} source="Floating Point and IEEE 754 · §2.3" href="https://docs.nvidia.com/cuda/floating-point/index.html#the-fused-multiply-add-fma">이진 예시에서 반올림 횟수를 달리해 결과를 비교한다. 문서가 과거 장치의 기능을 설명한 부분은 그 장치에 한정해 읽는다.</CitationBlock>
  </div>
<CitationBlock citeKey={6} source="NVIDIA cuda-samples v13.0 · vectorAdd.cu" href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">BSD 3-Clause로 공개한 원본 함수에 원소 8개를 대입했다. 문서의 add.o와 별도 자료다.</CitationBlock>
</div>
  </section>
<section id="limits" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">19. 명령만 보고 알 수 있는 것과 시간을 재야 아는 것</h2>
  <ShortExplainer spec={CHECK} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">PTX에서 계산의 의미와 필요한 기능을 읽는다. SASS에서는 특정 장치의 실제 명령을 본다. 성능을 설명하려면 어떤 이미지를 실행했는지 확인하고 입력과 자원 사용량, 실행 시간을 함께 기록해야 한다.</p>
<p className="leading-8">
            처음 덧셈의 답은 C[3] = 12다. 원본 함수에서는 범위 검사를 거치고 문서의 PTX에서는 %f3, SASS에서는 R9에 12가 남는다. 이 값을 보관하는 데 실제로 얼마나 많은 자리를 쓰는지가 함께 일할 수 있는 스레드 수에 영향을 준다.
          </p>
  </div>
  <ReviewPrompts questions={["sm_80 cubin만 담은 파일에 compute_90 PTX를 더하면 H100의 선택은 어떻게 바뀔까? (12절)","U = 4, R₀ = 10, ℓ = 3이면 모형에서 레지스터는 몇 개 필요할까? 실제 배정량도 같을까? (14절)","SASS가 같은 두 실행의 시간이 2% 차이 나면 곧바로 측정 오차라고 할 수 있을까? (17절)"]}/>
  </section>
  <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{cuda:{id:"cuda",label:"NVIDIA cuda-samples · v13.0",badgeClass:"bg-sky-50 border-sky-300 text-sky-800"},docs:{id:"docs",label:"NVIDIA 문서 출력",badgeClass:"bg-sky-50 border-sky-300 text-sky-800"}}}/>
  </div>;}
