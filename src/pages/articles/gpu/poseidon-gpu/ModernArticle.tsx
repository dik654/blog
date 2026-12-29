import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROFILE, RATE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { PoseidonKernelViz } from "./PoseidonKernelViz";
import RoundLaneViz from "./viz/RoundLaneViz";
import TreeFrontierViz from "./viz/TreeFrontierViz";

const POSEIDON = "https://www.usenix.org/system/files/sec21-grassi.pdf";
const FILECOIN = "https://spec.filecoin.io/algorithms/crypto/poseidon/";
const ICICLE = "https://dev.ingonyama.com/api/cpp/hash";

export default function ModernPoseidonGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">포세이돈의 계산 결과 대조</p>
        <h2 className="text-3xl font-bold tracking-tight">같은 잎에서 시작했는데 왜 뿌리값이 다를까</h2>
        <PoseidonKernelViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">입력이 같아도 사용하는 유한체와 상수, 행렬이 다르면 뿌리값이 달라질 수 있다. GPU가 계산한 결과를 같은 설정으로 실행한 CPU와 회로의 결과에 맞춰 본 뒤 묶음의 처리량을 잰다.</p>
      <p>17로 나눈 나머지를 쓰는 작은 예에서 한 차례의 계산을 살펴본다. (1, 2, 3)에 상수를 더하고 각 값을 다섯 제곱한 뒤 세 칸을 행렬로 섞는다. 세 단계의 이름은 각각 ARK, S박스, 혼합이다. 순서를 확인하기 위한 교육용 예시다.</p>
      <p>증명을 만들 때 회로를 만족하는 증인의 값이 해시와 머클 트리의 입력이 된다. 트리의 뿌리값은 증명할 내용에 들어간다. <a className="text-primary hover:underline" href="/cs/crypto/poseidon-hash">포세이돈 해시</a> 글에서 스펀지 구조와 하데스의 계산 원리, 보안 전제를 다룬다. 여기서는 GPU에서 여러 입력과 트리의 같은 층을 처리할 때 결과를 확인하는 방법을 본다.</p>
      <p>예컨대 α=5, RF=8, RP=57은 모든 포세이돈 구현이 공유하는 값이 아니다. 소수체와 상태의 폭, 목표로 정한 보안 수준에 따라 설정이 달라진다. 최적화된 상수와 희소 행렬도 같은 판의 규칙으로 만든 것을 함께 쓴다.</p>
      <ContentBoundary article="poseidon-gpu" />
    </section>

    <section id="parameter-artifact" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 설정 대조</p>
        <h2 className="mt-2 text-2xl font-bold">같은 계산인지 확인하려면 무엇을 기록할까</h2>
        <ShortExplainer spec={PROFILE} />
      </header>
      <p>법으로 쓸 소수와 상태 폭 t, 입출력에 쓰는 칸 수와 나머지 내부 칸 수를 기록한다. 용도를 구분하는 표식도 남긴다. S박스의 지수 α와 전체 및 부분 라운드 수, 라운드별 상수도 필요하다.</p>
      <p>혼합에 쓰는 MDS 행렬과 최적화된 희소 행렬, 상수와 행렬을 만든 프로그램의 판본도 함께 적는다. 입력을 표현한 유한체가 설정과 다르면 커널을 실행하기 전에 거절한다.</p>
      <ExplainedFormula question="어떤 설정으로 계산했는지 어떻게 구별할까?" idea={<>계산 설정과 상수 및 행렬의 바이트를 같은 규칙으로 기록해 요약값을 만든다. 용도를 구분하는 표식도 호출할 때 따로 맞춘다.</>} mobileFormula={"\\begin{aligned}A_P=H(&p\\|t\\|r\\|c\\\\&\\|\\alpha\\|R_F\\|R_P\\\\&\\|H(C)\\|H(M)\\|v)\\end{aligned}"} formula={String.raw`A_P=H(p\|t\|r\|c\|\alpha\|R_F\|R_P\|H(C)\|H(M)\|v)`}
      annotatedFormula={String.raw`A_P=H(\underbrace{p\|t\|r\|c}_{\text{유한체와 상태 폭}}\|\underbrace{\alpha\|R_F\|R_P}_{\text{지수와 라운드 수}}\|\underbrace{H(C)\|H(M)}_{\text{상수와 행렬}}\|\underbrace{v}_{\text{판본}})`}
      operations={[
  { expression: String.raw`p\|t\|r\|c`, annotation: ["법과 상태의 폭을 적는다.","입출력에 쓰는 폭과 나머지 폭을 수치로 남긴다."] },
  { expression: String.raw`\alpha\|R_F\|R_P`, annotation: ["S박스의 지수와 전체 및 부분 라운드 수를 적는다.","부분 라운드 수만 달라도 다른 설정으로 구분한다."] },
  { expression: String.raw`H(C)\|H(M)`, annotation: ["라운드별 상수와 MDS 및 희소 행렬을 대조한다.","원소 하나가 바뀌어도 이전 캐시는 쓰지 않는다."] },
]} terms={[
        {symbol:"A_P",name: "설정 식별자", description: "포세이돈의 어떤 설정을 썼는지 구별하는 요약값이다."},
        {symbol:"H",name: "요약 함수", description: "길이를 명시한 표준 표현에 적용하는 해시 함수의 판본을 고정한다."},
        {symbol:"p",name: "법", description: "상태의 각 값이 속한 유한체의 소수 p다."},
        {symbol:"t",name: "상태 폭", description: "한 상태에 담는 유한체 원소의 수다."},
        {symbol:"r,c",name: "입출력 폭과 내부 폭", description: "입출력에 쓰는 칸 수 r과 내부에 남겨 두는 칸 수 c다. 더하면 전체 폭 t가 된다."},
        {symbol:"\\alpha",name: "S박스의 지수", description: "지정한 설정에서 비선형 연산에 쓰는 지수다."},
        {symbol:"R_F,R_P",name: "라운드 수", description: "전체 라운드 수와 부분 라운드 수다."},
        {symbol:"C",name: "라운드별 상수", description: "라운드와 칸마다 정한 유한체 원소다."},
        {symbol:"M",name: "혼합 행렬", description: "MDS와 해당 설정의 사전 변환 행렬 및 희소 행렬을 바이트로 표현한 값이다."},
        {symbol:"v",name: "판본", description: "설정 생성기와 규격, 장치 구현이 쓰는 자료 형식의 판본이다."},
      ]} assumptions={["항목마다 자료형과 길이, 바이트 순서를 정한 표준 표현을 쓴다.","Security는 원 논문의 parameter-generation assumptions와 선택한 audited profile에 귀속하며 digest 자체가 안전성을 증명하지 않습니다."]} interpretation="p와 t가 같아도 부분 라운드 수나 상수 하나가 달라지면 설정 식별자가 달라진다. 새 회로 설정에는 예전 GPU 캐시를 쓰지 않는다." />
      <div id="paper-poseidon-gpu-theory"><CitationBlock type="paper" citeKey={1} source="Grassi et al. · Poseidon (USENIX Security 2021)" href={POSEIDON}><p><strong>문제:</strong> Prime-field proof systems 안에서 constraint 비용이 낮으면서 분석 가능한 hash/permutation이 필요합니다.</p><p><strong>핵심 기여:</strong> HADES full/partial round strategy, parameter/security analysis와 Poseidon construction을 제시합니다.</p><p><strong>중요 가정:</strong> 선택한 field·width·security target과 논문의 attack model·parameter generation을 전제로 합니다.</p><p><strong>근거 범위:</strong> Poseidon 수학과 parameter rationale입니다.</p><p><strong>일반화 금지:</strong> 특정 CUDA mapping·고정 round 수·고정 GPU speedup을 보장하지 않습니다.</p></CitationBlock></div>
    </section>

    <section id="round-kernel" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 한 라운드</p>
        <h2 className="mt-2 text-2xl font-bold">상수를 더하고 거듭제곱한 뒤 행렬로 섞는다</h2>
        <RoundLaneViz />
      </header>
      <p>한 스레드가 상태를 전부 맡을 수도 있고 여러 스레드가 한 칸씩 나눠 맡을 수도 있다. 묶음의 크기와 상태 폭, 레지스터 사용량과 행렬 전송량을 함께 측정해 정한다.</p>
      <p>전체 라운드에서는 모든 칸에 S박스를 적용한다. 부분 라운드에서는 지정한 칸에만 적용한다. 여러 스레드가 값을 나누어 만든다면 함께 섞기 전에 필요한 값이 모두 준비될 때까지 기다린다.</p>
      <p>아이시클 4.0.0판의 문서에서 여러 입력의 해시를 함께 구하는 방법과 용도 표식을 확인할 수 있다. CUDA 커널 내부의 작업 배치가 얼마나 효율적인지는 별도로 측정해야 한다.</p>
      <ExplainedFormula question="한 라운드를 어떤 세 단계로 읽을까?" idea={<>칸마다 정해진 상수를 더한다. 해당 차례에 지정한 칸에 S박스를 적용한다. 그다음 행렬로 섞어서 모든 출력 칸을 채운다.</>} mobileFormula={"x_i'=\\sum_{j=0}^{t-1}M_{ij}\\,S_r(x_j+C_{r,j})"} formula={String.raw`x_i'=\sum_{j=0}^{t-1}M_{ij}\,S_r(x_j+C_{r,j})`}
      annotatedFormula={String.raw`x_i'=\sum_{j=0}^{t-1}\underbrace{M_{ij}}_{\text{세 번째로 섞기}}\,\underbrace{S_r}_{\text{두 번째로 S박스 적용}}(\underbrace{x_j+C_{r,j}}_{\text{첫 번째로 상수 더하기}})`}
      operations={[
  { expression: String.raw`x_j+C_{r,j}`, annotation: ["r번째 라운드의 상수를 각 칸에 더한다."] },
  { expression: String.raw`S_r`, annotation: ["전체 라운드에서는 모든 칸을 거듭제곱한다.","부분 라운드에서는 정한 칸만 거듭제곱한다.","α가 5인 예에서 x²과 x⁴을 구한 뒤 x⁴에 x를 곱한다."] },
  { expression: String.raw`\sum_{j=0}^{t-1}M_{ij}`, annotation: ["행렬의 각 행으로 출력 한 칸을 만든다.","스레드들이 나눠 맡은 값이 다 준비됐는지 확인한다."] },
]} terms={[
        {symbol:"x_i'",name: "다음 상태의 값", description: "라운드를 마친 뒤 i번 칸에 들어가는 유한체 원소다."},
        {symbol:"i",name: "출력 번호", description: "혼합 행렬에서 읽을 행이자 출력 칸의 번호다."},
        {symbol:"j",name: "입력 번호", description: "섞기 전에 읽을 상태의 칸 번호다."},
        {symbol:"t",name: "상태 폭", description: "정해진 설정에서 상태 하나에 들어 있는 칸 수다."},
        {symbol:"M_{ij}",name: "혼합 계수", description: "지정한 원래 행렬이나 변환한 행렬의 i행 j열에 있는 값이다."},
        {symbol:"S_r",name: "S박스 적용 규칙", description: "전체 라운드는 모든 칸에, 부분 라운드는 정해진 칸에만 거듭제곱을 적용한다."},
        {symbol:"x_j",name: "현재 상태의 값", description: "라운드를 시작하기 전 j번 칸에 담긴 원소다."},
        {symbol:"C_{r,j}",name: "라운드 상수", description: "r번 라운드에서 j번 칸에 더할 상수다."},
        {symbol:"r",name: "라운드 번호", description: "해당 차례에 S박스를 적용할 칸과 더할 상수를 정한다. 앞 식의 입출력 폭과 구별한다."},
      ]} assumptions={["같은 유한체에서 표준 표현이나 몽고메리 표현 중 하나로 맞춘다. 행렬과 상수의 변환 방식이 짝을 이뤄야 한다.","스레드끼리 상태를 공유할 때는 필요한 값을 기다린다. 한 스레드가 모두 맡으면 이 대기 단계가 없어도 된다."]} interpretation="α가 5인 예에서는 y=x², z=y², x⁵=z×x이므로 곱셈은 세 번이다. 다른 설정에서는 선택한 지수를 확인한다." />
      <div id="paper-filecoin-poseidon"><CitationBlock type="code" citeKey={2} source="Filecoin Specification · Poseidon" href={FILECOIN}><p><strong>파일코인의 포세이돈 규격</strong>은 최적화 전후의 상수와 사전 변환 및 희소 행렬을 사용하는 순서를 설명한다. 파일코인이 지정한 설정과 해당 규격의 현재 상태를 함께 확인한다.</p><p>문서에 적힌 검토 상태와 주의 사항을 따른다. 이 문서만으로 보안 감사가 완료됐다거나 다른 설정과 GPU 계산의 정확성까지 보장된다고 볼 수 없다.</p></CitationBlock></div>
    </section>

    <section id="batch-tree" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 머클 트리</p>
        <h2 className="mt-2 text-2xl font-bold">잎이 여덟 개면 어느 층에서 네 작업이 생길까</h2>
        <TreeFrontierViz />
      </header>
      <p>
            잎 가까이에서는 동시에 계산할 해시가 많다. 뿌리로 갈수록 작업이 줄어든다. 부모는 정해진 순서대로 자식의 값이 모두 준비된 뒤에 계산한다.
            잎과 내부 노드의 용도 표식, 부모가 받을 자식 수, 마지막 묶음의 빈칸을 채우는 규칙을 맞춘다.
            한 가지라도 다르면 같은 잎에서 시작해도 뿌리값이 달라질 수 있다.
          </p>
      <ExplainedFormula question="층마다 부모의 해시를 몇 번 계산할까?" idea={<>부모 하나가 자식을 최대 a개 받는다. 마지막 묶음의 빈칸을 채우는 규칙이라면 현재 노드 수를 a로 나누고 올린 값이 다음 층의 작업 수다.</>} mobileFormula={"N_{\\ell+1}=\\left\\lceil\\frac{N_\\ell}{a}\\right\\rceil"} formula={String.raw`N_{\ell+1}=\left\lceil\frac{N_\ell}{a}\right\rceil`}
      annotatedFormula={String.raw`\underbrace{N_{\ell+1}}_{\text{다음 층의 작업 수}}=\left\lceil\frac{\underbrace{N_\ell}_{\text{현재 노드 수}}}{\underbrace{a}_{\text{부모당 자식 수}}}\right\rceil`}
      operations={[
  { expression: String.raw`\left\lceil\frac{N_\ell}{a}\right\rceil`, annotation: ["자식 a개마다 부모 하나가 필요하다.","잎 여덟 개를 둘씩 묶으면 4개, 2개, 1개로 준다.","일곱 개라면 마지막 자식을 어떻게 처리할지 정해야 한다."] },
]} terms={[
        {symbol:"N_\\ell",name: "현재 층의 노드 수", description: "부모가 받을 자식의 해시 개수다."},
        {symbol:"N_{\\ell+1}",name: "다음 층의 작업 수", description: "새로 계산할 부모의 포세이돈 상태 수다."},
        {symbol:"a",name: "부모당 자식 수", description: "부모 노드가 순서대로 받는 자식의 수다."},
        {symbol:"\\ell",name: "층 번호", description: "잎을 0층으로 놓고 뿌리 쪽으로 세어 올라간다."},
        {symbol:"\\lceil\\cdot\\rceil",name: "올림", description: "덜 찬 마지막 묶음도 규칙에 맞게 채우면 작업 하나로 센다."},
      ]} assumptions={["빈칸을 채우는 규칙이나 정해진 개수와 다를 때 거절하는 조건을 명시한다. 잎과 내부 노드의 용도 표식도 고정한다.","자식의 출력과 완료 이벤트가 모두 준비된 뒤 부모를 계산한다."]} interpretation="잎 여덟 개를 둘씩 묶으면 8→4→2→1이다. 일곱 개는 노드 수를 4로 올려 세는 것만으로 뿌리값을 정할 수 없다." />
      <div id="paper-icicle-poseidon"><CitationBlock type="code" citeKey={3} source="ICICLE v4.0.0 · Hashing Logic" href={ICICLE}><p><strong>아이시클 4.0.0판의 해시 설명서</strong>는 해시 계산을 준비한 뒤 묶음 크기와 용도 표식을 설정하는 방법을 다룬다. CPU와 GPU의 실행 경로도 구분한다.</p><p>실제로 지원하는 유한체와 상태 폭, 설치한 장치 구현을 확인한다. 호출 규약에서 모든 커널의 내부 배치와 지원 폭, 일정한 처리량을 알 수는 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 처리량</p>
        <h2 className="mt-2 text-2xl font-bold">1,024개 중 네 개가 틀리면 몇 개를 셀까</h2>
        <ShortExplainer spec={RATE} />
      </header>
      <p>표준 범위의 0과 1, 최댓값을 넣는다. 폭과 라운드 수, 상수와 용도 표식이 맞지 않거나 입력이 범위 밖인 경우를 확인한다. 비어 있거나 덜 찬 묶음, 잎의 순서가 바뀐 입력, 잘못 채운 빈칸과 잘못된 이벤트 순서도 시험한다.</p>
      <p>메모리 부족과 시간 초과도 실패로 기록한다. 라운드별 중간값과 전체 해시, 트리의 뿌리값을 CPU 기준 구현과 회로에 맞춰 본다. 마지막에는 검증기가 같은 공개 뿌리값을 승인하는지 확인한다.</p>
      <ExplainedFormula question="검증 결과를 반영한 처리량은 얼마일까?" idea={<>기준값과 뿌리값이 일치하고 증명까지 검증된 상태만 센다. 전송과 커널 실행, 동기화를 포함해 같은 구간에서 잰 시간 T로 나눈다.</>} mobileFormula={"\\begin{aligned}T&=T_{H2D}+T_{kernel}\\\\&\\quad+T_{D2H}+T_{sync}\\\\R_P&=N_{states}^{verified}/T\\end{aligned}"} formula={String.raw`R_P=\frac{N_{states}^{verified}}{T_{H2D}+T_{kernel}+T_{D2H}+T_{sync}}`}
      annotatedFormula={String.raw`R_P=\frac{\underbrace{N_{states}^{verified}}_{\text{검증을 통과한 수}}}{\underbrace{T_{H2D}+T_{kernel}+T_{D2H}+T_{sync}}_{\text{같은 구간의 경과 시간}}}`}
      operations={[
  { expression: String.raw`N_{states}^{verified}`, annotation: ["검증을 통과한 상태만 센다.","1,024개 중 네 개가 틀리면 1,020개다."] },
  { expression: String.raw`T_{H2D}+T_{kernel}+T_{D2H}+T_{sync}`, annotation: ["양방향 전송과 계산, 완료 확인 시간을 모두 더한다.","1,020개를 2ms로 나누면 초당 510,000개다.","실패를 빼지 않으면 초당 512,000개로 잘못 센다."] },
]} terms={[
        {symbol:"R_P",name: "유효 처리량", description: "1초에 검증을 통과한 독립된 포세이돈 상태의 수다. 앞 식에서 같은 기호가 가리킨 부분 라운드 수와 구분한다."},
        {symbol:"N_{states}^{verified}",name: "검증한 상태의 수", description: "지정한 기준 구현과 같은 결과를 내고 검사를 통과한 수다."},
        {symbol:"T_{H2D}",name: "입력 전송 시간", description: "호스트에서 장치로 입력과 설정을 보내는 시간이다."},
        {symbol:"T_{kernel}",name: "커널 실행 시간", description: "준비 실행 뒤 이벤트로 잰 라운드와 묶음의 실행 시간이다."},
        {symbol:"T_{D2H}",name: "결과 전송 시간", description: "필요한 결과를 호스트로 가져오는 시간이다."},
        {symbol:"T_{sync}",name: "동기화 시간", description: "완료 여부와 비동기 오류를 확인하는 시간이다."},
      ]} assumptions={["유한체와 설정, 묶음 크기, 트리의 모양과 장치 구현의 커밋 식별자를 맞춘다. 중앙값과 95백분위수, 최대 메모리 사용량을 남긴다.","결과를 장치에 두는 경우 호스트로 되가져오는 단계를 생략했다고 기록하고 증명 전체의 시간도 따로 잰다."]} interpretation="검증을 통과한 1,020개를 2ms에 처리하면 초당 510,000개다. 네 개가 틀린 이 구현은 배포하지 않는다." />
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 대조할까?</strong> 설정과 라운드의 각 기호, 다섯 제곱을 계산하는 예를 확인한다. 스레드 간 대기와 묶음 크기, 트리의 층별 작업과 덜 찬 묶음의 규칙을 점검한다. 기준값과 처리량을 비교하고 실패할 때 돌아갈 이전 판을 정한다.</aside>
    </section>
  </article>;
}
