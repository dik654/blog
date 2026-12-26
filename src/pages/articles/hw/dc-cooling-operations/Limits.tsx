import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(400kW 방, 12분, 8.3m³, 115kW 랙, 23초, 서울 외기냉방 시간)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 온도를 올리면 버틸 시간이 줄고, 숫자에도 경계가 있다</h2>
        <div className="mb-6">
          <ShortExplainer spec={LIMITS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            8절에서는 냉수 온도를 올릴수록 외기냉방 시간이 늘어난다고 했는데, 운영자들은 온도 올리기를 꺼린다. 둘 다 이유가 있고, 그 이유가 이 글의 처음과 끝을 잇는다.
          </p>
          <p className="leading-7">
            가장 큰 이유는 여유 시간이다. 냉각이 멈췄을 때 32°C까지 남은 폭은 평소 흡기가 20°C인 방이 12K, 27°C인 방이 5K이고, 3절의 분당 6°C로 보면 2분과 약 50초다. 실제로 RagingWire가 원래 냉수를 낮게 잡은 이유도 정전 대비 버퍼였다.
          </p>
          <p className="leading-7">
            그래서 온도를 올리는 일은 재기동이 빠른 칠러, UPS에 물린 펌프, 충분한 축열조와 한 묶음이다. RagingWire가 재기동을 3분 미만으로 줄인 뒤에야 냉수를 올린 순서에 이 관계가 드러난다.
          </p>
        </div>

        <ProgressiveDetail
          title="온도를 올리면 무엇을 얻고 무엇을 내줄까?"
          preview="칠러 전력과 외기냉방 시간을 얻지만, 서버 팬 전력과 성능 예측성을 내줄 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              칠러 설정을 1°C 올릴 때마다 칠러 전력이 약 3.5% 준다는 추정이 있다(ASHRAE 2005, 공급사 백서 인용). ASHRAE 발표 자료의 분석에서는 시카고에서 압축기 없이 외기로 식히며 온도를 계절 따라 오르내리게 둬도 연간 순 고장률이 20°C로 묶은 경우와 거의 같았다.
            </p>
            <p className="leading-7">
              대가는 서버 쪽에서 나온다. 흡기가 오르면 서버 팬이 더 빨리 돌아, 발표 자료 도표에서는 서버 전력이 약 1.2배, 풍량이 2배를 훌쩍 넘는다. 팬 동력은 회전수의 세제곱에 비례하는데 IT 전력으로 잡히니, PUE는 오히려 좋아 보이는 착시가 생긴다.
            </p>
            <p className="leading-7">
              같은 자료의 설명으로는 흡기 온도가 높아질수록 CPU가 터보 주파수를 못 내고, 열 설계가 부족한 서버일수록 성능이 예측하기 어려워진다. 아낀 시설 전력이 서버 팬과 느려진 작업으로 새는 지점이 있는 것이다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="GPU 서버는 왜 더 차가운 등급을 요구할까?"
          preview="ASHRAE 5판의 H1 등급은 권장 18~22°C, 허용 15~25°C다. 어떤 장비가 H1인지는 제조사가 정한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              장비 전력 밀도는 올라갔는데 칩의 최대 허용 온도는 그대로라, 흡기를 더 차게 둬야 한다. 5판이 고밀도 공랭 장비용 H1을 새로 둔 까닭이며, A1의 권장 상한 27°C가 H1에서는 22°C로 내려간다.
            </p>
            <p className="leading-7">
              제조사 사양은 의무, ASHRAE는 권고로 다룬다. 같은 홀에 A1 장비와 H1 장비가 섞이면 방의 설정은 더 엄한 쪽을 따라야 하므로, GPU 랙을 들이기 전에 제조사에 등급을 묻는다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="GPU 하나가 더우면 왜 잡 전체가 느려질까?"
          preview="분산 학습은 매 스텝 모든 GPU가 서로를 기다려서, 가장 느린 GPU 하나의 속도가 전체 속도가 된다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 논문의 표에서는 GPU 온도가 50°C에서 77°C로 오르자 코어 클럭이 1.93GHz에서 1.38GHz로 떨어졌고, 동기화가 많은 단계에서 큰 지연이 생겼다. 8절의 예시 출력에 쓴 1.38GHz가 이 값이다.
            </p>
            <p className="leading-7">
              1만 개가 넘는 GPU 클러스터를 분석한 다른 논문은 느려짐 때문에 평균 잡 완료 시간이 1.34배 늘었다고 보고하면서, 약 70°C로 비정상적으로 뜨거운 GPU가 다른 GPU보다 약 20% 느렸던 사례를 적었다. 다만 온도가 높다고 늘 느려지는 것은 아니라는 단서도 붙였다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있다. 3절의 분당 6°C는 공기만 데워진다는 단순화이고, 41°C와 17분은 공급사 백서의 열 모델이다. 6절의 50L와 분당 34°C는 가정을 깐 추정이며, 23초와 1,872초는 2010년대 CPU 랙 실험이다.
          </p>
          <p className="leading-7">
            GPU 랙의 펌프 정지 실측은 공개본을 찾지 못했다. 칩 보호 임계값은 펌웨어와 BMC 안에 있고, 유량 상실 시험 결과는 인증과 시운전 계약 문서로 남기 때문이다. 그래서 1초와 30초 같은 벤더 숫자를 단독으로 인용하지 않았다.
          </p>
          <p className="leading-7">
            외기냉방 시간은 재분석 격자 자료로 센 값이라 관측소 실측과 다르고, 6K 접근 온도는 일반적인 가정이어서 실제 설비 사양으로 바꾸면 시간이 달라진다. 경험담으로 표시한 사례는 한 사람의 회고라 일반 기준으로 쓰지 않았다.
          </p>
          <p className="leading-7">
            사고가 끝난 뒤에도 남는 것이 있다. 과열을 겪은 한 운영자는 그 뒤 몇 달 동안 회전식 디스크 고장이 조금 늘었다고 말했다(경험담). 그래서 과열 구역 장비는 관찰 목록에 올리고 디스크 상태와 메모리 오류를 몇 주 더 자주 본다.
          </p>
          <p className="leading-7">
            끄는 순서도 미리 정한다. 냉각이 끊겼을 때 덜 중요한 랙부터 끄는 순서가 없으면 결정을 미루다 결국 전부 꺼진다는 회고가 여러 번 나온다(경험담). 런던 사고 뒤 Google도 열부하를 단계적으로 줄이는 방법을 개발하겠다고 재발 방지책에 적었다.
          </p>
          <p className="leading-7">
            고르는 기준은 처음 질문 그대로인데, 멈추면 몇 분인지는 칠러 재기동과 축열조로, 펌프가 서면 몇 초인지는 어느 펌프가 섰는지와 UPS 연결로 센다. 평소 온도와 습도는 그 여유와 쿠폰 측정 안에서 올린다.
          </p>
          <p className="leading-7">
            열이 칩에서 시설까지 가는 길의 원리는{" "}
            <Link to="/cs/gpu/hw-power-cooling#cooling-path">서버 전력·냉각</Link>에, 냉각 방식을 고르는 기준은{" "}
            <Link to="/cs/gpu/datacenter-site-readiness#cooling-type">데이터센터 현장 준비</Link>에 있다. 펌프와 팬을 받치는 배터리 시간 계산은{" "}
            <Link to="/cs/gpu/dc-power-intake-path#trace">데이터센터 전기 인입 경로</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 400kW 방에 칠러를 재기동 4분짜리로 바꾸고 평소 흡기를 27°C로 올렸다. 축열조는 얼마나 작아질 수 있고, 공기만 데워질 때 32°C까지 남는 시간은 어떻게 될까? (답: 3절, 9절)
          </p>
          <p className="leading-7">
            6절의 115kW 랙에서 CDU 2차 펌프가 UPS에 물려 있었는데도 정전 직전의 짧은 전압 강하에 유량이 끊겼다. 어느 장치의 어떤 동작을 먼저 의심하고, 무엇을 바꿔야 할까? (답: 6절)
          </p>
          <p className="leading-7">
            서울에서 냉수 7°C로 돌던 센터가 18°C로 올리면 외기냉방 시간과 겨울 동파 관리의 무게는 각각 어떻게 바뀔까? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
