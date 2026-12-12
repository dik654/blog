import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CertCycleViz from "./viz/CertCycleViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 expiry-certs-secrets-backup.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 아무것도 바꾸지 않은 월요일 아침에 로그인이 멈췄습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2020년 2월 3일 월요일, 미국 동부 오전 9시를 조금 넘겨 Microsoft Teams 사용자들이 로그인하지 못했습니다. 그날 아침 배포한 코드도, 바꾼 설정도 원인이 아니었습니다. 회사 장애 공지의 한 줄은 이랬습니다. 인증에 쓰는 인증서 하나가 만료됐다.
          </p>
          <p className="leading-7">
            The Verge 기준으로 수정 배포는 11시 20분에 시작됐고 정오쯤 대부분 돌아왔습니다. 거의 3시간입니다. 고친 일은 인증서 한 장을 새로 거는 것이었지만, 무엇이 만료됐는지 찾고 새것을 퍼뜨리는 데 그만큼 걸렸습니다.
          </p>
          <p className="leading-7">
            이런 장애는 원인이 생긴 날과 터진 날이 다릅니다. 인증서는 발급하던 날 이미 만료일을 품고 있었습니다. 그래서 배포 직후 지표를 보거나 코드를 리뷰해서는 잡히지 않고, 날짜라는 별도의 축으로 지켜야 합니다.
          </p>
          <p className="leading-7">
            이 글은 그 축에 올라가는 것들을 하나씩 따라갑니다. 암호화 연결이 인증서로 상대를 확인하는 원리는{" "}
            <Link to="/cs/p2p/tls-fundamentals#overview">암호화 연결의 기초</Link>에서 다뤘으니, 여기서는 그 인증서와 이름과 백업이 날짜에 묶여 있을 때 운영에서 무엇이 깨지는지만 봅니다.
          </p>
          <p className="leading-7">
            지금은 한 가지만 들고 가면 됩니다. 평소에 조용하다는 것은 안전하다는 뜻이 아니라, 아직 그날이 오지 않았다는 뜻일 수 있습니다.
          </p>
        </div>
        <ContentBoundary article="expiry-certs-secrets-backup" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 시스템 안에는 만료일을 품은 것이 일곱 가지 있습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 서비스는 요청을 받고 답을 돌려줄 뿐입니다. 그런데 그 길 곳곳에 정해진 날이 지나면 멈추는 부품이 끼어 있습니다. 하는 일로 부르면 이렇습니다.
          </p>
          <ol>
            <li>연결 상대가 진짜인지 보증하는 인증서</li>
            <li>다른 서비스에 들어갈 때 쓰는 열쇠 문자열</li>
            <li>사용자가 주소창에 치는 이름의 사용 기간</li>
            <li>서버마다 들고 있는 시계</li>
            <li>지운 데이터를 되살리려고 떠 둔 사본</li>
            <li>행마다 하나씩 늘려 주는 번호 칸</li>
            <li>운영체제와 실행 환경의 보안 수정 기간</li>
          </ol>
          <p className="leading-7">
            일곱 가지의 공통점은 원인이 처음 만들던 날 정해진다는 것입니다. 인증서는 발급할 때, 사본은 처음 설정할 때, 번호 칸은 테이블을 만들 때 한계가 정해집니다. 그리고 터지는 날에는 그 결정을 내린 사람이 자리에 없기 쉽습니다.
          </p>
          <p className="leading-7">
            그래서 각 부품에는 두 가지 장치가 붙습니다. 날짜가 오기 전에 저절로 새것으로 바꾸는 장치, 그리고 바꾸는 장치가 정말 일했는지 바깥에서 재는 장치입니다. 둘 중 하나만 있으면 어느 날 조용히 무너집니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 됩니다. 다음 절은 첫 번째 부품인 인증서 한 장에 숫자를 넣어, 저절로 바꾸는 장치가 수명이 줄어들 때 어떻게 깨지는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 60일마다 갱신하던 작업이 47일 인증서를 만나면</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            60일마다 한 번 도는 예약 작업으로 인증서를 갱신해 왔다면(가정), 인증서 수명이 47일로 줄어드는 날 무슨 일이 생길까요?
          </p>
        </div>
        <CertCycleViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            지금까지 무료 인증서의 수명은 90일이었습니다. 60일째에 갱신하면 옛 인증서가 30일 남은 시점에 새것으로 바뀌니 넉넉했습니다. 그 여유 때문에 날짜를 고정한 예약 작업이 오랫동안 문제없이 돌았습니다.
          </p>
          <p className="leading-7">
            그런데 인증기관과 브라우저 회사들의 협의체는 2025년 투표로 공개 인증서의 최대 수명을 단계적으로 줄이기로 했습니다. 2029년 3월 15일부터는 47일입니다. 같은 예약 작업은 47일째에 인증서가 만료된 뒤에도 60일째가 올 때까지 갱신을 시도하지 않습니다.
          </p>
          <p className="leading-7">
            고치는 방향은 날짜 대신 비율입니다. 한 무료 인증기관은 고정 60일 주기로는 부족해진다고 밝히고, 인증기관이 갱신 시점을 알려 주는 확장을 쓰거나 수명의 2/3 지점에 갱신하라고 권합니다. 그러면 47일 인증서는 31일째쯤 갱신되고 16일의 여유가 남습니다.
          </p>
          <p className="leading-7">
            경고선도 같이 움직여야 합니다. 남은 기간 30일에 거는 경고는 398일 인증서에서는 여유였지만, 47일 인증서에서는 발급 17일 뒤부터 아무 이상이 없어도 계속 울립니다. 늘 울리는 경고는 결국 아무도 보지 않습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 갱신 주기와 인증서 수명"
          question="60일 고정 주기는 언제까지 통하고, 47일 인증서에서는 언제 갱신해야 하나요?"
          scope="인증서 한 장과 그것을 갱신하는 예약 작업 하나만 셉니다. 갱신은 시도하면 성공한다고 둡니다."
          steps={[
            {
              label: "90일 인증서의 여유",
              expression: "90일 − 60일",
              result: "30일",
              reason: "60일째 갱신할 때 옛 인증서가 30일 남아 있습니다. 한두 번 실패해도 다시 시도할 시간이 있습니다.",
            },
            {
              label: "47일 인증서의 만료 구간",
              expression: "60일 − 47일",
              result: "13일 만료",
              reason: "47일째 만료된 뒤 60일째 갱신이 돌 때까지 13일 동안 만료된 인증서를 내보냅니다.",
            },
            {
              label: "수명 비율로 잡은 갱신 시점",
              expression: "47일 × 2/3",
              result: "약 31일째",
              reason: "수명이 바뀌어도 같은 비율의 여유가 남도록 날짜 대신 수명에 비례해 갱신합니다.",
            },
            {
              label: "비율 갱신의 여유",
              expression: "47일 − 31일",
              result: "16일",
              reason: "갱신이 실패해도 이 16일 안에 사람이 알아채고 고치면 됩니다.",
            },
            {
              label: "30일 경고선이 울리기 시작하는 날",
              expression: "47일 − 30일",
              result: "17일째",
              reason: "갱신 시점(31일째)보다 먼저 울리므로 매번 헛경보가 됩니다. 경고선은 갱신 시점의 남은 일수보다 아래에 둡니다.",
            },
          ]}
          conclusion="갱신 시점과 경고선을 날짜가 아니라 인증서 수명의 비율로 잡아야 수명이 398일, 200일, 100일, 47일로 줄어도 같은 여유가 남습니다."
          caveats={[
            "60일 고정 주기는 계산을 보이려고 정한 예입니다(가정).",
            "47일은 2029-03-15부터 적용되는 공개 TLS 인증서의 최대 수명입니다. 인증기관마다 더 이른 날부터 더 짧게 발급할 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이제 숫자 세 개가 손에 있습니다. 고정 주기가 남기는 13일의 공백, 비율 갱신이 남기는 16일의 여유, 그리고 헛경보를 만드는 17일째입니다. 다음 절은 갱신을 비율로 바꿔도 여전히 장애가 나는 이유를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
