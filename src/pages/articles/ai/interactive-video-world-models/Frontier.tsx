import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EVENTS_HEAD_SHORT, CONDITIONS_HEAD_SHORT, NEXT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Genie 4 발표 글 (2026-10-27)", href: "https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/", note: "신뢰 시험자 미리보기, 입력(글·키보드), 길잡이 에이전트, 한계. 해상도·프레임률·지속 숫자 없음. 2026-12-24 열어 확인" },
  { label: "Genie 모델 소개 페이지 (현재 상태)", href: "https://deepmind.google/models/genie/", note: "구독자·API 조기 접근으로 확대 중, 연속 상호작용 약 1분. 2026-12-24 열어 확인" },
  { label: "Genie 3 발표 글 (2025-08-05)", href: "https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/", note: "720p, 초당 24장, 몇 분 일관, 시각 기억 약 1분, 글 사건, 한계 다섯 항목. 2026-12-24 열어 확인" },
  { label: "GameNGen 논문 (2024-08)", href: "https://arxiv.org/abs/2408.14837", note: "초당 20장(TPU 한 대), PSNR 29.4, 사람 평가, 64프레임·64행동, 잡음 섞기(최대 0.7, 10구간), 4스텝. HTML 본문 확인" },
  { label: "Genie 1 논문 (2024-02)", href: "https://arxiv.org/abs/2402.15391", note: "약 110억 매개변수, 행동 표지 없는 학습. 초록 확인. 코드북 8개·16프레임·초당 1장은 조사 노트의 본문 열람 기록에 근거" },
  { label: "Self Forcing 논문 (2025-06)", href: "https://arxiv.org/abs/2506.08009", note: "학습 때 자기 출력과 KV 캐시 사용, 영상 단위 손실, 굴러가는 KV 캐시, 1초 미만 지연 주장. 초록 확인" },
  { label: "Matrix-Game 3.0 (2026-04)", href: "https://arxiv.org/abs/2604.08995", note: "720p 최대 초당 40장(50억 매개변수), 카메라 자세 기반 기억 검색. 초록 확인" },
  { label: "LingBot-World 2.0 (2026-07)", href: "https://arxiv.org/abs/2607.07534", note: "720p 초당 60장 구동 주장, 증류판, 한계 절의 기억 문장. 초록과 HTML 본문 확인" },
];

/** 본문 대응: 8(events) → 9(conditions) → 10(next) → 11(sources) → review(prediction-questions). 숫자는 ../interactive-video-world-models.tsx 머리 주석의 공유 숫자. */
export default function Frontier() {
  return (
    <>
      <section id="events" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 최근 세대는 글로 사건을 넣고, 소리를 함께 내고, 다른 모델이 진행을 돕는다</h2>
        <ShortExplainer spec={EVENTS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2025-08 발표한 모델은 이동 입력과 별개로 날씨를 바꾸거나 새 물체를 넣는 글 사건을 받는다고 밝혔다. 두 입력은 성격이 다르다. 이동 키는 낮은 수준의 행동이고 글 사건은 이미 만들어진 세계를 고치는 장면 편집이다.
          </p>
          <p className="leading-7">
            같은 발표는 일관성의 어려움도 적는데, 프레임마다 지금까지의 궤적을 참고해야 하고 돌아온 곳을 맞히려면 1분 전 정보를 초당 여러 번 찾아봐야 한다고 한다. 스스로 적은 한계는 다섯 항목이다. 행동 종류가 좁다, 여러 에이전트의 상호작용이 미해결이다, 실제 장소를 정확히 재현하지 못한다, 글자는 입력에 써 줘야 나온다, 몇 시간이 아니라 몇 분이다.
          </p>
          <p className="leading-7">
            2026-10-27 발표한 다음 모델은 배경음·음악·대사를 함께 만든다고 소개하고(만든 쪽의 설명), 별도의 언어 모델이 장면을 보며 목표를 작은 일로 나누고 진행을 확인하는 길잡이 구조를 설명한다.
          </p>
          <p className="leading-7">
            이 구조에서 월드 모델은 장면을 그리는 일만 맡고, 목표를 쪼개고 성공을 판정하는 일은 다른 모델이 맡는다. 로봇 예시에서는 언어 모델이 과제를 나눈 문장을 월드 모델에 글 입력으로 넘기는 방식이다. 각자의 약점을 서로의 입력으로 메우는 분업인 셈이다.
          </p>
          <p className="leading-7">
            이 발표도 한계를 적는다. 긴 세션이나 글 수정을 여러 번 거치면 시각 세부와 물체 지속성이 흐트러지고, 복잡한 물리 상호작용·소리 정확도·글자·공간 정확도·장기 일관성은 연구 중이라고 밝혔다.
          </p>
          <p className="leading-7">
            공개 모델 쪽에서도 같은 구분이 나온다. 2026-07 공개한 모델의 논문은 창 밖으로 나갔다 돌아온 곳이 기억되는 것이 아니라 다시 만들어진다고 적고, 세계가 모습은 이어지지만 같은 대상은 아니라고 표현한다. 안정과 기억은 다르다는 뜻이며, 이 글이 인용하기 가장 좋은 문장이다.
          </p>
        </div>
      </section>

      <section id="conditions" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 공개 조건 표: 누가, 언제, 어떤 숫자를, 어떤 상태로 냈는가</h2>
        <ShortExplainer spec={CONDITIONS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            기준 날짜는 2026-12-24이다. 아래 숫자는 모두 만든 쪽의 주장이며 같은 조건으로 잰 비교가 아니다. 장비, 모델 크기, 보간을 포함하는지가 달라서 프레임률을 줄 세워 우열을 가릴 수 없다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">이름(발표)</th>
                <th className="py-2 pr-3">주장한 해상도·속도</th>
                <th className="py-2 pr-3">주장한 지속·기억</th>
                <th className="py-2">공개 상태</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">초기 영상 모델(2024-02)</td>
                <td className="py-2 pr-3">160×90, 약 초당 1장</td>
                <td className="py-2 pr-3">기억 16프레임</td>
                <td className="py-2">논문만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">게임 엔진 흉내(2024-08)</td>
                <td className="py-2 pr-3">초당 20장, TPU 한 대</td>
                <td className="py-2 pr-3">과거 64프레임, 수 분 플레이 안정</td>
                <td className="py-2">논문만</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Genie 3(2025-08-05)</td>
                <td className="py-2 pr-3">720p, 초당 24장</td>
                <td className="py-2 pr-3">몇 분 일관, 시각 기억 약 1분</td>
                <td className="py-2">소수 대상 연구 미리보기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Matrix-Game 3.0(2026-04)</td>
                <td className="py-2 pr-3">720p, 최대 초당 40장(50억 매개변수판)</td>
                <td className="py-2 pr-3">카메라 자세 기반 기억 검색(수치 미확인)</td>
                <td className="py-2">공개 여부는 이 글에서 확인하지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">LingBot-World 2.0(2026-07)</td>
                <td className="py-2 pr-3">720p, 초당 60장을 구동할 수 있다고 주장(증류판, 여러 GPU 분산)</td>
                <td className="py-2 pr-3">끝없는 상호작용 주장. 한계 절은 창 밖은 다시 만든다고 적음</td>
                <td className="py-2">코드 공개(가중치는 이 글에서 확인하지 못함)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Genie 4(2026-10-27)</td>
                <td className="py-2 pr-3">숫자 없음</td>
                <td className="py-2 pr-3">소개 페이지에 연속 상호작용 약 1분</td>
                <td className="py-2">신뢰 시험자 미리보기, 구독자·API 조기 접근으로 확대 중</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 눈여겨볼 곳은 세 군데다. 첫째, 가장 최근 발표는 해상도·프레임률·지연 숫자를 내지 않았다. 숫자가 없다는 사실 자체를 읽어야 하고, 이전 세대의 숫자를 이어 붙여 추정하면 안 된다.
          </p>
          <p className="leading-7">
            둘째, 기억 1분과 한 시간 품질 유지는 서로 다른 것을 말한다. 앞의 것은 얼마나 먼 과거를 참조하느냐이고 뒤의 것은 화면이 안 무너지느냐다. 셋째, 한 논문의 60은 증류판과 여러 GPU를 전제한 숫자이고 같은 논문의 단일 GPU 주장은 작은 판에 대한 것이다.
          </p>
          <p className="leading-7">
            모델마다 조작 형식(글, 카메라 궤적, 키)이 달라 같은 조건으로 재기 어렵다는 문제도 있다. 2026-04 이후 이를 어댑터로 맞춰 여러 모델을 같은 사례에 돌린 벤치마크가 나왔는데, 초록과 본문 일부만 확인했으므로 결과를 일반화해 쓰지 않는다.
          </p>
        </div>
      </section>

      <section id="next" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 다음 글: 이것을 실시간으로 돌리려면 서버는 무엇을 해야 하는가</h2>
        <ShortExplainer spec={NEXT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2절의 계산을 다시 보면 사용자 한 명이 세션 내내 GPU 한 장의 일부를 점유한다. 언어 모델은 요청마다 짧게 계산하고 배치로 묶지만, 이 모델은 초당 20장의 프레임 마감이 사람에게 직접 보이므로 늦으면 곧 끊김이다.
          </p>
          <p className="leading-7">
            그래서 다음 글에서 다룰 질문은 프레임 하나에 몇 밀리초가 허용되는지, 굴러가는 KV 캐시가 얼마나 큰지, 사용자가 끝날 때까지 GPU를 잡고 있는 비용 구조가 어떻게 달라지는지다. 이 글의 개념은 그 글의 선행이다.
          </p>
          <p className="leading-7">
            로봇과 주행에서 이 모델을 훈련장으로 쓰는 이야기, 그럴듯한 영상과 물리를 아는 것의 차이를 재는 평가는 이 글의 범위가 아니다. 계획에 쓰는 표현 예측은 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link> 글을 보자.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-24에 열어 확인했고 확인 범위를 함께 적었다. 640×352, 공간 16배, 시간 4배, 24프레임 같은 토큰 계산의 값은 설명용 가정이며 어느 모델의 값도 아니다.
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
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="Genie 4의 해상도·프레임률·지속 시간, 두 공개 모델의 가중치 상태, 증류 논문의 수치 등은 쓰지 않았다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Genie 4는 발표 글에 해상도·프레임률·지속·지연 숫자가 없고, 한 매체가 최대 2분이라고 보도했다는 2차 인용은 원문에서 확인하지 못해 쓰지 않았다. 연속 상호작용 약 1분은 모델 소개 페이지의 문장이다.
            </p>
            <p className="leading-7">
              Matrix-Game 3.0의 공개 상태와 LingBot-World 2.0의 가중치 공개는 이번에 열어 본 초록 범위에서 확인하지 못했다. 두 논문 모두 초록 중심으로 읽어서 평가 조건과 장비 대수는 적지 않았다.
            </p>
            <p className="leading-7">
              양방향 모델을 증류하는 방법의 수치, 프레임별 잡음 방식의 효과, 과거 안내 기법은 초록 수준으로만 보았다. 잠재 행동 모델의 코드북 8개와 16프레임·초당 1장은 이번에 초록으로 되짚지 못했고 이전 조사에서 본문을 열람한 기록에 근거한다.
            </p>
            <p className="leading-7">
              영상 잠재의 시간 압축 배율은 모델마다 달라 확인하지 못했고, 잡음 제거 횟수와 프레임 시간 예산은 논문 한 편의 값이다. 가격과 GPU 시세는 쓰지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            초당 30장을 같은 4번 잡음 제거로 내려면 잡음 제거 한 번의 몫은 얼마일까? (답: 1,000 ÷ 30 ≈ 33.3ms가 프레임 하나이고 4로 나누면 약 8.3ms 이하, 3절)
          </p>
          <p className="leading-7">
            같은 가정에서 120초를 한꺼번에 만들면 토큰과 어텐션 쌍은 8초일 때의 몇 배일까? (답: 120 ÷ 8 = 15배, 어텐션 쌍은 15² = 225배, 2절)
          </p>
          <p className="leading-7">
            학습 영상이 초당 8프레임이고 코드북이 16개라면 행동이 담을 수 있는 정보는 초당 최대 몇 비트일까? (답: 4비트 × 8 = 32비트, 5절)
          </p>
          <p className="leading-7">
            잡음을 섞지 않고 학습한 모델이 왜 10~20프레임 뒤부터 무너질까? (답: 학습 때 본 깨끗한 과거와 쓸 때의 자기 출력이 달라 작은 오차가 되먹임으로 커진다, 4절)
          </p>
          <p className="leading-7">
            한 시간 품질이 유지된다는 주장은 돌아온 곳이 전과 같다는 뜻일까? (답: 아니다. 안정과 기억은 다르고, 창 밖은 다시 만들어진다고 밝힌 논문이 있다, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
