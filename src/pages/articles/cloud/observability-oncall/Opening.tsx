import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CardinalityViz from "./viz/CardinalityViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 observability-oncall.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 장애를 보는 화면이 장애와 함께 꺼졌습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2021년 1월 4일, Slack에서 먼저 울린 것은 회사 바깥의 감시 서비스였습니다. 곧이어 사내 대시보드와 알림 서비스가 함께 내려갔고, 대시보드를 새로 띄우려던 시도도 서버를 만들어 주는 내부 서비스가 과부하라 실패했습니다.
          </p>
          <p className="leading-7">
            엔지니어들은 운영 서버에 원격으로 직접 들어가 원인을 찾았습니다. 그런데 서버 수를 자동으로 줄이는 장치가 트래픽이 줄었다고 보고 그 서버들을 회수했고, 조사하던 접속이 끊겼습니다. 팀은 자동 축소를 끄고 나서야 조사를 이어 갔습니다.
          </p>
          <p className="leading-7">
            2017년 2월 AWS S3 장애 때는 서비스 상태를 알리는 페이지의 관리 화면이 바로 그 S3에 기대고 있었습니다. 그래서 오전 11시 37분까지 서비스별 상태를 고치지 못했고, 소식은 트위터와 배너 문구로 대신 나갔습니다.
          </p>
          <p className="leading-7">
            두 장면 모두 고장 난 곳은 서비스였는데, 막힌 곳은 그 고장을 보는 눈과 고칠 사람이 들어가는 길이었습니다. 이 글은 지켜보고 사람을 깨우는 일을 따라가며 한 가지를 묻습니다. 이 감시와 호출이 무엇에 기대고 있어서 언제 함께 꺼지는가.
          </p>
          <p className="leading-7">
            서비스 수준 목표와 허용 실패량, 소진율 경보, 증상과 원인 지표의 정의는{" "}
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#small-case">Kubernetes SRE 글</Link>에서 다뤘습니다. 이 글은 그 정의를 실제로 굴릴 때 생기는 비용과 사람 쪽 사정을 다룹니다.
          </p>
          <p className="leading-7">
            처음에는 감시가 있다는 말과 감시가 지금 살아 있다는 말이 다르다는 것만 챙기면 됩니다. 그 차이가 어디서 생기는지는 신호가 사람에게 닿는 길을 먼저 그려야 보입니다.
          </p>
        </div>
        <ContentBoundary article="observability-oncall" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 숫자가 모이고 걸러져 사람을 깨우기까지 여섯 칸</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 길은 단순합니다. 서비스가 요청 수와 오류 수 같은 숫자를 내보내고, 어딘가가 그 숫자를 모아 규칙과 견줍니다. 규칙을 넘으면 울림이 생기고, 그 울림이 걸러져 전화가 되고, 전화를 받은 사람이 장애를 선언하고 사람을 모읍니다.
          </p>
          <ol>
            <li>서비스가 내보내는 숫자</li>
            <li>숫자를 시간 순서로 모아 두는 저장소</li>
            <li>규칙을 보고 울릴지 정하는 곳</li>
            <li>울림을 묶고 걸러 사람에게 보내는 곳</li>
            <li>전화를 거는 호출 서비스와 그 주의 담당자</li>
            <li>장애를 지휘하고 바깥에 알리는 사람들</li>
          </ol>
          <p className="leading-7">
            이 길은 두 방향으로 망가집니다. 울림이 너무 많으면 사람이 울림을 무시하기 시작하고, 진짜 장애도 같이 묻힙니다. 반대로 둘째 칸이나 넷째 칸이 죽으면 울림이 아예 오지 않는데, 그 고요함은 아무 일도 없는 밤과 화면상 똑같습니다.
          </p>
          <p className="leading-7">
            맨 끝 칸에도 비용이 있습니다. 전화를 받는 사람은 그 주 내내 노트북을 들고 다니고 술자리와 장거리 운전을 피합니다. 이 묶인 시간을 누가 어떻게 갚는지도 이 길의 일부입니다.
          </p>
          <p className="leading-7">
            큰 그림은 이것으로 됐습니다. 다음 절에서는 둘째 칸인 저장소에 숫자를 넣어, 무엇이 그 칸을 죽이는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 라벨 하나를 더했더니 시계열이 200배가 됐습니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            주문 API의 요청 수 지표에 사용자 번호를 하나 더 붙이면(가정), 숫자를 모으는 저장소는 무엇을 더 떠안게 될까요?
          </p>
        </div>
        <CardinalityViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            저장소는 지표 이름과 꼬리표 값의 조합마다 줄 하나를 따로 둡니다. 이 줄을 시계열이라 부르고, 꼬리표는 라벨이라 부릅니다. 경로 20개, 메서드 3개, 응답 상태 5개를 라벨로 단 요청 수 지표는 파드 하나에서 최대 300줄을 만듭니다(가정).
          </p>
          <p className="leading-7">
            파드가 30개면 9,000줄입니다. 저녁 9시 배포에서 누군가 사용자별 문제를 쫓으려고 user_id 라벨을 더했습니다. 사용자 한 명이 평균 5개 조합을 만든다고 두면, 저녁 피크 두 시간 동안 들어온 고유 사용자 36만 명이 180만 줄을 만듭니다(가정).
          </p>
          <p className="leading-7">
            줄마다 메모리를 먹습니다. 저장소 관리자였던 한 엔지니어의 계산은 줄 100만 개에 약 4.5 GiB입니다. 180만 줄이면 약 8.1 GiB로, 메모리 한도 8 GiB(가정)를 넘깁니다. 저장소는 메모리 부족으로 죽고, 다시 뜨면 같은 줄을 받아 또 죽습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 라벨 하나가 만든 줄"
          question="user_id 라벨 하나를 더하면 저장소 메모리는 얼마가 되나요?"
          scope="주문 API의 요청 수 지표 하나와 그 지표를 모으는 저장소 한 대만 셉니다. 같은 저장소의 다른 지표는 계산에서 뺍니다."
          steps={[
            {
              label: "파드 하나의 조합",
              expression: "경로 20 × 메서드 3 × 상태 5",
              result: "300줄",
              reason: "라벨 값 조합마다 시계열이 하나씩 생기므로 라벨 값 개수를 곱합니다. 실제로는 쓰이지 않는 조합이 있어 상한입니다.",
            },
            {
              label: "평소 전체",
              expression: "300줄 × 파드 30개",
              result: "9,000줄",
              reason: "파드 이름도 라벨이라 파드 수만큼 다시 곱해집니다.",
            },
            {
              label: "user_id를 더한 뒤 두 시간",
              expression: "고유 사용자 36만 명 × 평균 5개 조합",
              result: "180만 줄",
              reason: "사용자가 늘수록 줄도 끝없이 늘어납니다. 평소의 200배입니다.",
            },
            {
              label: "필요 메모리",
              expression: "180만 ÷ 100만 × 4.5 GiB",
              result: "약 8.1 GiB",
              reason: "100만 줄에 약 4.5 GiB는 2019년 판 저장소를 최악 조건으로 잡은 공개 계산입니다. 다른 공식 문서는 11 GiB를 잡아 더 일찍 넘칩니다.",
            },
            {
              label: "한도와 비교",
              expression: "8.1 GiB > 8 GiB",
              result: "메모리 부족",
              reason: "저장소가 죽고 다시 떠도 같은 줄이 들어와 재시작을 반복합니다.",
            },
          ]}
          conclusion="라벨은 더하는 것이 아니라 곱하는 것입니다. 값이 끝없이 늘어나는 라벨 하나가 감시 저장소를 죽이고, 그 순간 장애를 보는 눈도 사라집니다."
          caveats={[
            "파드 30개, 사용자당 5개 조합, 36만 명, 메모리 한도 8 GiB는 계산을 보이려고 정한 값입니다(가정).",
            "100만 줄당 메모리는 버전과 수집 간격마다 다르므로 자기 저장소의 메모리를 줄 수로 나눈 값을 직접 재서 씁니다(8절).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그럼 사용자별로 보고 싶던 정보는 어디에 둘까요? 값이 끝없이 늘어나는 차원은 요청 하나하나를 남기는 로그나 추적 기록으로 보내고, 지표에는 값의 종류가 정해진 라벨만 둡니다. 그러면 줄은 다시 9,000개로 돌아옵니다.
          </p>
          <p className="leading-7">
            이제 숫자 두 개가 손에 있습니다. 평소의 9,000줄과 저장소를 죽인 180만 줄입니다. 다음 절은 저장소가 죽은 순간 왜 아무도 깨지 않는지, 그래서 무엇을 둘씩 두는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
