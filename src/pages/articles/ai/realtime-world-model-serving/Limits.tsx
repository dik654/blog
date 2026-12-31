import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RT_ROBOT, RT_COMPARE } from "./viz/serving.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Dreamer 4(2025-09), arXiv 2509.24527",
    href: "https://arxiv.org/abs/2509.24527",
    note: "프레임당 256 토큰(Minecraft)·192프레임 맥락·동역학 모델 1.6B·프레임당 순전파 4번(K=4)을 HTML 본문에서 확인. 초당 프레임 수와 속도 표는 렌더되지 않아 확인하지 못함",
  },
  {
    label: "Self Forcing, arXiv 2506.08009",
    href: "https://arxiv.org/abs/2506.08009",
    note: "굴러가는 캐시(가장 오래된 항목 제거), 첫 묶음을 보지 못하게 하는 어텐션 제한, 4스텝, H100 한 장에서 묶음 단위 17.0장/초·0.69초와 한 장씩 8.9장/초·0.45초(저자 평가). 앞 10만 자만 읽음",
  },
  {
    label: "CausVid, arXiv 2412.07772",
    href: "https://arxiv.org/abs/2412.07772",
    note: "초록: 양방향 모델을 인과 모델로 바꾸고 분포 맞추기 증류로 50스텝을 4스텝으로, 단일 GPU 9.4장/초(KV 캐시). 본문은 읽지 않음",
  },
  {
    label: "DreamZero(2026-02), arXiv 2602.15922",
    href: "https://arxiv.org/abs/2602.15922",
    note: "HTML 앞 10만 자: 순진한 구현 약 5.7초에서 약 150ms, GB200 두 장 약 7Hz, 표 1의 최적화별 배속, DiT 캐싱 유효 스텝 16→4, 스텝 4→1 변형 약 350ms→약 150ms, 보통 VLA는 소비자 GPU에서 20Hz 이상이라는 서술",
  },
  {
    label: "LingBot-World 2.0(2026-07), arXiv 2607.07534",
    href: "https://arxiv.org/abs/2607.07534",
    note: "720p 초당 60장, 비동기 잠재 생성과 전용 작업자 복원, 컨트롤 신호에 따른 캐시 조정, 안정과 기억을 구분하는 한계 서술. GPU 수·지연 수치·보간 기여는 논문에 없음",
  },
  {
    label: "Matrix-Game 3.0(2026-04), arXiv 2604.08995",
    href: "https://arxiv.org/abs/2604.08995",
    note: "초록만 확인: 5B 모델 720p 최대 40장/초, 분포 맞추기 증류 기반, 복원기 경량화(pruning)와 양자화, 카메라를 고려한 기억 검색과 주입. GPU와 스텝 수는 없음",
  },
  {
    label: "World Labs, RTFM(2025-10-16)",
    href: "https://www.worldlabs.ai/blog/rtfm",
    note: "4K 초당 60장은 초당 10만 토큰 이상, 한 시간 지속은 1억 토큰 이상 맥락(순진한 방식 기준), 자세를 붙인 프레임을 쓰는 맥락 저글링, H100 한 장에서 추론",
  },
];

/** 본문 대응: 10(robot) → 11(compare) → 12(sources) → review(prediction-questions). 숫자는 ../realtime-world-model-serving.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="robot" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 로봇 계획의 마감은 프레임 아닌 행동 묶음</h2>
        <ShortExplainer spec={RT_ROBOT} />
        <div className={PROSE}>
          <p className="leading-7">
            사람이 보는 월드 모델은 프레임마다 수십 ms가 마감이다. 로봇이 쓰는 월드 모델은 마감이 행동 묶음이라, 다음 묶음을 내는 데 걸린 시간 동안 팔이 이전 묶음을 계속 실행할 수 있다면 더 긴 지연도 견딘다.
          </p>
          <p className="leading-7">
            DreamZero가 이 차이를 숫자로 보여 준다. 순진한 구현은 행동 묶음 하나에 약 5.7초가 걸렸고, 병렬화와 캐싱, 컴파일, 양자화, 스텝 줄이기를 쌓아 약 150ms, 약 7Hz까지 줄였다고 보고한다(저자 평가, GB200 두 장). 5.7 ÷ 0.15 = 38이고 표 1의 마지막 배속도 38×다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">쌓은 최적화(GB200)</th>
                <th className="py-2 pr-3">H100 기준 구현 대비 배속</th>
                <th className="py-2">무엇을 줄였나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">기준 구현</td>
                <td className="py-2 pr-3">1.1×</td>
                <td className="py-2">순진한 구현 약 5.7초</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ CFG 병렬</td>
                <td className="py-2 pr-3">1.8×</td>
                <td className="py-2">스텝당 지연 47%</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ DiT 캐싱</td>
                <td className="py-2 pr-3">5.4×</td>
                <td className="py-2">유효 스텝 16→4</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ 컴파일·CUDA 그래프</td>
                <td className="py-2 pr-3">10.9×</td>
                <td className="py-2">개별 수치 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ 커널·스케줄러</td>
                <td className="py-2 pr-3">14.8×</td>
                <td className="py-2">개별 수치 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ NVFP4 양자화</td>
                <td className="py-2 pr-3">16.6×</td>
                <td className="py-2">개별 수치 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">+ 스텝 4→1 변형</td>
                <td className="py-2 pr-3">38×</td>
                <td className="py-2">약 350ms → 약 150ms</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 행동 묶음 중에 팔이 서 있나"
          question="행동 묶음 하나가 1초치 동작이라면, 계획이 5.7초일 때와 150ms일 때 팔은 얼마나 멈춰 있을까?"
          scope="설명용 가정이다. 묶음 하나가 1.0초 동안의 동작을 담고, 새 묶음 계산은 이전 묶음을 실행하는 동안 시작해 끝나면 바로 이어 붙인다고 단순화한다."
          steps={[
            { label: "5.7초일 때 서 있는 시간", expression: "5.7 − 1.0", result: "4.7초", reason: "묶음이 1초치인데 다음 묶음이 5.7초 뒤에 온다." },
            { label: "150ms일 때 남는 여유", expression: "1.0 − 0.15", result: "0.85초", reason: "다음 묶음이 실행이 끝나기 전에 준비된다." },
            { label: "초당 갱신 횟수", expression: "1 ÷ 0.15", result: "약 6.7Hz", reason: "논문이 적은 약 7Hz와 맞는다." },
          ]}
          conclusion="계획이 한 묶음의 실행 시간보다 빨라지는 순간부터 팔이 멈추지 않는다. 사람용 마감 50ms보다 훨씬 느슨한 조건이다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            다만 이 논문도 보통의 행동 모델이 소비자 GPU에서 20Hz 이상 도는 것에 비하면 여전히 계산이 비싸다고 적는다. 월드 모델로 계획하는 쪽이 행동 모델보다 무거운 값을 치르는 셈이며, 그 값으로 무엇을 얻는지는 <Link to="/cs/ai/world-model-latent-planning">월드 모델과 잠재 공간 계획</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="compare" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. LLM 서빙과 나란히 놓으면 어디가 같고 어디가 다른가</h2>
        <ShortExplainer spec={RT_COMPARE} />
        <div className={PROSE}>
          <p className="leading-7">
            이유는 앞 절들에서 설명했으니 여기서는 참조용으로 한 표에 모은다. 왼쪽 열은 LLM 서빙 글에서 이미 정의한 말이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">축</th>
                <th className="py-2 pr-3">LLM 서빙</th>
                <th className="py-2">실시간 영상 월드 모델 서빙</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">목표 지표</td>
                <td className="py-2 pr-3">첫 토큰 시간, 초당 토큰</td>
                <td className="py-2">프레임 마감 준수율, 조작 반응 지연</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">출력 하나의 순전파</td>
                <td className="py-2 pr-3">토큰당 1번</td>
                <td className="py-2">한 프레임에 스텝 수만큼 순전파한다. 이 예에서는 256토큰씩 4번이다.</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">캐시에 들어가는 것</td>
                <td className="py-2 pr-3">확정된 토큰 전부</td>
                <td className="py-2">잡음 제거가 끝난 프레임만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">캐시가 찰 때</td>
                <td className="py-2 pr-3">창 한도까지 쌓임, 앞부분 공유 가능</td>
                <td className="py-2">수 초에 참, 앞을 버림, 공유할 앞부분 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">묶음 처리</td>
                <td className="py-2 pr-3">여러 요청을 계속 묶음</td>
                <td className="py-2">계산이 지배하고 마감이 같아 묶기 어려움</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">부하 분산</td>
                <td className="py-2 pr-3">요청 단위</td>
                <td className="py-2">세션 고정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">늦을 때</td>
                <td className="py-2 pr-3">대기열</td>
                <td className="py-2">품질을 낮춤(추론)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">모델 밖 길</td>
                <td className="py-2 pr-3">토큰을 글자로</td>
                <td className="py-2">잠재를 화면으로, 인코딩, 전송</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            같은 것도 있다. KV 캐시를 앞에서 버리며 굴리는 모양, 메모리 용량과 대역폭이 둘 다 한계를 정한다는 점, 지표를 평균이 아니라 꼬리로 봐야 한다는 점에는 LLM 쪽 글의 도구를 그대로 가져다 쓸 수 있다.
          </p>
          <p className="leading-7">
            다른 점은 마감이 하나라는 데 있다. 이 글은 숫자를 가정 위에 쌓았으므로 실제 서비스에서는 모델 크기, 장비 효율, 연결 방식이 각각 이 표의 칸을 바꾼다. 값은 마감, 프레임당 일, 캐시 크기, GPU 점유 순으로 읽으면 된다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="10" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-24에 직접 열어 확인했다. 논문 값은 저자 평가이고 장비와 조건이 달라 서로 견주지 않았다. 초당 24장, 1.6B, 유효 200 TFLOP/s, 토큰당 KV 96 KiB, 묶음 4장, 전송 50 GB/s는 설명을 위한 가정이지 측정값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있다. Dreamer 4가 초당 몇 장을 내는지와 속도 표의 항목별 값은 열어 본 본문에 렌더되지 않아 쓰지 않았고, 한 공개 모델의 큰 판이 여러 H100에 올라갔다는 서술도 확인하지 못했다.
          </p>
          <p className="leading-7">
            잠재 프레임 하나가 화면 몇 장인지의 모델별 값, Self Forcing 부록의 굴러가는 캐시 학습 조건 전체, LingBot-World 2.0의 동적 캐시 규칙과 GPU 수, DreamZero 캐싱의 재사용 규칙은 열어 본 범위에 없었다. 프레임 앞부분을 공유하지 못한다는 설명과 끝난 프레임만 캐시에 올린다는 설명은 일반 구조에서 온 것이다.
          </p>
          <p className="leading-7">
            행동 하나에 걸리는 시간을 영상 생성형과 V-JEPA 2 표본 계획으로 견준 값과 학습 규모 표, 상용 실시간 월드 모델의 가격과 지연, 4비트 체크포인트는 원문을 열지 못해 쓰지 않았다. 발표 날짜와 모델은 빨리 바뀌므로 쓰는 시점의 원문을 다시 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="영상 월드 모델의 학습, 3D 복원, 비용 단가는 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              행동 조건으로 영상을 만드는 학습과 잠재 행동은 <Link to="/cs/ai/interactive-video-world-models">조작할 수 있는 영상 월드 모델</Link>에 맡긴다. GPU 시간 단가는 적지 않았고, 스트림당 GPU 수 × 단가라는 식과 8절의 경계 조건까지만 다뤘다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과는?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            초당 30장이면 마감은 몇 ms일까? (답: 1,000 ÷ 30 = 33.3ms, 1절)
          </p>
          <p className="leading-7">
            한 프레임의 512토큰을 한꺼번에 처리하고 잡음을 4번 제거하면 순전파 횟수와 누적 토큰 수는 각각 얼마일까? (답: 순전파 4번, 512 × 4 = 2,048토큰, 2절)
          </p>
          <p className="leading-7">
            묶음을 8장으로 키우고 초당 24장이면 입력이 기다릴 수 있는 최대 시간은 얼마일까? (답: 8 ÷ 24 = 333ms, 4절)
          </p>
          <p className="leading-7">
            맥락을 96프레임으로 줄이면 몇 초이고 캐시는 얼마일까? (답: 4.8초에 2.25 GiB, 6절의 같은 식)
          </p>
          <p className="leading-7">
            140억 모델을 마감 100ms(초당 10장)로 돌리면 GPU는 몇 장 필요할까? (답: 프레임당 143ms, 143 ÷ 100 = 1.43 → 2장, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
