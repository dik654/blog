import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CLAIMS_HEAD_SHORT, LEDGER_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

interface LedgerRow {
  claim: string;
  who: string;
  shown: string;
  unseen: string;
}

const LEDGER: readonly LedgerRow[] = [
  {
    claim: "보이는 조각에도 손실을 걸면 표현이 좋아진다",
    who: "V-JEPA 2.1 저자들",
    shown: "같은 계획 설정에서 집기 60%에서 70%(과제 10개 평균). 독립 연구진의 시험에서도 V-JEPA 2의 범위 5스텝이 2.1에서 10스텝이다.",
    unseen: "손실 하나의 기여(자료와 모델 크기도 함께 바뀜). 과제당 시행 횟수. 20점이라는 비교는 설정이 다른 줄 사이의 값이다.",
  },
  {
    claim: "인코더를 얼려도 월드 모델이 된다",
    who: "DINO-WM 저자들",
    shown: "여섯 환경에서 패치 격자 특징이 PushT 0.90(전체 한 벡터는 0.44). 독립 연구진의 시험에서 DINOv2의 범위가 10스텝으로 가장 넓은 쪽이었다.",
    unseen: "실제 로봇 결과. 행동 라벨이 없는 영상으로 배우기. 데이터가 상태·행동을 덜 덮는 환경.",
  },
  {
    claim: "인코더와 예측기를 처음부터 함께 학습해도 안정적이고 계획이 빠르다",
    who: "LeWM 저자들",
    shown: "약 1,500만 매개변수, GPU 한 장, 몇 시간. DINO-WM보다 전체 계획이 최대 48배 빠름. PushT와 Reacher에서 비교 대상보다 높은 성공률.",
    unseen: "Two-Room과 OGBench-Cube에서는 비교 대상이 앞섰다. 단순한 환경의 낮은 데이터 다양성. 긴 범위. 제안자가 아닌 쪽의 재현은 확인하지 못했다.",
  },
  {
    claim: "표현 공간에서 굴려 먼 목표도 계획한다",
    who: "한계 연구 저자들의 측정",
    shown: "5스텝 굴림은 5에서 10스텝 앞까지만 순위를 믿을 만하다. 굴림을 목표까지 늘리면 20스텝까지 유지된다. 완벽한 시뮬레이터에서도 92%가 41%로 떨어진다.",
    unseen: "전문가 없이 하위목표를 만드는 법. 시뮬레이션 밖 로봇의 폐루프 성공률. 끝까지 학습한 모델에도 같은 수치가 맞는지. 30스텝을 넘는 목표.",
  },
  {
    claim: "월드 모델이 행동 정책의 후보를 골라 줄 수 있다",
    who: "한계 연구 저자들",
    shown: "후보 8개 가운데 고르면 16개 과제 성공률 65%에서 77%, 나빠진 과제 없음.",
    unseen: "새 물체와 새 동작에서는 0 근처. 오프라인 지표만 본 실로봇 자료. 후보의 질이 낮을 때의 효과.",
  },
];

interface ClaimRow {
  claim: string;
  who: string;
  counter: string;
  read: string;
}

const CLAIMS: readonly ClaimRow[] = [
  {
    claim: "집기 성공률이 20% 오른다",
    who: "2.1 저자들(초록과 표 6 캡션)",
    counter: "같은 논문의 3.3절 본문이 10%라고 적었다. 표 6의 같은 설정끼리는 10점이다.",
    read: "방향은 독립 시험의 범위 2배와 같은 쪽이고 크기는 확정하기 어렵다.",
  },
  {
    claim: "이동 계획이 10배 빠르다",
    who: "2.1 저자들",
    counter: "경로 오차 평균은 3.032 대 2.990으로 거의 같다. 비교 대상은 제안자가 고른 이전 모델 하나다.",
    read: "속도 이득의 근거이고 정확도 이득의 근거는 아니다.",
  },
  {
    claim: "붕괴 방지가 규제 하나로 끝나고 최대 48배 빠르다",
    who: "LeWM 저자들",
    counter: "속도는 DINO-WM 한 모델과 비교한 값이다. 환경에 따라 승패가 갈리고, 단순 환경에서는 규제가 불리하다고 저자들이 적었다.",
    read: "한 가지 설계의 가능성을 보인 값이다. 모든 환경의 우위로 읽지 않는다.",
  },
  {
    claim: "예측이 완벽해도 먼 목표는 못 고른다",
    who: "한계 연구 저자들(초록의 요약)",
    counter: "같은 논문의 본문은 한계가 예측기가 아니라 점수 규칙에 있고, 굴림을 늘리면 풀린다고 보였다. 하위목표의 76%는 전문가 영상에서 가져왔다.",
    read: "월드 모델의 불가능성이 아니라 짧은 굴림과 거리 점수의 한계다.",
  },
  {
    claim: "고정한 범용 특징 위에서 월드 모델이 일반화한다",
    who: "DINO-WM 저자들",
    counter: "표의 환경에 실로봇이 없고 정답 행동이 필요하다. 독립 시험은 작은 예측기와 시뮬레이션에서 DINOv2의 범위가 10스텝임을 보였다.",
    read: "부분적으로 지지된다. 실로봇과 라벨 없는 영상은 아직 비어 있다.",
  },
];

const SOURCES = [
  { label: "V-JEPA 2.1 (arXiv 2603.14482)", href: "https://arxiv.org/abs/2603.14482", note: "방법·표 6·표 7·데이터를 본문에서 열어 확인(2026-12-25). 별도 한계 절과 손실별 기여 비교는 확인하지 못함" },
  { label: "공개 코드 V-JEPA 2·2.1 저장소(MIT)", href: "https://github.com/facebookresearch/vjepa2", note: "app/vjepa_2_1/train.py의 두 손실, 느린 복사본 교사, models/utils/masks_dist.py의 제곱근 거리를 열어 확인" },
  { label: "DINO-WM (arXiv 2411.04983)", href: "https://arxiv.org/abs/2411.04983", note: "방법과 표 1~4, 저자들이 적은 한계를 본문에서 열어 확인" },
  { label: "LeWorldModel (arXiv 2603.19312)", href: "https://arxiv.org/abs/2603.19312", note: "손실·구조·속도 주장·한계 절을 본문에서 열어 확인. 그림 안 절대 성공률은 읽지 못함" },
  { label: "LeWM 공개 코드(MIT)", href: "https://github.com/lucas-maes/le-wm", note: "train.py의 손실 계산 줄을 열어 확인(main 가지, 2026-12-25)" },
  { label: "The Planning Limits of Latent World Models (arXiv 2609.39235)", href: "https://arxiv.org/abs/2609.39235", note: "정의·범위·전략 표·완벽한 시뮬레이터·부록의 범위 절을 본문에서 열어 확인. 인코더별 폐루프 성공률은 그림에만 있어 읽지 못함" },
];

/** 본문 대응: ledger → claims → sources → prediction-questions. */
export default function Ledger() {
  return (
    <>
      <section id="ledger" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 보인 것과 못 보인 것</h2>
        <ShortExplainer spec={LEDGER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지 읽은 내용을 주장 하나당 카드 한 장으로 정리한다. 카드마다 논문이 보인 것과, 같은 자료에서 아직 시험하지 않았거나 읽지 못한 것을 나눠 적었다. 보인 것에 붙은 숫자는 모두 해당 논문의 저자가 보고한 값이고 이 블로그가 다시 돌린 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-4">
          {LEDGER.map((row) => (
            <li key={row.claim} className="rounded-lg border border-border p-4">
              <p className="text-base font-semibold leading-7">{row.claim}</p>
              <p className="text-base leading-7 text-muted-foreground">누가: {row.who}</p>
              <p className="mt-2 text-base leading-7"><span className="font-semibold">보인 것</span> {row.shown}</p>
              <p className="mt-2 text-base leading-7"><span className="font-semibold">못 본 것</span> {row.unseen}</p>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            첫째·둘째 카드는 제안자의 보고에 독립 연구진의 시험이 더해져 방향이 두 곳에서 확인된 셈이다. 넷째·다섯째 카드는 독립 연구진 한 곳의 측정이라 다른 연구가 반복해 줄 때까지 조건부로 읽고, 제안자의 보고뿐인 셋째 카드는 더 조심해서 읽는다. 행동 조건 예측기를 붙여 쓰는 방법과 그 성공률 표는 <Link to="/cs/ai/jepa-action-conditioned-planning">행동 조건 계획</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="claims" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 제안자의 말과 다른 쪽의 근거</h2>
        <ShortExplainer spec={CLAIMS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 장부를 주장 중심으로 다시 보면 읽는 규칙 셋이 나온다. 누가 쟀나(제안자인가, 아닌가), 같은 설정의 비교인가(설정이 바뀐 줄을 끼웠나), 시험한 범위 안의 값인가(그 밖으로 늘려 읽지 않았나)다. 아래 다섯 주장에 이 셋을 적용했다.
          </p>
        </div>
        <ul className="my-4 space-y-4">
          {CLAIMS.map((row) => (
            <li key={row.claim} className="rounded-lg border border-border p-4">
              <p className="text-base font-semibold leading-7">주장: {row.claim}</p>
              <p className="text-base leading-7 text-muted-foreground">누가: {row.who}</p>
              <p className="mt-2 text-base leading-7"><span className="font-semibold">반론과 한계</span> {row.counter}</p>
              <p className="mt-2 text-base leading-7"><span className="font-semibold">읽는 법</span> {row.read}</p>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            독립 연구도 한 가지 방식의 시험이라는 점은 같다. 한계 연구가 쓴 예측기는 작고 과제는 시뮬레이션이며 대부분 학습 시드 하나로 비교했다. 제안자의 숫자를 독립 숫자로 반박한다기보다, 서로 다른 조건에서 나온 두 숫자가 같은 방향을 가리키는지를 보는 일이다.
          </p>
          <p className="leading-7">
            가려진 조각을 표현으로 맞힌다는 아이디어 자체는 이 모든 후속에서 그대로다. 달라진 것은 표현을 얻는 법과 계획에 쓰는 법이고, 아직 비어 있는 것은 긴 범위와 라벨 없는 자료, 시뮬레이션 밖 실제 로봇의 반복 시험이다. 다음에 새 논문이 나오면 이 장부의 어느 칸을 채우는지부터 보면 된다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래는 2026-12-25에 본문과 공개 코드를 직접 열어 확인한 것이다. 논문 본문은 웹 페이지를 읽어 주는 도구를 거쳐 읽었으므로 인용한 표 값은 도구가 돌려준 본문 기준이다. 그림 속 값은 읽지 못했다. 핵심 숫자(표 6의 60·70·80%와 3초·14초, 표 7의 103.2초와 10.6초, 92%에서 41%와 부록 표의 0.922·0.406)는 같은 날 원문 본문을 한 번 더 열어 다시 대조했고 PDF 원본과는 대조하지 않았다.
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
          preview="시행 횟수, 손실별 기여, 그림 안 값, 제안자 쪽 평가와 새 회사 보도"
        >
          <div className={PROSE}>
            <p className="leading-7">
              2.1 로봇 실험의 과제당 시행 횟수와 손실 하나만 뺀 비교는 열어 확인하지 못했다. LeWM의 환경별 절대 성공률과 한계 연구의 인코더별 폐루프 성공률은 그림에만 있어 읽지 못한 값이다. LeWM 예측기의 크기는 본문과 부록 설명이 어긋나 둘 다 적었다.
            </p>
            <p className="leading-7">
              새 회사의 투자 보도는 사실 여부를 확인하지 못해 이 글에 쓰지 않았다. 이 글의 정리 틀(보인 것과 못 본 것, 세 질문)은 이 블로그가 비교하려고 만든 것이고 표준이 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표 6에서 2.1과 V-JEPA 2를 같은 설정(800·10·1)으로 비교하면 집기 성공률 차이는 얼마일까? (답: 10점, 20점은 설정이 다른 줄 사이의 값이다, 3절)
          </p>
          <p className="leading-7">
            5스텝으로 학습한 모델에 20스텝 앞 목표를 주면서 계획할 때만 굴림을 20스텝으로 늘리면 순위는 어떻게 될까? (답: 시험한 20스텝까지 유지된다, 6절)
          </p>
          <p className="leading-7">
            예측이 완벽한 시뮬레이터가 20스텝 앞 목표에서 41%로 떨어진 가장 그럴듯한 이유는 무엇일까? (답: 우회가 필요한 행동을 거리 점수가 낮게 매긴다, 7절)
          </p>
          <p className="leading-7">
            같은 DINOv2로 PushT 성공률이 0.44와 0.90으로 갈렸다면 고정 인코더면 충분하다고 결론 내려도 될까? (답: 아니다, 어떤 모양의 특징을 얹느냐가 승패를 갈랐다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
