import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "담보 잠그기",
  "DAI 만들기",
  "수수료 누적",
  "가격 하락",
  "청산 경로",
  "PSM 교환",
  "완료 구분",
] as const;

const SCENES = [
  {
    title: "금고에 150달러어치 담보를 맡긴다",
    detail:
      "어댑터를 거쳐 토큰 수량을 Vat의 담보 종류별 장부에 적는다. 아직 DAI도 빚도 생기지 않았다.",
    collateral: "$150",
    art: "0",
    debt: "0 DAI",
    ratio: "빚 없음",
    state: "담보만 잠김",
  },
  {
    title: "100 DAI를 꺼내면 같은 금액의 빚이 생긴다",
    detail:
      "rate를 1로 가정하면 art 100일 때 현재 빚은 100 DAI다. 담보를 찾으려면 금고의 빚을 갚아야 한다.",
    collateral: "$150",
    art: "100",
    debt: "100 DAI",
    ratio: "150%",
    state: "해당 담보 종류의 설정 확인",
  },
  {
    title:
      "담보 수량이 같아도 rate가 1.05로 오르면 빚은 105로 늘어난다",
    detail:
      "금고별 art를 다시 쓰지 않아도 담보 종류별로 공통인 rate가 바뀐다. 담보 비율은 150%에서 약 142.86%로 내려간다.",
    collateral: "$150",
    art: "100",
    debt: "105 DAI",
    ratio: "142.86%",
    state: "수수료만으로 여유 감소",
  },
  {
    title:
      "오라클 평가액이 120달러로 떨어진다고 가정하자",
    detail:
      "이때 담보 비율은 약 114.29%다. 해당 담보 종류(ilk)의 spot과 청산 설정, 오라클의 최근 갱신 내역을 함께 살핀다.",
    collateral: "$120",
    art: "100",
    debt: "105 DAI",
    ratio: "114.29%",
    state: "정책 기준과 비교 필요",
  },
  {
    title:
      "청산 조건에 걸리면 Dog가 담보와 빚을 Clipper 경매로 넘긴다",
    detail:
      "청산 여부는 따로 저장하지 않고 bark를 호출할 때 확인한다. 경매 시작과 담보 매각, 남은 부채 정리를 구분한다. 시장이 붐비거나 실행자가 참여하지 못하면 경매가 오래 걸릴 수 있다.",
    collateral: "경매에 나온 수량",
    art: "금고에서 감소",
    debt: "경매로 회수할 금액",
    ratio: "경매 진행 중",
    state: "낙찰·회수 영수증 대기",
  },
  {
    title: "PSM에서는 승인된 스테이블코인과 DAI를 직접 바꾼다",
    detail:
      "시장 가격이 1달러에서 멀어지면 차익 거래가 생길 수 있다. 발행사 위험과 수수료, 재고와 부채 한도, 일시 중지 조건에 따라 교환 결과가 달라진다.",
    collateral: "승인된 스테이블코인",
    art: "PSM 장부",
    debt: "한도 적용",
    ratio: "금고 비율과 별개",
    state: "별도 교환 경로",
  },
  {
    title: "금고의 상태와 경매 결과, PSM 교환 내역을 따로 확인한다",
    detail:
      "DAI 가격이 안정되려면 담보 장부와 오라클, 청산 시장과 직접 교환 경로가 저마다의 조건을 충족해야 한다.",
    collateral: "시점별 기록",
    art: "art × rate",
    debt: "검증된 현재값",
    ratio: "청산 기준과 비교",
    state: "단계별 처리 상태",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.title} ${scene.detail} ${scene.state}.`,
);

export default function DaiVaultViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="담보 150달러 · DAI 부채 100의 시간 흐름"
      title="DAI를 꺼낸 뒤 담보 가치와 빚은 어떻게 변할까?"
      description="한 금고에 수수료가 쌓인 뒤 담보 가격이 떨어지는 과정을 따라간다. 마지막에는 별도 교환 경로인 PSM도 살핀다."
      note="150달러와 100 DAI, rate 1.05는 계산 예시다. 가격 하락 뒤 오라클 평가액은 120달러로 가정한다. 청산 비율과 오라클, 수수료와 부채 한도는 해당 담보 종류와 배포 시점에 맞춰 확인한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="DAI Vault 부채와 청산 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-h-[44rem] space-y-4 sm:min-h-[31rem] xl:min-h-[27rem]"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`border px-1 py-2 text-center text-xs font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.4fr)_minmax(13rem,0.6fr)]">
              <div className="bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">
                  금고와 교환 기록 · {LABELS[scenes.active]}
                </p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.title}
                </h4>
                <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">
                  {scene.detail}
                </p>
              </div>
              <div className="bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">
                  현재 상태
                </p>
                <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">
                  {scene.state}
                </p>
                <p className="mt-4 text-xs leading-5 text-muted-foreground">
                  청산 조건을 확인해도 담보를 팔기까지 시간이 걸린다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                ["담보 가치", scene.collateral],
                ["부채 기준값", scene.art],
                ["현재 빚", scene.debt],
                ["담보 비율", scene.ratio],
              ].map(([label, value], index) => (
                <article
                  key={label}
                  className={`min-w-0 border bg-background p-3 ${index === 3 ? "border-primary/60" : "border-border"}`}
                >
                  <p className="text-xs font-bold text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-2 break-keep font-mono text-xs font-black leading-5">
                    {value}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex gap-1" aria-hidden="true">
              {LABELS.map((label, index) => (
                <span
                  key={label}
                  className={`h-1.5 flex-1 ${index <= scenes.active ? "bg-primary" : "bg-border"}`}
                />
              ))}
            </div>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="DAI Vault 부채·청산 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
