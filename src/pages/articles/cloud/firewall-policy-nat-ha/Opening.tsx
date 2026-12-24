import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FW_JOBS_SHORT, FW_PATH_SHORT, FW_RULE_ORDER_SHORT } from "./viz/path.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RULE_TABLE = `# (예시 규칙표) 위에서부터 맞춰 봅니다. 숫자는 가정입니다.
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
        <h2 className="mb-6 text-2xl font-bold">1. 443을 열었는데 접속이 안 됩니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 웹 서버를 올리고 방화벽 담당자에게 443 허용을 요청했습니다. "허용했습니다"라는 답이 왔는데 브라우저는 여전히 빙글빙글 돌기만 합니다. 규칙이 틀린 걸까요? 대개는 규칙이 아니라 그 앞뒤의 다른 칸에서 막힙니다. 아래 그림이 요청 하나가 지나는 칸을 순서대로 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={FW_PATH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 칸은 일곱 개지만 기억할 것은 하나입니다. 방화벽이 허용했다는 말은 일곱 칸 가운데 한 칸이 통과했다는 뜻일 뿐입니다. 주소를 바꾸는 규칙, 응답이 돌아오는 길, 서버가 듣는 포트, 인증서는 각각 다른 사람이 다른 화면에서 관리합니다.
          </p>
          <p className="leading-7">
            이 글은 그 칸들을 차례로 엽니다. 규칙 한 줄에 무엇을 적는지, 방화벽이 연결을 어떻게 기억하는지, 주소 변환이 허용과 왜 따로인지, 두 대를 묶어 한 대가 죽어도 버티게 할 때 무엇이 끊기는지를 봅니다. 마지막에는 처음 장면으로 돌아가 좁히는 순서를 명령과 함께 정리합니다.
          </p>
          <p className="leading-7">
            Linux 안에서 패킷이 지나는 자리는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#netfilter-hooks">netfilter 훅 다섯 개</Link>를 다룬 글에, 클라우드에서 같은 구분이 어떻게 보이는지는{" "}
            <Link to="/cs/cloud/cloud-networking-request-path#names">요청 경로 글</Link>에 있습니다. 여기서는 겹치는 설명을 되풀이하지 않고 그 글들을 가리킵니다.
          </p>
          <p className="leading-7">
            지금은 "허용은 한 칸일 뿐"이라는 것만 가져가도 됩니다. 다음 절에서는 방화벽이라는 한 상자 안에서 일어나는 일을 셋으로 나눕니다.
          </p>
        </div>
        <ContentBoundary article="firewall-policy-nat-ha" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 방화벽은 세 가지 일을 따로 합니다</h2>
        <ShortExplainer spec={FW_JOBS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            방화벽을 "막는 장비"로만 알면 뒤의 절이 모두 예외처럼 보입니다. 실제로는 한 장비가 성격이 다른 세 가지 일을 합니다. 보낼지 말지 정하고, 지나간 연결을 적어 두고, 주소를 고쳐 씁니다. 세 일은 서로 다른 표를 보고, 설정 화면도 보통 따로 있습니다.
          </p>
          <p className="leading-7">
            가장 흔한 오해는 주소를 바꾸는 규칙을 만들면 길이 열린다고 믿는 것입니다. 주소 바꾸기는 봉투의 주소를 고쳐 쓸 뿐이고, 그 봉투를 들여보낼지는 통과 판단이 따로 정합니다. 반대로 통과만 허용하고 주소를 안 바꾸면 패킷은 존재하지 않는 곳으로 갑니다.
          </p>
          <p className="leading-7">
            둘째 일인 연결 기억은 평소에는 보이지 않습니다. 응답용 규칙을 만들지 않았는데도 응답이 나가는 것이 이 기억 덕분이고, 이 기억이 어긋나는 순간 "규칙은 맞는데 안 되는" 장애가 생깁니다. 4절부터 6절이 이 기억을 다룹니다.
          </p>
          <p className="leading-7">
            큰 그림은 여기까지입니다. 이제 첫째 일부터, 규칙 세 줄짜리 작은 표로 직접 읽어 봅니다.
          </p>
        </div>
      </section>

      <section id="rule-order" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 규칙 한 줄의 칸과 읽는 순서</h2>
        <ShortExplainer spec={FW_RULE_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            규칙 한 줄에는 여섯 칸을 채웁니다. 출발지, 목적지, 프로토콜, 목적지 포트, 방향, 그리고 허용이나 거부라는 동작입니다. 출발지 포트는 운영체제가 그때그때 고르는 임시 번호라 보통 비워 둡니다. 방향은 연결을 먼저 여는 쪽을 기준으로 적습니다.
          </p>
          <p className="leading-7">
            여기에 통과와 상관없는 칸 셋을 더 적어 둡니다. 기록을 남길지, 누가 왜 요청했는지, 언제까지 필요한지입니다. 이 셋이 없으면 1년 뒤 누구도 그 줄을 지워도 되는지 판단하지 못하고, 규칙표는 지우지 못한 줄로 계속 길어집니다.
          </p>
          <p className="leading-7">
            순서가 중요한 까닭은 대부분의 방화벽이 위에서부터 맞춰 보다가 처음 맞은 줄에서 멈추기 때문입니다. 아래 표에서 2번 줄은 내부에서 DB로 가는 접속을 막으려고 넣었지만 맞은 횟수가 0입니다. 1번 줄이 먼저 다 받아 버려서 2번까지 내려오는 패킷이 없습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RULE_TABLE}</code>
          </pre>
          <p className="leading-7">
            이렇게 위 줄에 완전히 가려진 줄은 있는 것처럼 보여서 더 위험합니다. 점검할 때는 세 가지를 찾습니다. 한 번도 맞지 않은 줄, 위 줄에 가려진 줄, 내용이 같은 중복 줄입니다. 반대로 순서를 바꾸는 작업은 줄 하나를 더하는 것보다 영향이 커서 변경 작업으로 다룹니다.
          </p>
          <p className="leading-7">
            모든 출발지와 목적지, 모든 포트를 여는 any-any 허용은 장애 때 "일단 열어 보자"로 들어갔다가 남는 일이 많습니다. 남아 있는 동안 그 구역의 경계는 없는 것과 같습니다. 그래서 끝까지 안 맞으면 거부하는 기본 정책을 두고, 필요한 것만 좁게 엽니다.
          </p>
          <p className="leading-7">
            구역을 어떻게 나누고 어떤 흐름을 허용할지는{" "}
            <Link to="/cs/isms-aml/isms-security-infra#zone-flow-policy">구역과 흐름 정책</Link> 글이 다룹니다. 규칙을 읽는 법은 이것으로 충분하고, 다음 절은 규칙에 적지 않은 응답이 왜 통과하는지로 넘어갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
