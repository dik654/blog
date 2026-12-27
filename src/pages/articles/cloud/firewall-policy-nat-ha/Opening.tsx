import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FW_JOBS_SHORT, FW_PATH_SHORT, FW_RULE_ORDER_SHORT } from "./viz/path.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RULE_TABLE = `# (예시 규칙표) 위에서부터 맞춰 본다. 숫자는 가정이다.
번호  출발지        목적지         프로토콜/포트   동작   맞은 횟수
1     10.0.0.0/8    any            any             허용   1,204,551
2     10.0.0.0/8    10.0.9.20      tcp/5432        거부   0
3     any           203.0.113.10   tcp/443         허용   88,102
-     any           any            any             거부   (기본 정책)`;

/** 본문 대응: S(overview, 요청 한 건의 길) → B(black-box, 세 가지 일) → 0(rule-order, 규칙 순서). 숫자는 조립 파일 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 443을 열었는데 접속이 안 되는 날</h2>
        <ShortExplainer spec={FW_PATH_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 웹 서버를 올리고 방화벽 담당자에게 443 허용을 요청했더니 "허용했습니다"라는 답이 왔는데, 브라우저는 여전히 빙글빙글 돌기만 한다. 규칙이 틀린 걸까? 대개는 규칙이 아니라 그 앞뒤의 다른 칸에서 막힌다. 요청 하나가 지나는 칸은 위 그림의 순서 그대로다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 칸은 일곱 개지만 기억할 것은 하나다. 방화벽이 허용했다는 말은 일곱 칸 가운데 한 칸이 통과했다는 뜻일 뿐이며, 주소를 바꾸는 규칙, 응답이 돌아오는 길, 서버가 듣는 포트, 인증서는 각각 다른 사람이 다른 화면에서 관리한다.
          </p>
          <p className="leading-7">
            그 칸들을 차례로 열어 보면 규칙 한 줄에 무엇을 적는지, 방화벽이 연결을 어떻게 기억하는지, 주소 변환이 왜 허용과 따로인지가 드러난다. 두 대를 묶어 한 대가 죽어도 버티게 할 때 무엇이 끊기는지도 본다. 마지막에는 처음 장면으로 돌아가 좁히는 순서를 명령과 함께 정리한다.
          </p>
          <p className="leading-7">
            Linux 안에서 패킷이 지나는 자리는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks">netfilter 훅 다섯 개</Link>를 다룬 글에, 클라우드에서 같은 구분이 어떻게 보이는지는{" "}
            <Link to="/cs/cloud/cloud-networking-request-path#names">요청 경로 글</Link>에 있다. 겹치는 설명은 되풀이하지 않고 그 글들을 가리키기만 한다.
          </p>
          <p className="leading-7">
            지금은 "허용은 한 칸일 뿐"이라는 것만 가져가도 된다. 방화벽이라는 한 상자 안에서 벌어지는 일은 셋으로 나뉜다.
          </p>
        </div>
        <ContentBoundary article="firewall-policy-nat-ha" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 방화벽은 세 가지 일을 따로 한다</h2>
        <ShortExplainer spec={FW_JOBS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            방화벽을 "막는 장비"로만 알면 뒤에 나오는 동작이 모두 예외처럼 보인다. 실제로는 한 장비가 성격이 다른 세 가지 일, 곧 보낼지 말지 정하기와 지나간 연결 적어 두기와 주소 고쳐 쓰기를 맡는다. 세 일은 서로 다른 표를 보고, 설정 화면도 보통 따로 있다.
          </p>
          <p className="leading-7">
            가장 흔한 오해는 주소를 바꾸는 규칙을 만들면 길이 열린다고 믿는 것이다. 주소 바꾸기는 봉투의 주소를 고쳐 쓸 뿐이라, 그 봉투를 들여보낼지는 통과 판단이 따로 정한다. 반대로 통과만 허용하고 주소를 안 바꾸면 패킷은 존재하지 않는 곳으로 간다.
          </p>
          <p className="leading-7">
            둘째 일인 연결 기억은 평소에는 보이지 않는다. 응답용 규칙을 만들지 않았는데도 응답이 나가는 것이 이 기억 덕분이고, 이 기억이 어긋나는 순간 "규칙은 맞는데 안 되는" 장애가 생긴다. 4절부터 6절이 이 기억을 다룬다.
          </p>
          <p className="leading-7">
            큰 그림은 여기까지다. 첫째 일부터, 규칙 세 줄짜리 작은 표로 직접 읽어 보자.
          </p>
        </div>
      </section>

      <section id="rule-order" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 규칙 한 줄의 칸과 읽는 순서</h2>
        <ShortExplainer spec={FW_RULE_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            규칙 한 줄에는 여섯 칸을 채운다. 출발지, 목적지, 프로토콜, 목적지 포트, 방향, 그리고 허용이나 거부라는 동작이다. 출발지 포트는 운영체제가 그때그때 고르는 임시 번호여서 보통 비워 두고, 방향은 연결을 먼저 여는 쪽을 기준으로 적는다.
          </p>
          <p className="leading-7">
            여기에 통과와 상관없는 칸 셋, 곧 기록을 남길지, 누가 왜 요청했는지, 언제까지 필요한지를 더 적어 둔다. 이 셋이 없으면 1년 뒤 누구도 그 줄을 지워도 되는지 판단하지 못하고, 규칙표는 지우지 못한 줄로 계속 길어진다.
          </p>
          <p className="leading-7">
            순서가 왜 중요할까? 대부분의 방화벽이 위에서부터 맞춰 보다가 처음 맞은 줄에서 멈추기 때문이다. 아래 표의 2번 줄은 내부에서 DB로 가는 접속을 막으려고 넣었지만 맞은 횟수가 0인데, 1번 줄이 먼저 다 받아 버려서 2번까지 내려오는 패킷이 없는 것이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RULE_TABLE}</code>
          </pre>
          <p className="leading-7">
            이렇게 위 줄에 완전히 가려진 줄은 있는 것처럼 보여서 더 위험하다. 점검 때 찾을 것은 한 번도 맞지 않은 줄, 위 줄에 가려진 줄, 내용이 같은 중복 줄이다. 순서를 바꾸는 작업은 줄 하나를 더하는 것보다 영향이 커서 변경 작업으로 다룬다.
          </p>
          <p className="leading-7">
            모든 출발지와 목적지, 모든 포트를 여는 any-any 허용은 장애 때 "일단 열어 보자"로 들어갔다가 남는 일이 많고, 남아 있는 동안 그 구역의 경계는 없는 것과 같다. 그래서 끝까지 안 맞으면 거부하는 기본 정책을 두고, 필요한 것만 좁게 연다.
          </p>
          <p className="leading-7">
            구역을 어떻게 나누고 어떤 흐름을 허용할지는{" "}
            <Link to="/cs/isms-aml/isms-security-infra#zone-flow-policy">구역과 흐름 정책</Link> 글이 다룬다. 규칙 읽는 법은 이것으로 충분하다. 그렇다면 규칙에 적지 않은 응답은 왜 통과할까?
          </p>
        </div>
      </section>
    </>
  );
}
