import ShortExplainer from "@/components/viz/ShortExplainer";
import { PATH, MOVE, WAIT, EXCHANGE, DIRECT, CODE, VERIFY } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import CodePanel from "@/components/ui/code-panel";
import ExplainedFormula from "@/components/ui/explained-formula";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "./codeRefs";
import TransposeExchangeViz from "./viz/TransposeExchangeViz";
import TableCoordViz from "./viz/TableCoordViz";
import RowColumnViz from "./viz/RowColumnViz";
import BlockMapViz from "./viz/BlockMapViz";
import SectorCoverageViz from "./viz/SectorCoverageViz";
import BankConflictViz from "./viz/BankConflictViz";
import BankPaddingViz from "./viz/BankPaddingViz";
import ReusePassViz from "./viz/ReusePassViz";
import BoundaryTileViz from "./viz/BoundaryTileViz";
import AosSoaViz from "./viz/AosSoaViz";
const tileCode = "__global__ void reuseTile(const float* input, float* output, int n) {\n  extern __shared__ float tile[];\n  int lane = threadIdx.x;\n  int i = blockIdx.x * blockDim.x + lane;\n\n  tile[lane] = (i < n) ? input[i] : 0.0f; // stage once\n  __syncthreads();                         // publish to the block\n\n  if (i < n) {\n    float left = (lane > 0) ? tile[lane - 1] : 0.0f;\n    output[i] = left + tile[lane];         // reuse on-chip data\n  }\n}";
const paddingCode = "// float is one 32-bit word; bank count is 32 on the documented path.\n__shared__ float square[32][32];\n__shared__ float padded[32][33];\n\nint lane = threadIdx.x;\nfloat conflict = square[lane][0]; // word indices 0,32,64,... → bank 0\nfloat spread   = padded[lane][0]; // word indices 0,33,66,... → banks 0,1,2,...\n\n// 같은 address를 여러 lane이 읽는 broadcast는\n// 같은 bank의 서로 다른 address 충돌과 구분한다.";
const transposeCode = "__global__ void transpose(const float* in, float* out, int w, int h) {\n  __shared__ float tile[32][33]; // +1 avoids column bank conflict\n  int x = blockIdx.x * 32 + threadIdx.x;\n  int y = blockIdx.y * 32 + threadIdx.y;\n\n  if (x < w && y < h) tile[threadIdx.y][threadIdx.x] = in[y * w + x];\n  __syncthreads();\n\n  int ox = blockIdx.y * 32 + threadIdx.x;\n  int oy = blockIdx.x * 32 + threadIdx.y;\n  if (ox < h && oy < w) out[oy * h + ox] = tile[threadIdx.x][threadIdx.y];\n}";
const layoutCode = "struct ParticleAoS { float x, y, z, mass; };\nParticleAoS aos[N];\n// x addresses: base+0, base+16, base+32, ...\n\nstruct ParticleSoA { float *x, *y, *z, *mass; } soa;\n// x addresses: base+0, base+4, base+8, ...\n\n__global__ void updateX(float* x, const float* velocity, int n, float dt) {\n  int i = blockIdx.x * blockDim.x + threadIdx.x;\n  if (i < n) x[i] += velocity[i] * dt;\n}";

export default function Article(){const sidebar=useCodeSidebar();return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">1. 읽은 값을 잠시 옮겨 두면 쓰는 순서를 바꿀 수 있다</h2>
  <ShortExplainer spec={PATH} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">표의 행과 열을 바꿔 저장하면 나란히 있던 값들이 멀리 떨어진다. 여러 작업이 이웃한 칸을 읽고 각자 같은 값을 끝까지 맡아 쓰면 쓰기 요청이 흩어진다.</p>
<p className="leading-8">작은 공간을 함께 쓰면 읽는 작업과 쓰는 작업 사이에 값을 건넬 수 있다. 한 값이 이 공간을 지나는 동안 요청 수가 어떻게 줄어드는지, 어디서 새로 기다리게 되는지 따라가 보자.</p>
  </div>
  </section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">2. 입력의 37행 3열은 출력의 3행 37열이 된다</h2>
  <ShortExplainer spec={MOVE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            주 프로그램은 입력 표와 별도의 출력 공간을 준비해 변환 작업을 보낸다. 장치는 값을 읽고 행과 열을 바꾼 뒤 새 위치에 쓴다. 바꾸는 것은 위치뿐이다. 이렇게 행과 열을 맞바꾸는 연산을 전치라고 한다.
          </p>
<p className="leading-8">결과가 같아도 한꺼번에 요청하는 주소가 얼마나 떨어져 있는지에 따라 처리 횟수가 달라진다. 먼저 값 하나가 갈 곳을 찾고 이웃 값들의 이동을 함께 보자.</p>
  </div>
  <NumericPath title="전치 요청의 입출력" steps={[{label:"입력",value:"행 37 · 열 3"},{label:"자리 바꾸기",value:"행과 열 교환"},{label:"출력",value:"행 3 · 열 37"}]} />
  </section>
<section id="case" data-teach-level="0" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">3. 한 행이 64칸이면 입력 2,371번은 출력 229번으로 간다</h2>
  <TableCoordViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">가로와 세로가 모두 64칸인 표를 가정한다. 한 칸은 4바이트다. 행을 차례로 이어 저장하고 번호는 0부터 센다. 입력의 37행 3열을 골라 보자.</p>
<p className="leading-8">입력 번호는 37 × 64 + 3 = 2,371이다. 출력에서 3행 37열로 옮기면 3 × 64 + 37 = 229번이 된다. 원래 값이 7이었다면 출력의 229번에도 7을 써야 한다.</p>
<p className="leading-8">표를 32 × 32칸씩 나누면 이 값은 왼쪽 아래 조각에 들어간다. 조각 안에서 다시 세면 5행 3열이다. 전체 표의 좌표와 조각 안에서의 좌표를 구별해야 같은 값을 추적할 수 있다.</p>
  </div>
  </section>
<section id="picture" data-teach-level="1" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">4. 읽을 때와 쓸 때 모두 이웃한 칸에 접근하려면?</h2>
  <RowColumnViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">작업 32개가 입력에서 한 행을 나란히 읽는다. 이대로 각자 쓰면 결과는 서로 다른 행으로 흩어진다. 그래서 읽어 온 값을 먼저 작은 공동 공간의 같은 행에 놓는다.</p>
<p className="leading-8">모두 값을 놓은 뒤 다른 작업들이 그 공간을 세로로 읽는다. 그 작업들이 쓰는 칸은 출력에서 다시 나란히 놓인다. 값 7은 입력 2,371번에서 공동 공간의 5행 3열을 거쳐 출력 229번으로 간다.</p>
  </div>
  <TransposeExchangeViz />
  </section>
<section id="why" data-teach-level="2" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">5. 함께 쓸 공간을 마련해도 왜 기다려야 할까?</h2>
  <ShortExplainer spec={WAIT} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">
            각자만 볼 수 있는 공간에 값을 두면 다른 작업이 읽어 온 값을 바로 가져올 수 없다. 같은 묶음의 작업들은 함께 쓰는 공간을 통해 값을 주고받는다.
          </p>
<p className="leading-8">함께 쓰는 공간이 있어도 언제 값이 준비될지는 모른다. 다른 작업이 입력에서 값을 가져오기 전에 그 칸을 읽으면 잘못된 값이 나올 수 있다. 모든 작업이 값을 놓을 때까지 기다리는 지점이 필요하다.</p>
<p className="leading-8">함께 쓸 공간으로 복사하고 기다리는 데도 시간이 든다. 요청을 모으거나 같은 값을 여러 번 써서 아끼는 시간이 이보다 길어야 이득이다.</p>
  </div>
  </section>
<section id="names" data-teach-level="3" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">6. 블록이 공유 메모리로 값을 주고받으면 전역 메모리 요청이 모인다</h2>
  <BlockMapViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  </div>
  <div className="my-6 overflow-x-auto rounded-xl border">
  <table className="w-full table-fixed text-left text-sm leading-7">
  <caption className="sr-only">앞에서 본 역할과 이름</caption>
  <tbody>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">전체 입력과 결과를 보관하는 배열</th>
  <td className="block break-words p-3 align-top sm:table-cell">배열은 전역 메모리(global memory)에 둔다. 캐시가 요청을 처리할 수 있어 요청량과 DRAM의 실제 전송량은 다를 수 있다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">함께 배치되어 협력하는 작업 묶음</th>
  <td className="block break-words p-3 align-top sm:table-cell">스레드 블록(thread block)이다. 원본의 한 블록에는 스레드가 32 × 16개 있다. 칩에서 블록을 실행하는 처리 구역은 SM이다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">32개 작업이 명령을 함께 진행하는 묶음</th>
  <td className="block break-words p-3 align-top sm:table-cell">이 묶음을 워프(warp), 워프 안의 자리를 레인(lane)이라 한다. 이 블록에서는 x축으로 이웃한 스레드들이 한 워프를 이룬다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">블록 안에서 값을 함께 두는 공간</th>
  <td className="block break-words p-3 align-top sm:table-cell">공유 메모리(shared memory)다. 프로그램이 복사와 사용 순서를 관리하는 이런 공간을 스크래치패드(scratchpad)라고도 한다. 여기서는 32 × 32칸의 조각인 타일(tile)을 둔다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">모두 놓을 때까지 기다리는 지점</th>
  <td className="block break-words p-3 align-top sm:table-cell">블록 장벽(block barrier)이다. 원본에서는 cg::sync(cta)를, 학습 예제에서는 __syncthreads()를 쓴다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">인접한 주소를 적은 수의 요청으로 묶는 일</th>
  <td className="block break-words p-3 align-top sm:table-cell">이 과정을 코얼레싱(coalescing)이라 한다. 여기서는 전역 메모리에 요청한 주소들이 걸치는 32바이트짜리 섹터(sector)의 수를 센다.</td>
  </tr>
  <tr className="block border-t sm:table-row">
  <th scope="row" className="block p-3 align-top font-medium sm:table-cell sm:w-[30%]">공동 공간에서 병렬로 접근하는 구역</th>
  <td className="block break-words p-3 align-top sm:table-cell">각 구역을 뱅크(bank)라고 한다. 같은 뱅크의 서로 다른 위치에 요청이 몰려 나눠 처리하는 현상이 뱅크 충돌(bank conflict)이다.</td>
  </tr>
  </tbody>
  </table>
  </div>
  </section>
<section id="trace" data-teach-level="4" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">7. 한 스레드가 놓은 7을 다른 스레드가 가져간다</h2>
  <ShortExplainer spec={EXCHANGE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">입력 2,371번은 블록 좌표 (0, 1)에 속한다. 블록 안에서 x가 3이고 y가 5인 스레드가 전체 표의 32 + 5 = 37행 3열을 읽어 그 값을 tile[5][3]에 놓는다.</p>
<p className="leading-8">장벽을 통과한 뒤에는 x가 5이고 y가 3인 스레드가 tile[5][3]을 읽는다. 이 스레드가 맡은 출력은 3행 32 + 5 = 37열, 곧 229번이다. 두 스레드가 같은 칸을 통해 값 7을 주고받았다.</p>
<p className="leading-8">워프 전체가 나란히 한 행을 읽고 출력에서도 한 행에 나란히 쓴다. 이제 타일을 세로로 읽을 때 공유 메모리가 요청 몇 개를 한꺼번에 처리할 수 있는지 알아보자.</p>
  </div>
  <NumericPath title="값 7이 지나가는 곳" steps={[{label:"읽는 스레드 (3, 5)",value:"입력 2,371 → 값 7"},{label:"블록 장벽",value:"tile[5][3]"},{label:"쓰는 스레드 (5, 3)",value:"출력 229 ← 값 7"}]} />
  </section>
<section id="source-naive" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">8. 직접 전치하면 이웃한 스레드의 쓰기 위치가 64칸씩 벌어진다</h2>
  <ShortExplainer spec={DIRECT} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">NVIDIA cuda-samples v13.0의 커밋 3f1c509…에 있는 transposeNaive를 보자. index_in = xIndex + width × yIndex에 xIndex = 3, yIndex = 37, width = 64를 넣으면 2,371이다. index_out = yIndex + height × xIndex로 구한 출력은 229번이다.</p>
<p className="leading-8">같은 워프에서 xIndex만 0부터 31까지 바뀐다. 입력 번호는 2,368부터 2,399까지 이어지지만 출력 번호는 37 + 64 × 레인 번호다. 출력 위치가 64개 원소, 곧 256바이트씩 벌어진다.</p>
<p className="leading-8">원본의 TILE_DIM은 32이고 BLOCK_ROWS는 16이다. 블록당 스레드 512개가 반복문의 i가 0일 때와 16일 때 각각 한 칸씩 맡아 모두 1,024칸을 처리한다. 원본 크기의 초기값은 1,024 × 1,024다. 실행 크기는 장치와 인자에 따라 정한다. 여기서는 함수에 64 × 64를 대입했다.</p>
  </div>
  <CodeViewButton label="transposeNaive · 124~135행" onClick={()=>sidebar.open("naive",codeRefs["naive"])} />
  <CodeViewButton label="원본 크기 조건과 블록 설정 · 410~433행" onClick={()=>sidebar.open("host",codeRefs["host"])} />
  <SourceApplication source="NVIDIA transpose.cu · 129–133행" excerpt="int index_out = yIndex + height * xIndex;" application="37 + 64 × 3 = 229다. 같은 워프의 다음 레인은 출력에서 원소 64개를 건너간 자리에 쓴다." />
  </section>
<section id="source-exchange" data-teach-level="5" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">9. 원본의 154행에서 놓은 값을 160행에서 읽는다</h2>
  <ShortExplainer spec={CODE} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">transposeCoalesced의 154행에 읽는 스레드의 좌표 (3, 5)와 i = 0을 넣으면 tile[5][3] = idata[2371]이다. 157행의 cg::sync(cta)에서 블록 안의 모든 스레드가 복사를 마칠 때까지 기다린다.</p>
<p className="leading-8">160행에서는 쓰는 스레드 (5, 3)가 tile[threadIdx.x][threadIdx.y + i]를 읽는다. 이 식에 좌표를 넣으면 똑같은 tile[5][3]이다. 첨자를 바꾼 덕분에 이 스레드가 값을 받아 출력의 32 + 5 + 3 × 64 = 229번에 쓴다.</p>
<p className="leading-8">쓰는 워프에서 threadIdx.y를 3으로 고정하면 출력 번호는 224 + 레인 번호다. 연속된 float 값 32개가 128바이트에 들어간다. 전역 메모리에 쓰는 요청은 모였지만 타일의 열을 읽을 때는 여전히 원소 32개만큼 간격이 벌어진다.</p>
  </div>
  <CodeViewButton label="타일에 쓰고 기다린 뒤 열 읽기 · 139~162행" onClick={()=>sidebar.open("coalesced",codeRefs["coalesced"])} />
  </section>
<section id="coalescing" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">10. 주소가 걸친 섹터 수로 HBM 전송량까지 알 수 있을까?</h2>
  <SectorCoverageViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">CUDA 13.0.2 Best Practices Guide 10.2.1절은 연산 능력 6.0 이상의 장치에서 워프의 주소를 32바이트 단위로 묶어 설명한다. 레인 32개가 모두 서로 다른 4바이트 값을 쓰고 배열 시작점은 32바이트 경계에 맞는다고 하자.</p>
  <p className="leading-8">직접 전치할 때는 출력 주소가 256바이트씩 떨어져 서로 다른 섹터 32개에 걸친다. 값을 교환한 뒤에는 128바이트가 나란히 정렬돼 섹터 4개에 들어간다. 주소가 걸친 섹터의 총용량은 1,024바이트에서 128바이트로 줄었다.</p>
<p className="leading-8">캐시가 요청을 처리하기도 하고 하위 계층의 전송 방식과 쓰기 정책도 영향을 준다. 따라서 섹터의 총용량만으로 HBM의 실제 전송량을 알 수 없다. 다음 식은 한 명령이 요청한 섹터에서 실제 값이 차지하는 비율을 구한다.</p>
  </div>
  <ExplainedFormula question="요청한 섹터의 용량 중 유효한 바이트는 몇 퍼센트일까?" idea="유효 바이트를 중복 없이 세고 요청 주소가 걸친 섹터의 총용량으로 나눈다." formula={String.raw`\eta=\frac{B_{\mathrm{useful}}}{32\,\mathrm{B}\times T}`} mobileFormula={String.raw`\eta=\frac{B_{\mathrm{useful}}}{32\,\mathrm{B}\times T}`} annotatedFormula={String.raw`\eta=\frac{\overbrace{B_{\mathrm{useful}}}^{\text{겹침 없이 센 유효 바이트}}}{\underbrace{32\,\mathrm{B}\times T}_{\text{섹터의 총용량}}}`} operations={[{expression:"B_{\\mathrm{useful}}",annotation:["여러 레인이 같은 주소를 읽어도 그 바이트는 한 번만 센다."]},{expression:String.raw`32\,\mathrm{B}\times T`,annotation:["섹터 하나의 크기인 32바이트에 서로 다른 섹터 수를 곱한다."]}]} terms={[{symbol:"B_{useful}",name:"유효 바이트",description:"이번에는 서로 다른 float 32개이므로 128바이트다."},{symbol:"T",name:"섹터 수",description:"주소가 걸치는 서로 다른 32바이트 구간의 수다."},{symbol:"η",name:"주소 이용 비율",description:"요청한 구간에서 실제로 쓰는 값이 차지하는 몫이다."}]} assumptions={["연산 능력 6.0 이상에서 이번 float 접근처럼 한 명령에 참여하는 레인을 대상으로 한다.","정렬과 주소 중복을 먼저 확인한다. 실제 DRAM 전송량은 별도로 재야 한다."]} interpretation="직접 전치할 때는 128 ÷ (32 × 32) = 12.5%다. 교환 뒤에는 128 ÷ (32 × 4) = 100%다. 연속된 128바이트도 시작점이 4바이트 어긋나면 섹터 5개에 걸칠 수 있다." />
  </section>
<section id="bank-conflict" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">11. 같은 열에 있는 32개 주소가 뱅크 하나로 몰린다</h2>
  <BankConflictViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">연속된 32비트 워드(word)를 공유 메모리의 뱅크 32개에 차례로 놓는다고 하자. 배열이 뱅크 0에서 시작한다면 워드 번호를 32로 나눈 나머지가 뱅크 번호다. 시작 뱅크를 바꿔도 같은 뱅크로 몰리는 관계는 그대로다.</p>
<p className="leading-8">원본의 tile[32][32]에서 고른 값을 읽는 워프는 tile[레인 번호][3]을 요청한다. 워드 번호는 32 × 레인 번호 + 3이다. 32개 주소가 모두 뱅크 3에 속한다. 주소는 서로 다르므로 요청을 나눠 처리해야 한다.</p>
<p className="leading-8">모든 레인이 tile[5][3] 한 곳을 읽는다면 같은 값을 나눠 받을 수 있다. 이를 브로드캐스트(broadcast)라 한다. 같은 뱅크의 여러 주소로 몰리는 경우와 구별한다. 여러 레인이 한 주소에 동시에 쓸 때의 정답까지 보장하지는 않는다.</p>
  </div>
  <ExplainedFormula question="4바이트짜리 값은 어느 뱅크에 들어갈까?" idea="바이트 위치로 워드 번호를 구한 다음 뱅크 32개를 한 바퀴 돌고 남은 번호를 찾는다." formula={String.raw`\operatorname{bank}(a)=\left\lfloor\frac{a}{4\,\mathrm{B}}\right\rfloor\bmod32`} mobileFormula={String.raw`\operatorname{bank}(a)=\left\lfloor\frac{a}{4\,\mathrm{B}}\right\rfloor\bmod32`} annotatedFormula={String.raw`\operatorname{bank}(a)=\underbrace{\left\lfloor\frac{a}{4\,\mathrm{B}}\right\rfloor}_{\text{워드 번호}}\underbrace{\bmod32}_{\text{뱅크 위치}}`} operations={[{expression:String.raw`\left\lfloor\frac{a}{4\,\mathrm{B}}\right\rfloor`,annotation:["시작점부터의 바이트 수를 4로 나눠 워드 위치를 구한다."]},{expression:String.raw`\bmod32`,annotation:["32로 나눈 나머지가 뱅크 번호다."]}]} terms={[{symbol:"a",name:"바이트 위치",description:"뱅크 0으로 정한 기준점에서 떨어진 바이트 수다."},{symbol:"4 B",name:"워드 한 개의 크기",description:"이 예의 float 한 개가 차지하는 크기다."},{symbol:"32",name:"뱅크 수",description:"32비트 접근 모형에서 병렬로 접근할 수 있는 구역 수다."}]} assumptions={["같은 워프에서 한 메모리 명령에 참여하는 레인을 비교한다.","자료형 크기와 벡터 명령, 세대에 따라 요청을 나누는 방식이 달라진다. 대상 장치의 문서와 분석 도구로 확인한다.","같은 워드를 읽으면 브로드캐스트가 가능하다."]} interpretation="워드 0과 32, 64는 모두 뱅크 0이다. 워드 0과 33, 66은 뱅크 0과 1, 2다. 이번 열에서 3과 35, 67은 모두 뱅크 3에 속한다." />
  </section>
<section id="padding" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">12. 한 행에 한 칸을 더 두면 열을 읽을 때 뱅크가 갈린다</h2>
  <BankPaddingViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">같은 파일의 transposeNoBankConflicts는 170행에서 tile[TILE_DIM][TILE_DIM + 1]을 만든다. 실제 데이터 32칸 옆에 빈칸을 하나 둬 다음 행이 원소 33개 뒤에서 시작한다. 이런 여분의 공간이 패딩(padding)이다.</p>
<p className="leading-8">tile[레인 번호][3]의 워드 번호가 33 × 레인 번호 + 3으로 바뀐다. 뱅크 번호는 (레인 번호 + 3)을 32로 나눈 나머지다. 32개 레인이 모두 다른 뱅크를 읽는다. tile[5][3]은 워드 168로 뱅크 8에 속한다. 타일 안의 좌표와 출력 229번은 그대로다.</p>
<p className="leading-8">float를 32 × 32개 두면 4,096바이트, 32 × 33개 두면 4,224바이트다. 블록당 128바이트가 늘었다. 타일을 여러 개 보관할 때 이 차이로 한 SM에 머무는 블록 수가 줄 수 있으니 충돌과 전체 실행 시간을 함께 비교한다.</p>
  </div>
  <CodeViewButton label="패딩을 더한 원본 · 166~189행" onClick={()=>sidebar.open("padded",codeRefs["padded"])} />
  <CodePanel title="CUDA 예제 · 첫 열의 간격 32와 33" code={paddingCode} />
  </section>
<section id="reuse" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">13. 입력 한 조각을 여덟 번 쓰면 얼마나 덜 읽을까?</h2>
  <ReusePassViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">전치에서는 값을 전달하는 순서를 바꿨다. 같은 입력을 거듭 읽는 작업에서는 공유 메모리를 이용해 읽는 횟수도 줄일 수 있다. 입력 128바이트를 여덟 차례 사용하고 마지막에 결과 128바이트를 한 번 쓴다고 하자.</p>
  <p className="leading-8">여기서 한 차례는 조각 전체를 쓰는 계산이다. 원소 하나에 하는 연산과 구분한다. 매번 읽으면 입력 요청이 8 × 128 = 1,024바이트다. 한 번 가져와 보관하면 입력 요청은 128바이트다. 출력 128바이트는 따로 센다.</p>
<p className="leading-8">한 번 가져와 마지막에 한 번 쓰면 256바이트를 여덟 차례로 나눠 차례당 32바이트가 된다. 반복해서 읽은 값을 이미 캐시에서 찾았거나 컴파일러가 중복된 읽기를 합쳤다면 실제 전송량은 이 비율대로 줄지 않을 수 있다.</p>
  </div>
  <ExplainedFormula question="조각을 한 차례 쓸 때 전역 메모리 요청량을 얼마로 잡을까?" idea="처음 가져온 입력과 마지막에 쓴 출력을 더하고 조각 전체의 사용 횟수로 나눈다." formula={String.raw`b_{\mathrm{pass}}\approx\frac{B_{\mathrm{load}}+B_{\mathrm{store}}}{R}`} mobileFormula={String.raw`b_{\mathrm{pass}}\approx\frac{B_{\mathrm{load}}+B_{\mathrm{store}}}{R}`} annotatedFormula={String.raw`b_{\mathrm{pass}}\approx\frac{\overbrace{B_{\mathrm{load}}}^{\text{한 번 가져오기}}+\overbrace{B_{\mathrm{store}}}^{\text{마지막 한 번 쓰기}}}{\underbrace{R}_{\text{조각 전체를 쓰는 횟수}}}`} operations={[{expression:"B_{\\mathrm{load}}+B_{\\mathrm{store}}",annotation:["같은 구간에서 입력과 최종 출력의 요청량을 더한다."]},{expression:"R",annotation:["조각 전체를 몇 차례 썼는지 세어 그 수로 나눈다."]}]} terms={[{symbol:"B_{load}",name:"가져온 입력",description:"이번 예에서는 128바이트다."},{symbol:"B_{store}",name:"기록한 출력",description:"여덟 차례 사용한 뒤 한 번 기록한 128바이트다."},{symbol:"R",name:"조각 사용 횟수",description:"입력 조각 전체를 쓰는 계산 여덟 차례다."}]} assumptions={["캐시 적중과 요청 구간에 남는 바이트는 고려하지 않는다.","중간 결과도 매번 전역 메모리에 쓴다면 그 양을 분자에 더한다.","공유 메모리를 배정하고 복사하고 기다리는 비용과 SM에서 차지하는 자원은 따로 살핀다."]} interpretation="(128 + 128) ÷ 8 = 32바이트다. 한 번만 쓰면 R = 1이다. 다시 읽는 양을 줄일 수 없고 복사할 일만 늘 수 있다." />
  </section>
<section id="boundary" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">14. 범위를 벗어나도 블록 장벽에는 도달해야 한다</h2>
  <BoundaryTileViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">원본의 호스트 코드는 정사각형과 32의 배수 조건을 확인한다. 64 × 64는 두 조건에 맞는다. 이 커널이 임의의 너비와 높이에서 경계를 처리해 주지는 않는다.</p>
<p className="leading-8">아래의 전치 예제는 블록 크기를 32 × 32로 바꾼 별도 코드다. 먼저 장치와 커널이 블록당 스레드 1,024개를 허용하는지 확인한다. 읽기 전에 입력의 두 축을, 쓰기 전에 출력의 두 축을 검사한다. 블록 장벽은 조건문 밖에 둔다. 맡은 원소가 없는 스레드도 다른 스레드가 읽을 값을 모두 준비할 때까지 함께 기다린다.</p>
  <p className="leading-8">
            출력 좌표가 ox &lt; h와 oy &lt; w를 만족한다면 원래 입력의 행은 ox, 열은 oy다. 이 값은 입력 조건도 만족하므로 읽어 둔 값이다. 타일 전체가 찼다고 가정하는 다른 계산을 넣는다면 초기화와 경계 처리를 따로 해야 한다.
          </p>
  </div>
  <CodePanel title="변형 예제 · 32 × 32 블록과 두 축의 경계 검사" code={transposeCode} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">다음 코드는 블록의 첫 자리에서 왼쪽 값을 0으로 둔다. 같은 블록 안에서만 이웃을 더하는 규칙이다. 배열 전체에서 바로 앞 원소를 더하려면 앞 블록의 마지막 값을 읽는 처리가 필요하다. 동적 공유 메모리의 크기는 블록당 스레드 수에 float 하나의 크기를 곱해 정한다.</p>
  </div>
  <CodePanel title="변형 예제 · 블록 안에서 이웃의 값 다시 쓰기" code={tileCode} />
  </section>
<section id="aos-soa" data-teach-level="6" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">15. x만 모아 놓으면 값 사이의 간격은 어떻게 바뀔까?</h2>
  <AosSoaViz />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">한 기록에 위치 x와 y, z, 질량 mass가 있고 각각 float라고 하자. 기록 하나는 16바이트다. 작업 32개가 서로 다른 기록의 x만 읽으면 주소가 16바이트씩 떨어져 있다. 정렬된 512바이트 구간의 섹터 16개에서 쓰는 양은 128바이트다. 이용 비율은 25%다.</p>
<p className="leading-8">x만 별도 배열에 모으면 간격이 4바이트로 줄어든다. 같은 값 32개가 정렬된 섹터 4개에 들어가 이용 비율이 100%가 된다. 기록별로 묶는 방식은 구조체 배열(AoS), 항목별로 배열을 만드는 방식은 배열 구조체(SoA)라고 부른다.</p>
<p className="leading-8">
            한 작업이 기록의 모든 항목을 곧바로 쓴다면 기록별 배치도 유용하다. AoSoA는 몇 개씩 기록을 묶고 묶음 안에서 항목별로 배열을 둔다. 같은 항목이 이어지면서 관련 기록들도 가깝게 놓인다. 어떤 항목을 읽고 다음 계산에서 어떻게 접근하는지에 따라 배치를 고른다.
          </p>
<p className="leading-8">아래 CUDA 예제에서 주소 간격을 비교할 수 있다. 배치를 바꾸는 비용도 포함해 같은 작업이 끝나는 시간을 비교한다. CPU와 GPU가 매번 서로 다른 배치를 요구한다면 변환하는 시간이 커널에서 절약한 시간보다 길 수 있다.</p>
  </div>
  <CodePanel title="CUDA 예제 · 같은 항목의 간격 16바이트와 4바이트" code={layoutCode} />
  </section>
<section id="limits" data-teach-level="7" className="scroll-mt-20">
  <h2 className="mb-6 text-2xl font-bold">16. 요청 수가 줄었을 때 전체 시간도 줄었을까?</h2>
  <ShortExplainer spec={VERIFY} />
  <div className="prose prose-neutral max-w-none dark:prose-invert">
  <p className="leading-8">값 7이 입력 2,371번에서 공유 메모리를 거쳐 출력 229번으로 갔다. 먼저 쓰는 스레드를 바꿔 전역 메모리 요청을 모았다. 이어서 한 행에 빈칸을 더해 공유 메모리에서 같은 열을 읽을 때 생기는 충돌을 줄였다. 두 변화가 일어난 곳은 서로 다르다.</p>
<p className="leading-8">GPU와 입력, 컴파일러와 옵션을 맞춘다. 전역 메모리에 요청한 섹터 수와 실제 DRAM 전송량을 따로 기록하고 공유 메모리의 뱅크 충돌과 장벽 대기를 살핀다. 레지스터와 공유 메모리 사용량, 점유율이 달라졌는지도 확인한다.</p>
<p className="leading-8">예비 실행을 끝낸 뒤 커널 시간과 프로그램 전체의 완료 시간을 여러 번 비교한다. 캐시에서 반복 읽기를 처리하거나 계산이 더 오래 걸리면 공유 메모리의 이득이 작을 수 있다. 입력이 작을 때는 복사와 대기에 드는 비용이 더 클 수 있다.</p>
<p className="leading-8">여기서는 고정된 원문의 주소 계산을 검산했다. 실제 CUDA 장치에서 걸린 시간은 측정하지 않았다. 자료형과 GPU 세대, 메모리 명령이 바뀌면 요청이 어떻게 나뉘는지도 다시 확인한다.</p>
  </div>
  <span id="paper-cuda-memory" className="scroll-mt-20" />
  <CitationBlock source="NVIDIA CUDA C++ Best Practices Guide 13.0.2 · 10.2.1·10.2.3" citeKey={1} href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-best-practices-guide/index.html">32바이트 단위의 접근과 정렬, 뱅크와 브로드캐스트의 조건을 같은 주소 계산에 적용한다.</CitationBlock>
  <CitationBlock source="NVIDIA cuda-samples v13.0 · transpose.cu 고정 원문" citeKey={2} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/6_Performance/transpose/transpose.cu">원본의 크기 조건과 세 커널을 보존하고 각 함수에 64 × 64를 대입했다.</CitationBlock>
  <p className="leading-8">작업 번호와 실행 묶음은 <Link to="/cs/gpu/cuda-thread-hierarchy">스레드 계층</Link>에서, 여러 요청의 완료 순서는 <Link to="/cs/gpu/cuda-sync-streams">동기화와 스트림</Link>에서 살펴본다.</p>
  </section>
<ReviewPrompts questions={["입력 37행 3열의 값을 읽는 스레드와 출력에 쓰는 스레드는 각각 누구일까? 어느 타일 칸을 거칠까? (7절과 9절)","전역 메모리에 나란히 써도 공유 메모리에서 열을 읽을 때 왜 충돌이 생길까? 패딩을 더하면 뱅크 번호가 어떻게 될까? (11절과 12절)","128바이트를 여덟 차례 쓰는 예에서 차례당 32바이트로 HBM 전송량까지 알 수 없는 이유는 무엇일까? (10절과 13절)"]} />
<CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{cuda:{id:"cuda",label:"NVIDIA cuda-samples · v13.0",badgeClass:"bg-sky-50 border-sky-300 text-sky-800"}}} />
</div>;}
