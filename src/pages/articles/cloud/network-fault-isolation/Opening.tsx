import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ORDER_SHORT, SCOPE_SHORT } from "./viz/order.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview, 접수 장면과 여섯 칸) → B(scope, 범위·시각·변경). 주소는 조립 파일 머리 주석의 공유 사례. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. "인터넷이 안 돼요" 한 줄에서 시작합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            아침 아홉 시 십 분에 메시지가 옵니다. "인터넷이 안 돼요." 이 한 줄에는 케이블이 빠진 것부터 주소를 못 받은 것, 방화벽 정책, 이름 해석, 특정 사이트 하나의 장애까지 전부 들어갈 수 있습니다. 아는 것은 많은데 어디부터 볼지 몰라 방화벽 화면과 스위치 화면을 번갈아 여는 사이 20분이 지나갑니다.
          </p>
        </div>
        <ShortExplainer spec={ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            좁히는 일은 지식보다 순서의 문제입니다. 패킷은 아래층이 되어야 위층으로 올라갑니다. 선이 죽어 있으면 주소가 맞아도 소용없고, 주소가 없으면 방화벽 정책을 볼 이유가 없습니다. 그래서 아래 칸부터 한 칸씩 확인하고, 처음 실패한 칸에서 멈춥니다. 그 위 칸에서 보이는 실패는 대부분 따라온 증상입니다.
          </p>
          <p className="leading-7">
            이 글은 위 그림의 여섯 칸을 주소 하나를 정해 놓고 따라갑니다. 칸마다 확인하는 명령과 읽는 법을 보고, 자주 만나는 갈림길(문까지는 되는데 밖이 안 될 때, 숫자 주소는 되는데 이름이 안 될 때, 선은 켜졌는데 통신이 안 될 때, 연결이 열리지 않을 때, 작은 것만 지나갈 때)을 하나씩 엽니다. 끝에는 패킷을 직접 보는 도구 둘과, 고친 뒤 남기는 기록의 틀을 둡니다.
          </p>
          <p className="leading-7">
            서버 한 대 안에서 CPU·메모리·디스크 가운데 어느 자원이 문제인지 좁히는 순서는{" "}
            <Link to="/cs/cloud/linux-server-interview-incident-map#picture">리눅스 서버 장애 지도</Link>에 있고, 패킷이 서버 안에서 어떤 표를 차례로 거치는지는{" "}
            <Link to="/cs/cloud/linux-network-interface-route-netfilter-dns#small-case">패킷이 프로세스에 닿기까지</Link>가 다룹니다. 여기서는 서버 바깥, 서버와 상대 사이의 길을 좁힙니다.
          </p>
          <p className="leading-7">
            여섯 칸의 순서만 손에 익어도 헤매는 시간이 크게 줄어듭니다. 다만 첫 칸은 장비가 아니라 질문입니다. 다음 절이 그 질문을 봅니다.
          </p>
        </div>
        <ContentBoundary article="network-fault-isolation" />
      </section>

      <section id="scope" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 장비를 만지기 전에 세 가지를 묻습니다</h2>
        <ShortExplainer spec={SCOPE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 질문은 "누가 안 되는가"입니다. 한 사람인지, 한 층인지, 전체인지에 따라 볼 장비가 달라집니다. 한 사람이면 그 사람의 PC와 케이블과 벽 포트, 한 층이면 그 층이 함께 쓰는 스위치와 그 층의 망 설정, 전체면 모두가 지나는 문과 바깥 회선입니다. 범위가 넓을수록 공용 장비에서 시작합니다. 한 층 전체가 안 되는데 PC 한 대의 설정을 들여다보는 것은 시간 낭비입니다.
          </p>
          <p className="leading-7">
            둘째는 "무엇이 안 되는가"입니다. 모든 사이트가 안 되는지, 특정 서비스 하나만 안 되는지, 내부 시스템은 되는지를 묻습니다. "인터넷이 안 된다"의 상당수는 "자주 쓰는 사이트 하나가 안 열린다"입니다. 다른 사이트가 열린다면 내 쪽 여섯 칸은 대부분 통과한 것이고, 그 서비스 쪽이나 그 서비스로 가는 길의 특수한 조건을 봐야 합니다.
          </p>
          <p className="leading-7">
            셋째는 "언제부터, 그 직전에 무엇이 바뀌었는가"입니다. 고장의 큰 몫은 변경 직후에 납니다. "아까부터"를 "아홉 시쯤부터"로 바꿔 받으면 그 시각 앞의 변경 기록과 장비 로그를 맞춰 볼 수 있습니다. 어제 저녁 회선 작업이 있었다면 오늘 아침의 신고는 우연이 아닐 가능성이 높습니다.
          </p>
          <p className="leading-7">
            이 세 답은 그대로 기록의 첫 줄이 됩니다. 아홉 시 십 분, 3층 전원, 외부 사이트 일부가 열리다 멈춤, 어제 저녁 회선 교체. 여기까지 적으면 후보가 이미 절반 넘게 줄어 있습니다. 변경을 기록으로 남기는 법은{" "}
            <Link to="/cs/cloud/deploy-change-management">배포와 변경 관리</Link>가 다룹니다.
          </p>
          <p className="leading-7">
            범위가 정해졌으니 이제 장비를 봅니다. 다음 절은 주소 하나를 정해 여섯 칸을 실제 명령으로 내려갑니다.
          </p>
        </div>
      </section>
    </>
  );
}
