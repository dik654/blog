import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SOFT_LB_SHORT } from "./viz/internals.shorts";
import { LB_ECMP_SHORT, LB_LAYERS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → ecmp-split → two-layers. 숫자는 ../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 부하 분산기 한 대를 점검하려고 뺐더니 연결이 끊겼다</h2>
        <ShortExplainer spec={SOFT_LB_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            VIP 하나 앞에 분산기가 한 대 있다고 하자(설명용 가정이다). 이 한 대는 처리량의 한계이자 고장 나면 서비스가 멈추는 지점이라서 분산기도 여러 대로 늘리고 싶어진다. 그러면 새 질문이 생긴다.
          </p>
          <p className="leading-7">
            분산기 앞의 라우터가 패킷을 분산기들에 나눠 줄 때, 같은 연결의 패킷이 다른 분산기로 가더라도 같은 서버를 골라야 연결이 끊기지 않는다. 분산기끼리 연결 정보를 주고받지 않고도 그렇게 하려면 어떻게 해야 할까?
          </p>
          <p className="leading-7">
            답은 일반 서버로 분산기를 만든 구조에 있다. 부품은 연결 추적표, 모든 분산기가 같게 계산하는 일관 해시 표, 커널을 거치지 않는 패킷 처리 셋이다.
          </p>
          <p className="leading-7">
            <Link to="/cs/cloud/l4-l7-load-balancing#l4-vs-l7">L4 분산기가 연결을 넘기는 방식</Link>과 <Link to="/cs/cloud/l4-l7-load-balancing#algorithms">해시로 서버를 고르는 규칙</Link>을 본 독자를 가정하니, 낯설다면 그 둘부터 읽어야 한다.
          </p>
          <p className="leading-7">
            그림의 핵심은 두 겹이다. 분산기마다 연결표를 두어 이미 시작한 연결을 지키고, 표에 없는 패킷은 모든 분산기가 똑같이 계산하는 해시 표로 같은 서버를 찾는다.
          </p>
          <p className="leading-7">
            다루지 않는 범위도 미리 적어 둔다. 서버 상태 검사와 비우기, L7 프록시의 요청 단위 분산은 앞 글이 맡았고 여러 지역에 걸친 분산도 범위 밖이다. 여기서는 L4 분산기 자체를 늘리는 일만 본다.
          </p>
        </div>
        <ContentBoundary article="software-l4-balancer-internals" />
      </section>

      <section id="ecmp-split" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 분산기 앞의 라우터는 연결을 기억하지 않는다</h2>
        <ShortExplainer spec={LB_ECMP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분산기 여러 대는 같은 VIP를 같은 비용으로 광고하고, 라우터는 ECMP(Equal-Cost Multi-Path, 같은 비용의 경로들에 해시로 나누는 방식)로 패킷을 보낸다. 같은 5-튜플(출발지 주소·포트, 목적지 주소·포트, 프로토콜)의 패킷은 같은 분산기로 간다. 다만 분산기 목록이 그대로일 때만 성립한다.
          </p>
          <p className="leading-7">
            분산기를 한 대씩 돌아가며 재시작하거나 추가·교체하면 목록이 바뀐다. Maglev 논문에 따르면 이런 작업은 한 시간 넘게 이어질 수 있고, 표준 ECMP 구현은 그동안 트래픽을 대규모로 섞는다. 새로 맡은 분산기에는 그 연결의 기록이 없다.
          </p>
        </div>
        <CalculationWalkthrough
          title="분산기가 3대에서 4대로 늘어날 때의 계산"
          question="해시 0~11인 연결 열두 개 가운데 몇 개가 다른 분산기로 갈까?"
          scope="라우터가 해시를 분산기 수로 나눈 나머지로 고른다고 가정한다(라우터마다 방식이 다르다)."
          steps={[
            { label: "3대일 때", expression: "해시 mod 3", result: "0·3·6·9는 분산기 0, 1·4·7·10은 1, 2·5·8·11은 2", reason: "열두 개가 넷씩 나뉜다." },
            { label: "4대일 때", expression: "해시 mod 4", result: "0·4·8은 0, 1·5·9는 1, 2·6·10은 2, 3·7·11은 3", reason: "나누는 수가 바뀐다." },
            { label: "그대로인 연결", expression: "두 결과가 같은 해시", result: "0, 1, 2 — 3개", reason: "3대와 4대의 나머지가 같은 것은 이 셋뿐이다." },
            { label: "옮겨 간 연결", expression: "12 − 3", result: "9개, 75퍼센트", reason: "분산기 하나를 더했을 뿐인데 4분의 3이 다른 분산기로 간다." },
          ]}
          conclusion="분산기가 한 대 늘면 연결의 75퍼센트가 새 분산기로 가서, 각 분산기의 연결표가 대부분 쓸모없어진다."
          caveats={["라우터가 나머지가 아닌 방식(일관 해시나 해시 표)을 쓰면 이동량이 줄지만, 어떤 방식이든 일부 연결은 옮겨 간다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            분산기끼리 연결표를 공유하는 방법도 있다. 논문은 분산 해시 표로 공유하자는 제안을 언급하면서도, 같은 분산기의 패킷 처리 스레드끼리조차 경합을 피하려고 상태를 나누지 않는데 분산기 사이에서 공유하면 전달 성능이 떨어진다고 판단한다.
          </p>
          <p className="leading-7">
            그러니 공유 없이 풀어야 한다. 분산기마다 혼자 계산해도 같은 답이 나오는 규칙이 있으면 되고, 그 규칙이 다음 절의 해시 표다.
          </p>
        </div>
      </section>

      <section id="two-layers" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 연결표는 이미 시작한 연결을, 해시 표는 처음 보는 패킷을 맡는다</h2>
        <ShortExplainer spec={LB_LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분산기는 패킷마다 5-튜플 해시를 계산해 먼저 연결표를 본다. 표에 있으면 기록한 서버로 보내고, 없으면 해시 표에서 서버를 고른 뒤 그 선택을 연결표에 적는다. 연결표는 고정 크기의 해시 표이고 분산기마다 따로 있다.
          </p>
          <p className="leading-7">
            왜 둘이 다 필요할까? 연결표만 있으면 앞 절의 경우에 막힌다. 분산기가 바뀐 패킷은 표에 없으니 처음 보는 연결로 취급해 서버를 새로 골라야 하는데, 그때 규칙이 분산기마다 다르면 다른 서버로 가 버린다.
          </p>
          <p className="leading-7">
            반대로 해시 표만 있으면 서버 목록이 바뀔 때 막힌다. 서버 B를 빼는 순간 표의 일부 칸이 바뀌어, B와 무관한 서버에서 진행 중이던 연결 일부도 다른 서버로 가서 끊긴다. 이미 시작한 연결은 연결표 덕에 이 변경에서 살아남는다.
          </p>
          <p className="leading-7">
            연결표에도 한계가 있다. 크기가 고정이라 부하나 SYN 폭주 공격으로 가득 찰 수 있고, 논문에서는 만료된 항목만 내보낸다. 가득 차면 표에 안 들어가는 패킷마다 해시 표로 서버를 고르게 되므로, 해시 표는 연결표가 없어도 쓸 수 있는 안전망이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 두 겹이 모두 필요한 순간"
          question="서버 B가 빠지고 동시에 분산기가 바뀌면 연결 세 개는 어떻게 될까?"
          scope="해시 표는 7칸이고 서버 B 제거 전 표는 B,A,B,A,C,C,A, 제거 뒤 표는 A,A,A,A,C,C,C다. 연결의 칸 번호는 5-튜플 해시를 7로 나눈 나머지다(다음 절에서 이 표를 만든다)."
          steps={[
            { label: "해시 11", expression: "11 mod 7 = 4", result: "제거 전 C, 제거 뒤 C", reason: "칸이 그대로라 어느 분산기로 가도 C다." },
            { label: "해시 9", expression: "9 mod 7 = 2", result: "제거 전 B, 제거 뒤 A", reason: "B가 죽었으니 A로 가는 것이 맞다." },
            { label: "해시 13", expression: "13 mod 7 = 6", result: "제거 전 A, 제거 뒤 C", reason: "A는 멀쩡한데 표가 바뀌어 C로 간다." },
            { label: "연결표의 역할", expression: "해시 13의 연결이 분산기 1의 연결표에 있음", result: "계속 A", reason: "연결표가 기록한 서버로 보낸다." },
            { label: "분산기가 바뀐 경우", expression: "해시 13의 연결이 연결표 없는 분산기 2로 옴", result: "C로 가서 끊김", reason: "그 칸이 바뀐 것이 이 한 칸의 비용이다." },
          ]}
          conclusion="표 7칸 중 한 칸(6번)이 B와 무관하게 바뀌므로, 분산기가 바뀐 연결 중 해시 13에 해당하는 연결만 끊긴다."
          caveats={["표가 클수록 흔들리는 칸의 비율은 줄지만 0이 되지는 않는다. 연결표가 있어도 분산기가 바뀐 연결은 보호받지 못한다는 점이 이 한계의 핵심이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이제 남은 문제는 해시 표를 어떻게 만들어야 칸이 서버에 고르게 나뉘고 서버가 빠져도 흔들림이 작으냐다. 4절에서 그 방법을 만든다.
          </p>
        </div>
      </section>
    </>
  );
}
