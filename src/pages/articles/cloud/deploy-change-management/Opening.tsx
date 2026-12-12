import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CanaryDilutionViz from "./viz/CanaryDilutionViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 deploy-change-management.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 코드는 천천히 나갔는데 파일 하나가 전 세계로 갔습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2025년 11월 18일, Cloudflare에서 데이터베이스 권한 하나를 바꿨습니다. 그 바람에 나쁜 봇을 가려내는 규칙 파일이 두 배로 커졌고, 이 파일은 몇 분마다 전체 네트워크에 새로 깔리는 파일이었습니다. 커진 파일을 읽던 프로그램이 멈추면서 핵심 트래픽에 서버 오류가 났고, 주된 영향은 약 3시간 이어졌습니다.
          </p>
          <p className="leading-7">
            처음에는 외부 공격을 의심했습니다. 권한 변경이 클러스터에 조금씩 퍼지는 중이라 5분마다 멀쩡한 파일과 망가진 파일이 번갈아 나갔고, 서비스가 살았다 죽었다를 반복했기 때문입니다.
          </p>
          <p className="leading-7">
            이 회사도 프로그램 코드는 일부 서버에 먼저 내보내고 지켜본 뒤 넓힙니다. 그런데 이 파일은 그 길을 타지 않았습니다. Google의 SRE 책은 장애의 약 70%가 운영 중인 시스템을 바꾼 데서 온다고 적었고, Uptime Institute의 2026년 조사에서도 네트워크 장애 원인 1위는 설정·변경 관리 실패(41%)였습니다.
          </p>
          <p className="leading-7">
            그래서 이 글은 변경 하나가 사용자에게 닿는 길을 따라가며 두 가지를 묻습니다. 이 변경이 잘못됐다면 몇 명이 몇 분 동안 맞는가, 그리고 정말 되돌릴 수 있는가.
          </p>
          <p className="leading-7">
            컨테이너를 하나씩 갈아 끼우는 순서는{" "}
            <Link to="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#rollout-progress">컨테이너 교체와 종료 순서</Link>에서, 조금씩 넓히며 비교하는 문의 정의는{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout">서버 운영의 안전한 변경</Link>에서 다뤘습니다. 이 글은 그 위에서 실제로 굴릴 때의 판단과 사고를 다룹니다.
          </p>
          <p className="leading-7">
            지금은 천천히 내보내는 길이 있다는 것과 모든 변경이 그 길로 간다는 것이 다르다는 점만 들고 가면 됩니다. 어느 변경이 왜 그 길을 벗어나는지는 길 전체를 먼저 그려야 보입니다.
          </p>
        </div>
        <ContentBoundary article="deploy-change-management" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 변경은 네 걸음을 걸어 사용자에게 닿습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 변경은 단순하게 움직입니다. 누군가 무엇을 바꾸고, 일부 사용자에게 먼저 보내고, 그 일부를 지켜보다가 넓히거나 되돌립니다.
          </p>
          <ol>
            <li>바꾼 것을 만든다</li>
            <li>일부 사용자에게 먼저 보낸다</li>
            <li>그 일부만 떼어 지켜본다</li>
            <li>넓히거나 되돌린다</li>
          </ol>
          <p className="leading-7">
            바뀌는 대상은 네 가지입니다. 프로그램 코드, 설정과 규칙 파일, 데이터베이스의 표 구조, 사람이 장비에 직접 치는 운영 명령입니다. 코드는 대개 네 걸음을 다 밟지만, 나머지 셋은 한두 걸음을 건너뛰는 일이 많습니다.
          </p>
          <p className="leading-7">
            건너뛰는 데는 이유가 있습니다. 공격을 막는 규칙은 몇 분 안에 나가야 하고, 표 구조는 한 벌뿐이라 일부 사용자에게만 바꿀 수 없으며, 운영 명령에는 처음부터 일부라는 개념이 없습니다.
          </p>
          <p className="leading-7">
            되돌리기도 같은 길을 거꾸로 걷습니다. 그러니 되돌리는 것도 또 하나의 변경입니다. 옛 버전이 지금의 데이터와 맞지 않으면 되돌리는 순간 새로 망가집니다.
          </p>
          <p className="leading-7">
            큰 흐름은 이 네 걸음이면 충분합니다. 다음 절은 세 번째 걸음, 일부만 떼어 지켜보는 일에 숫자를 넣습니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 5%에게 20%가 실패해도 전체 화면은 1%입니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            분당 10,000건을 받는 서비스(가정)에서 새 버전을 요청의 5%에만 먼저 보냈습니다. 새 버전에는 요청 다섯 건 중 하나를 실패시키는 결함이 있습니다. 전체 오류율 경보선이 3%라면(가정) 경보가 울릴까요?
          </p>
        </div>
        <CanaryDilutionViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            새 버전이 받는 요청은 분당 500건이고 그중 100건이 실패합니다. 평소 오류를 0으로 두면(가정) 서비스 전체의 오류는 분당 100건, 전체 요청의 1%입니다. 경보선 3%에 한참 못 미치니 화면은 조용합니다.
          </p>
          <p className="leading-7">
            같은 숫자를 새 버전 몫만 떼어 보면 20%이고, 이전 버전 쪽은 0%입니다. Google SRE 워크북이 서비스 전체 지표 대신 새 버전과 대조군을 나눠 보라고 하는 이유가 이 희석입니다.
          </p>
          <p className="leading-7">
            떼어 본다고 끝나지는 않습니다. 새벽에 분당 200건(가정)만 들어온다면 1% 단계의 새 버전은 분당 2건을 받습니다. AWS는 "요청 최소 100건" 같은 데이터 수를 지켜보는 시간의 조건으로 거는데, 이 조건을 채우는 데만 50분이 걸립니다.
          </p>
          <p className="leading-7">
            그보다 적게 모은 판정은 판정이 아닙니다. 요청이 0건이면 성공률은 0을 0으로 나눈 값이 되어 숫자가 나오지 않습니다. 이 경우를 성공으로 칠지 실패로 칠지 미리 정하지 않으면 새벽 배포가 멈추거나, 반대로 아무 검증 없이 통과합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 새 버전 몫의 오류"
          question="5% 카나리의 20% 실패는 전체 화면에서 얼마로 보이고, 새벽에는 판정까지 얼마나 기다려야 하나요?"
          scope="서비스 하나의 분당 요청과 오류만 셉니다. 평소 오류는 0, 전체 경보선은 3%로 둡니다(가정)."
          steps={[
            {
              label: "새 버전이 받는 요청",
              expression: "10,000건 × 5%",
              result: "분당 500건",
              reason: "요청 단위로 5%를 새 버전에 보낸다고 둡니다.",
            },
            {
              label: "새 버전의 실패",
              expression: "500건 × 20%",
              result: "분당 100건",
              reason: "결함이 새 버전 요청 다섯 건 중 하나를 실패시킵니다.",
            },
            {
              label: "전체 화면의 오류율",
              expression: "100건 ÷ 10,000건",
              result: "1%",
              reason: "실패가 이전 버전의 성공 9,500건에 섞여 묽어집니다. 경보선 3% 아래라 조용합니다.",
            },
            {
              label: "새 버전만 뗀 오류율",
              expression: "100건 ÷ 500건",
              result: "20%",
              reason: "분모를 새 버전 몫으로 바꾸면 결함이 그대로 보입니다. 이전 버전 쪽은 0%입니다.",
            },
            {
              label: "새벽 1% 단계에서 100건 모으기",
              expression: "200건 × 1% = 분당 2건, 100건 ÷ 2건",
              result: "50분",
              reason: "시간이 아니라 모은 요청 수가 판정의 조건이므로 한산한 시간엔 기다림이 길어집니다.",
            },
          ]}
          conclusion="새 버전의 결함은 새 버전 몫만 떼어 봐야 보이고, 떼어 본 숫자도 요청이 충분히 모인 뒤에야 판정이 됩니다."
          caveats={[
            "분당 10,000건, 새벽 200건, 경보선 3%는 계산을 보이려고 정한 값입니다(가정).",
            "4xx처럼 사용자 행동을 반영하는 오류는 판정에서 빼고 따로 봅니다(Google SRE 워크북).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            떼어 볼 상대도 고릅니다. 오래 돈 서버는 캐시가 데워져 있어서, 갓 뜬 새 버전과 견주면 결함이 없어도 새 버전이 느려 보입니다. Netflix와 Google이 공개한 자동 판정 도구가 같은 시점에 새로 띄운 기준선 묶음과 비교하는 이유입니다.
          </p>
          <p className="leading-7">
            손에 남은 숫자는 둘입니다. 1%로 묽어진 20%, 그리고 새벽에 기다려야 하는 50분입니다. 다음 절은 왜 어떤 변경은 이 떼어 보기 자체를 건너뛰는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
