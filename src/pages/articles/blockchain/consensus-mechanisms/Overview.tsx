import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ContextViz from "./viz/ContextViz";
import {
  CandidateCheckViz,
  DecisionOrderViz,
  NameCountViz,
  RecordTraceViz,
  ResourceKindViz,
  ResourceShareViz,
} from "./viz/ParticipationViz";

export default function Overview() {
  return (
    <div className="space-y-12 [&_section]:space-y-5 [&_p]:leading-8 [&_h2]:text-2xl [&_h2]:font-bold">
      <section id="overview" data-teach-level="S">
        <h2>1. 서명을 확인했는데도 왜 합의가 필요할까?</h2>
        <ContextViz />
        <p className="text-lg font-semibold text-foreground">
          같은 돈을 두 사람에게 보내라는 지시가 거의 동시에 도착했다. 둘 다 본인이 서명했어도 같은 돈을 두 번 보낼 수는 없다.
          여러 컴퓨터가 지시를 서로 다른 순서로 받았다면 <strong>모두가 따를 처리 순서</strong>를 정해야 한다.
        </p>
        <p>
          누구나 참여하는 네트워크에서는 한 사람이 계정이나 컴퓨터 이름을 여럿 쓸 수 있다.
          이름을 하나씩 세면 실제보다 참여자가 많아 보인다.
          그래서 각자 얼마나 계산할 수 있는지, 담보로 지분을 얼마나 맡겼는지에 따라 기록을 고를 때의 영향력을 정한다.
        </p>
        <p>
          영향력이 크다고 해서 송금 내용까지 맞는다는 보장은 없다.
          같은 입력을 처리한 결과가 일치하는지, 서로 통신할 수 있는지, 응용 프로그램이 안전한지도 따로 확인해야 한다.
          네 사람이 장부를 함께 쓴다면 누가 기록을 제안하고 다른 사람들은 언제 그 기록을 받아들일까?
        </p>
      </section>
      <section id="black-box" data-teach-level="B">
        <h2>2. 후보 하나를 고르려면 어떤 판단을 거쳐야 할까?</h2>
        <DecisionOrderViz />
        <ol className="list-decimal space-y-3 pl-6">
          <li>누가 얼마나 영향을 미칠까? 이름 수만으로 영향력이 커지지 않도록 참여에 드는 비용을 따진다.</li>
          <li>내용이 규칙에 맞을까? 앞선 기록을 기준으로 서명과 잔액을 확인한다.</li>
          <li>지금 어떤 기록을 따를까? 동시에 생긴 유효한 후보가 여럿이면 그중 하나를 고른다.</li>
          <li>어디까지 확정했을까? 뒤에 쌓인 작업량을 살피거나, 충분한 서명이 모였는지와 다른 확정 조건을 확인한다.</li>
        </ol>
        <p>
          제안에 비용을 많이 썼더라도 다른 참여자는 송금이 맞는지 직접 확인한다.
          제안에 쓰는 자원과 송금할 돈을 나눠서 세어 보면 이 차이가 드러난다.
        </p>
      </section>
      <section id="case" data-teach-level="0">
        <h2>3. 네 사람의 몫과 보낸 사람의 잔액은 어떻게 다를까?</h2>
        <ResourceShareViz />
        <p>
          A, B, C, D가 가진 자원은 차례로 10·20·30·40이고 합은 100이다(가정).
          계산 능력을 기준으로 삼으면 A의 몫은 전체 100 중 10이다.
          담보로 묶은 지분도 같은 비율로 나누면 A의 표는 무게가 10이다.
          두 자원의 단위가 다르므로 같은 숫자를 놓고 비율만 비교한다.
        </p>
        <p>
          가상의 장부에서 잔액이 100인 사람이 10을 보낸다고 하자(가정).
          이 송금을 담은 기록 X에는 보낸 사람의 잔액이 90으로 남는다.
          수수료는 생략했고 특정 체인의 거래 형식도 따르지 않았다.
        </p>
        <p>
          A가 이름을 100개 써도 가진 자원 10은 그대로다.
          X의 계산이 맞는데 유효한 다른 후보 Y도 동시에 나타나면 어떻게 될까?
          지금 따를 기록을 정한 뒤에 그 선택이 언제부터 굳어지는지도 살펴야 한다.
        </p>
      </section>
      <section id="parts" data-teach-level="1">
        <h2>4. 후보를 만드는 일과 검사하는 일은 왜 나눌까?</h2>
        <CandidateCheckViz />
        <p>
          제안자는 여러 송금을 묶어 앞선 기록에 붙일 후보를 만든다.
          다른 참여자들은 송금할 권한이 있는지 확인하고 잔액을 다시 계산한다.
          그다음 각자 받은 계산 증거나 서명을 비교해 따를 후보를 고른다. 정보가 뒤늦게 도착하면 선택이 바뀔 수 있다.
        </p>
        <p>
          X에서 먼저 확인할 식은 100−10=90이다. D의 몫이 40이어도 잔액이 120으로 늘었다고 적은 후보는 이 검사를 통과하지 못한다.
          어느 기록을 따를지 정할 때는 이 검사를 통과한 후보끼리만 비교한다.
        </p>
        <p>누가 얼마나 영향을 미치는지와 잔액 계산이 맞는지는 따로 확인한다. 여러 이름을 만드는 공격과 네트워크 지연이 왜 별도 장치를 요구하는지도 확인하겠습니다.</p>
      </section>
      <section id="why-parts" data-teach-level="2">
        <h2>5. 이름 수로 투표하면 왜 안 될까?</h2>
        <NameCountViz />
        <p>
          A가 이름을 100개 쓰고 B와 C와 D가 하나씩 쓰면 이름 수는 100 대 3이다.
          자원은 A가 10이고 나머지 세 사람의 합이 90이므로 여전히 10 대 90이다.
          이처럼 이름 수와 가진 자원의 비율이 달라서 공개 네트워크에서는 이름마다 한 표씩 주기 어렵다.
        </p>
        <p>
          영향력을 나눠도 기록이 도착하는 순서는 다를 수 있다.
          A와 B가 X를 먼저 받고 C와 D가 Y를 먼저 받으면 처음에는 서로 다른 후보를 고를 수도 있다.
          나중에 정보를 주고받으면 어떤 규칙으로 같은 기록을 고를까?
          통신이 끊길 때 서로 모순된 기록을 확정하는 일은 없을까?
        </p>
        <p>
          <Link to="/cs/blockchain/distributed-systems">분산 시스템</Link>에서는 메시지가 늦게 도착하거나 일부 컴퓨터가 멈추는 상황을 다룬다.
          <Link to="/cs/blockchain/bft-theory">BFT 이론</Link>에서는 서로 모순된 표가 있어도 두 집단에 겹치는 정직한 참여자의 표를 확보할 조건을 계산한다.
          네 사람이 기록을 고를 때 무엇을 세는지에 따라 합의 방식의 이름도 달라진다.
        </p>
      </section>
      <section id="names" data-teach-level="3">
        <h2>6. PoW와 PoS는 무엇을 기준으로 영향력을 정할까?</h2>
        <ResourceKindViz />
        <dl className="space-y-4">
          <div>
            <dt className="font-semibold">계산한 작업을 증명하는 방식 · 작업 증명(Proof of Work, PoW)</dt>
            <dd>조건에 맞는 계산 결과를 찾아 후보와 함께 보냅니다. 검증은 찾는 과정보다 훨씬 간단하도록 만듭니다.</dd>
          </div>
          <div>
            <dt className="font-semibold">담보로 맡긴 지분에 따라 참여하는 방식 · 지분 증명(Proof of Stake, PoS)</dt>
            <dd>등록한 지분에 따라 제안 기회와 표의 무게를 정한다. 서명에는 책임이 따른다. 기록을 고르고 확정하는 규칙과 위반자를 처벌하는 규칙은 프로토콜마다 다르다.</dd>
          </div>
          <div><dt className="font-semibold">이름을 늘려 영향력을 부풀리는 공격 → Sybil 공격</dt><dd>PoW와 PoS는 이 공격의 비용을 제한하는 역할을 맡습니다.</dd></div>
          <div>
            <dt className="font-semibold">현재 따를 가지를 고르는 규칙 · 가지 선택(fork choice)</dt>
            <dd>지금까지 받은 유효한 블록과 표를 바탕으로 현재 따를 가지의 끝 블록(head)을 고른다. 새 정보가 오면 선택이 달라질 수 있다.</dd>
          </div>
          <div>
            <dt className="font-semibold">어디까지 기록이 굳었는지 판단하는 근거 · 최종성(finality)</dt>
            <dd>어떤 방식에서는 앞선 기록이 바뀔 가능성을 따진다. 다른 방식에서는 서로 모순된 기록이 확정될 때 어떤 규칙을 어겼는지, 그 비용이 얼마인지 따진다.</dd>
          </div>
        </dl>
        <ContentBoundary article="consensus-mechanisms" />
        <p>PoW에서 10·20·30·40은 각자의 계산 몫이다. PoS에서 같은 숫자는 제안자로 뽑힐 확률과 표의 무게를 정하는 지분이다.</p>
      </section>
      <section id="trace" data-teach-level="4">
        <h2>7. 같은 송금을 처리할 때 두 방식은 어디서 갈릴까?</h2>
        <RecordTraceViz />
        <p>
          A가 X를 제안하든 D가 제안하든 다른 참여자들은 X가 가리키는 부모 블록과 송금 서명을 확인한다.
          잔액도 다시 계산해 100−10=90을 얻어야 한다. 이 검사를 통과한 X와 별도의 유효한 Y가 경쟁할 때 두 방식이 갈린다.
        </p>
        <p>
          PoW에서는 X와 Y에 이어 붙인 작업량을 각 가지에서 따로 더한다.
          PoS의 투표 예에서는 같은 시점에 같은 대상을 지지한 표의 무게를 더한다.
          A·B·D가 그 대상에 표를 던졌다면 지분 합은 10+20+40=70이다.
          다른 시점의 표를 섞거나 A의 서명을 여러 번 세면 안 된다.
        </p>
        <p>
          이 숫자들은 비율을 비교하기 위한 가정이다. 서로 다른 자원의 가격을 비교한 결과로 해석할 수는 없다.
          다음 두 절에서는 같은 네 사람의 몫이 작업량과 지분 투표를 판단하는 규칙에 어떻게 들어가는지 살펴본다.
        </p>
      </section>
    </div>
  );
}
