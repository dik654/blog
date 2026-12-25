import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MAGLEV_FILL_SHORT } from "./viz/fill.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const POPULATE = `# (설명용 의사 코드) 서버 N대의 선호 순서로 크기 M짜리 표를 채웁니다
for 서버 i:  next[i] = 0                 # 서버 i가 다음에 볼 선호 순서의 자리
for 칸 j:    entry[j] = 비어 있음
n = 0                                    # 지금까지 채운 칸 수
loop:
  for 서버 i in (A, B, C 순서):
    c = permutation[i][next[i]]          # 서버 i가 가장 선호하는 칸
    while entry[c] 이 이미 찼다:
      next[i] += 1
      c = permutation[i][next[i]]        # 찼으면 다음 선호 칸으로
    entry[c] = i;  next[i] += 1;  n += 1
    if n == M: return entry              # 표가 다 찼다`;

/** 본문 대응: maglev-table → forwarding. 숫자는 ../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자. */
export default function Table() {
  return (
    <>
      <section id="maglev-table" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 서버마다 선호하는 칸의 순서를 만들고 돌아가며 한 칸씩 차지합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Maglev의 해시 표는 크기가 소수 M인 배열입니다. 서버마다 이름을 두 해시 함수에 넣어 시작 위치(offset)와 건너뛰는 폭(skip)을 얻고, j번째로 선호하는 칸을 (offset + j × skip) mod M으로 정합니다. M이 소수라서 skip이 M과 서로소이므로 이 순서는 칸 M개를 하나도 빠짐없이 한 번씩 지나갑니다.
          </p>
          <p className="leading-7">
            표는 서버들이 돌아가며 채웁니다. 한 서버의 차례가 오면 자기 선호 순서에서 아직 비어 있는 첫 칸을 차지하고, 다음 서버로 넘어갑니다. 표가 가득 찰 때까지 이 순환을 반복합니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{POPULATE}</code>
          </pre>
          <p className="leading-7">
            돌아가며 한 칸씩 가져가니 서버마다 칸 수가 최대 하나 차이로 거의 같습니다. 같은 서버 목록과 같은 해시 함수만 있으면 어느 분산기에서 만들어도 표가 똑같으므로, 분산기끼리 상태를 나눌 필요가 없습니다.
          </p>
        </div>
        <ShortExplainer spec={MAGLEV_FILL_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 표 7칸을 채우고 서버 B를 빼기"
          question="서버 A·B·C의 선호 순서로 7칸을 채우면 표는 어떻게 되고, B를 빼면 몇 칸이 바뀔까요?"
          scope="M=7, (offset, skip)는 A (3,4), B (0,2), C (3,1)입니다. 이 값은 논문의 작은 예와 같고 이름만 A·B·C로 붙였습니다."
          steps={[
            { label: "선호 순서", expression: "(offset + j × skip) mod 7", result: "A: 3,0,4,1,5,2,6 · B: 0,2,4,6,1,3,5 · C: 3,4,5,6,0,1,2", reason: "j를 0부터 6까지 늘리면 서로 다른 칸 7개가 나옵니다." },
            { label: "첫 순환", expression: "A는 3, B는 0, C는 3이 찼으니 4", result: "칸 3=A, 0=B, 4=C", reason: "C는 첫 선호 칸 3을 A가 가져가 둘째 선호 칸 4를 받습니다." },
            { label: "둘째 순환", expression: "A는 0·4가 찼으니 1, B는 2, C는 5", result: "칸 1=A, 2=B, 5=C", reason: "각자 선호 순서에서 비어 있는 첫 칸을 가져갑니다." },
            { label: "셋째 순환", expression: "A는 5·2가 찼으니 6", result: "칸 6=A, 표 완성", reason: "7칸이 차면 B와 C의 차례는 오지 않고 끝납니다." },
            { label: "완성된 표", expression: "칸 0~6", result: "B, A, B, A, C, C, A", reason: "A 3칸, B 2칸, C 2칸입니다." },
            { label: "B를 뺀 표", expression: "A와 C만으로 같은 규칙", result: "A, A, A, A, C, C, C", reason: "A 4칸, C 3칸입니다." },
            { label: "바뀐 칸", expression: "칸 0·2·6", result: "7칸 중 3칸", reason: "B의 두 칸(0, 2)에 더해 A였던 6번이 C로 바뀝니다." },
          ]}
          conclusion="서버 B를 빼면 꼭 바꿔야 하는 두 칸에 한 칸이 더 바뀌지만, 남은 서버의 칸 수는 4와 3으로 여전히 고릅니다."
          caveats={["표 7칸은 손으로 따라가려고 고른 크기입니다. 실제 표는 훨씬 크고, 논문은 서버 1,000대에서 표 65,537칸과 655,373칸을 비교했습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            덤으로 바뀌는 한 칸이 설계의 대가입니다. 링 위에 서버를 놓는 일관 해시(Karger 방식)와 서버마다 점수를 매기는 방식(Rendezvous)은 서버가 빠져도 남은 서버의 칸이 바뀌지 않지만, 서버 사이의 칸 수가 고르지 않습니다.
          </p>
          <p className="leading-7">
            논문이 서버 1,000대로 잰 결과(저자 평가)를 보면, 표가 65,537칸일 때 이 두 방식은 불균형을 받아 주려고 서버를 29.7퍼센트와 49.5퍼센트 더 확보해야 하고, 표가 655,373칸이면 10.3퍼센트와 12.3퍼센트로 줄어듭니다. Maglev 해시는 표 크기와 관계없이 거의 완전히 고릅니다.
          </p>
          <p className="leading-7">
            표는 VIP마다 하나씩 있어 크기를 마음대로 키울 수 없습니다. 그래서 논문은 흔들림을 조금 내주고 고른 분산을 택합니다. 연결표가 이미 기록한 연결을 지켜 주므로 약간의 흔들림은 견딜 수 있다는 판단이고, 앞 절에서 본 분산기가 바뀐 연결이 그 비용을 치릅니다.
          </p>
          <p className="leading-7">
            이 표는 <Link to="/cs/cloud/l4-l7-load-balancing#algorithms">앞 글의 일관 해시 한 줄 설명</Link>을 구체적인 구현으로 풀어 쓴 것에 가깝습니다. 앞 글은 서버가 빠지면 그 서버의 몫만 이웃에게 넘어간다는 성질을, 이 글은 칸 수를 고르게 하는 대가로 한 칸이 더 흔들리는 성질을 봅니다.
          </p>
        </div>
      </section>

      <section id="forwarding" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 서버를 고른 뒤에는 패킷을 감싸 보내고 응답은 직접 받습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Maglev는 고른 서버로 패킷을 보낼 때 GRE(Generic Routing Encapsulation)로 감쌉니다. 원래 패킷은 그대로 두고 바깥에 서버를 목적지로 하는 IP 머리를 붙여 보내면, 서버가 벗겨 내 처리합니다. 응답은 출발지를 VIP로 적어 라우터로 직접 내보내고, 이것이 DSR(Direct Server Return)입니다.
          </p>
          <p className="leading-7">
            <Link to="/cs/cloud/l4-l7-load-balancing#dsr">앞 글의 DSR</Link>은 MAC 주소만 바꿔 같은 2계층 망의 서버로 보냈습니다. 감싸는 방식은 서버가 다른 망에 있어도 라우터가 바깥 머리를 보고 전달하므로 2계층이라는 제약이 없습니다. 대가로 바깥 머리만큼 패킷이 커져, 서버로 가는 경로의 최대 전송 단위(MTU)를 맞춰야 합니다(해석).
          </p>
          <p className="leading-7">
            Katran도 같은 구조로 서버에 IPIP(IP 안에 IP를 넣는 감싸기)로 보내고 DSR로 응답합니다. README는 이 방식에서 바깥 머리의 출발지 주소가 연결마다 다르지만 한 연결 안에서는 같다고 적습니다. 서버의 수신 쪽이 연결을 여러 큐에 흩뿌리게 하려는 것입니다.
          </p>
          <p className="leading-7">
            패킷 처리 스레드를 나눌 때도 같은 원칙이 쓰입니다. Maglev는 5-튜플 해시로 패킷을 스레드에 배정해 한 연결의 패킷이 항상 같은 스레드로 가게 하고, 연결표도 스레드마다 따로 둡니다. 같은 연결이 뒤섞여 순서가 바뀌는 일과 스레드 사이의 경합을 함께 막습니다.
          </p>
          <p className="leading-7">
            구조는 갖췄습니다. 남은 질문은 이 모든 일을 얼마나 빨리 하느냐이고, 커널의 일반 경로로는 부족합니다.
          </p>
        </div>
      </section>
    </>
  );
}
