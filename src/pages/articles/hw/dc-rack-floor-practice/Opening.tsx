import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ClusterCountViz from "./viz/ClusterCountViz";
import { BLACK_BOX, OVERVIEW } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 dc-rack-floor-practice.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 플러그 몇 개를 뽑았는데 전국의 인터넷이 끊겼다</h2>
        <div className="mb-6">
          <ShortExplainer spec={OVERVIEW} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2008년 9월 어느 늦은 밤, 영국의 한 코로케이션 데이터센터에서 작업자가 플러그를 뽑기 시작하자 그 건물에 장비를 둔 인터넷 접속 사업자 여러 곳과 그 고객들이 전국에서 끊겼다. 당시 기사에 따르면 그는 혼자 고치려다 일을 더 키웠다.
          </p>
          <p className="leading-7">
            같은 기사의 독자 토론에는 데이터센터의 모든 케이블은 양 끝에 어디서 와서 어디로 가는지 포트 번호까지 적혀 있어야 한다는 댓글이 달렸다(경험담). 뽑은 사람만의 잘못이 아니라, 뽑기 전에 맞는지 확인할 표식이 없었다는 지적이다.
          </p>
          <p className="leading-7">
            랙 앞의 일은 대개 이렇게 작다. 케이블 한 가닥을 꽂고, 빛이 지나는 끝을 닦고, 새 서버를 며칠 돌려 보고, 멀리서 사람을 불러 대신 손을 빌린다. 그 작은 일마다 현장에서는 왜 굳이 그렇게 할까?
          </p>
          <p className="leading-7">
            전기가 랙까지 오는 길과 A/B 두 줄을 몇 %까지 쓰는지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#small-case">데이터센터 전기 인입 경로</Link>에서 다뤘다. 여기서는 그 줄 앞에 선 사람의 손을 따라간다.
          </p>
          <p className="leading-7">
            지금은 사고가 큰 장비가 아니라 작은 손동작에서 시작한다는 것만 들고 가면 된다. 어떤 손동작이 위험한지는 랙 앞의 일을 순서대로 나눠야 보인다.
          </p>
        </div>
        <ContentBoundary article="dc-rack-floor-practice" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 서버 한 대가 일을 시작하기까지 다섯 번 손이 간다</h2>
        <div className="mb-6">
          <ShortExplainer spec={BLACK_BOX} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 랙 앞의 일은 다섯 단계다. 서버를 건물 안으로 들여와 랙에 올리고, 전기를 꽂고, 빛 신호 케이블로 다른 장비와 잇고, 며칠 동안 세게 돌려 불량을 거른 뒤에는 멀리서 신호를 읽으며 지킨다.
          </p>
          <ol>
            <li>들여오기: 출입 신청, 반입 목록, 무게를 들어 올릴 장비</li>
            <li>꽂기: 서버마다 여러 가닥인 전원 코드</li>
            <li>잇기: 빛이 지나는 케이블 끝과 그 양쪽 포트</li>
            <li>태워 보기: 잔금을 치르기 전 며칠 동안의 부하 시험</li>
            <li>지키기: 원격 신호, 대신 손을 빌리는 작업, 고장 부품 반출</li>
          </ol>
          <p className="leading-7">
            다섯 단계에는 공통점이 있다. 한 가닥, 한 대로 보면 실패할 확률이 아주 작지만 같은 일을 수백 번 되풀이하므로, 낮은 확률도 개수만큼 곱해져 반드시 몇 번은 터진다.
          </p>
          <p className="leading-7">
            둘째 공통점은 사람이 보는 표식과 실제 연결이 어긋날 수 있다는 것이다. 앞의 2008년 사고가 그랬고, 같은 줄에 꽂은 두 코드나 앞뒤 이름이 다른 서버도 그렇다.
          </p>
          <p className="leading-7">
            바깥에서 보는 흐름은 이 두 가지만 잡으면 된다. 그렇다면 실제 클러스터에서는 같은 일을 몇 번이나 되풀이할까?
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 서버 32대를 받으면 꽂고 닦을 끝이 700개가 넘는다</h2>
        <ClusterCountViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            GPU 서버 32대를 랙 8개에 4대씩 새로 받는다면(가정), 사람이 손으로 다룰 끝은 몇 개이고 처음부터 불량으로 걸러질 서버는 몇 대일까?
          </p>
          <p className="leading-7">
            랙당 4대는 NVIDIA 설계 가이드가 열 문제로 4대를 넘기지 말라고 한 값이다. 서버 한 대에는 GPU 8개짜리 서버의 사용자 가이드대로 전원 코드 6가닥과 GPU끼리 잇는 400Gb/s 링크 8개가 붙는다고 두면, 전원 코드는 192가닥이 된다.
          </p>
          <p className="leading-7">
            링크는 256개이고 링크마다 서버 쪽과 스위치 쪽 양 끝에 광 포트가 있으니 닦고 꽂을 광 포트는 512개다. 전원 코드와 합치면 손이 가는 끝이 704개인데, 관리망과 저장망 케이블은 아직 넣지도 않았다.
          </p>
          <p className="leading-7">
            불량 서버 수는 공개 실측을 빌린다. 마이크로소프트가 학회에 낸 논문은 클러스터를 짓는 90일 동안 GPU 2만 4천여 개를 받아, 넘겨받기 전 검증에서 서버의 10.36%를 결함으로 걸렀다고 적었다. 이 비율을 32대에 대면 약 3대다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 32대 클러스터의 끝과 불량"
          question="서버 32대를 받는 날 손이 갈 끝과 인수 시험에서 걸릴 서버는 몇 개일까?"
          scope="서버와 GPU 간 링크, 전원 코드만 센다. 관리망·저장망 케이블과 스위치 사이 링크는 넣지 않는다."
          steps={[
            {
              label: "서버 수",
              expression: "8랙 × 4대",
              result: "32대",
              reason: "랙당 4대는 NVIDIA가 열 문제로 넘기지 말라고 한 상한이다. 랙 수 8은 가정이다.",
            },
            {
              label: "전원 코드",
              expression: "32대 × 6가닥",
              result: "192가닥",
              reason: "사례 서버는 3.3kW 전원부 6개에 코드가 하나씩 붙는다.",
            },
            {
              label: "GPU 간 링크",
              expression: "32대 × 8링크",
              result: "256개",
              reason: "서버 한 대에서 400Gb/s 링크 8개가 스위치로 간다.",
            },
            {
              label: "광 포트",
              expression: "256링크 × 양 끝 2",
              result: "512개",
              reason: "링크마다 서버 쪽과 스위치 쪽 끝을 각각 닦고 꽂아야 한다.",
            },
            {
              label: "인수에서 걸릴 서버",
              expression: "32대 × 10.36%",
              result: "약 3.3대",
              reason: "마이크로소프트 논문이 GPU 클러스터에서 걸러 낸 결함 비율을 빌린 추정이다(대체 지표).",
            },
          ]}
          conclusion="작은 클러스터 하나도 손이 가는 끝이 704개이고, 공개 실측 비율대로라면 받은 서버 가운데 약 3대가 인수 시험에서 걸린다."
          caveats={[
            "랙 8개와 서버 32대는 계산을 보이려고 정한 값이다(가정).",
            "10.36%는 완전히 죽은 서버만이 아니라 느린 서버까지 넣은 비율이고, 한 회사의 한 GPU 세대 값이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            약 10%라는 감각은 다른 회사 회고와도 맞는다. 4천여 GPU로 학습 인프라를 지은 Imbue는 처음 받은 머신의 약 10%가 부팅에 실패했고, 원인 대부분이 오배선, 전원부 고장, 내부 배선 누락 같은 물리 문제였다고 적었다(경험담).
          </p>
          <p className="leading-7">
            손에 든 숫자는 704개의 끝과 약 3대의 불량 서버다. 이 끝들을 다룰 때 현장이 지키는 규칙은 왜 생겼을까?
          </p>
        </div>
      </section>
    </>
  );
}
