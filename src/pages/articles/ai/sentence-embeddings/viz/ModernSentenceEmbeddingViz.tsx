import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const accent = "var(--primary)";
const border = "var(--border)";
const muted = "var(--muted-foreground)";

function Arrow({ x1, y1, x2, y2, id, active }: { x1: number; y1: number; x2: number; y2: number; id: string; active: boolean }) {
  return <g><defs><marker id={id} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill={active ? accent : muted} /></marker></defs><motion.line x1={x1} y1={y1} x2={x2} y2={y2} stroke={active ? accent : muted} strokeWidth="1.25" markerEnd={`url(#${id})`} initial={false} animate={{ opacity: active ? 1 : 0.28, pathLength: active ? 1 : 0.7 }} /></g>;
}

function Box({ x, y, w, h, label, detail, active, dashed = false }: { x: number; y: number; w: number; h: number; label: string; detail?: string; active: boolean; dashed?: boolean }) {
  return <motion.g initial={false} animate={{ opacity: active ? 1 : 0.46, scale: active ? 1.025 : 1 }} style={{ transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}><rect x={x} y={y} width={w} height={h} rx="7" fill={active ? "color-mix(in srgb, var(--primary) 10%, transparent)" : "var(--background)"} stroke={active ? accent : border} strokeWidth="1.25" strokeDasharray={dashed ? "5 4" : undefined} /><text x={x + w / 2} y={y + h / 2 - (detail ? 4 : -3)} textAnchor="middle" className="fill-foreground text-[10px] font-bold sm:text-[9px]">{label}</text>{detail ? <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="fill-muted-foreground text-[8px] sm:text-[7px]">{detail}</text> : null}</motion.g>;
}

function Scene({ id, eyebrow, title, description, labels, notes, children }: { id: string; eyebrow: string; title: string; description: string; labels: readonly string[]; notes: readonly string[]; children: (active: number) => ReactNode }) {
  const controls = useAnimatedScenes(labels.length, 6200, {
    loop: false,
    autoPlay: false,
  });
  const active = controls.active;

  return (
    <VizFrame documentFlow
      eyebrow={eyebrow}
      title={title}
      description={description}
      className="my-8 !block !h-auto !max-h-none !overflow-visible [&>figcaption]:mb-3 [&>figcaption>h3]:mt-1 [&>figcaption>h3]:text-base [&>figcaption>h3]:leading-6 sm:[&>figcaption]:mb-5 sm:[&>figcaption>h3]:mt-2 sm:[&>figcaption>h3]:text-lg sm:[&>figcaption>h3]:leading-7"
      canvasClassName="!h-auto !max-h-none !overflow-visible !px-3 !py-4 sm:!p-7"
    >
      <div
        id={controls.playbackId}
        data-viz-id={id}
        tabIndex={0}
        role="group"
        aria-label={`${title}의 ${labels.length}단계 흐름`}
        onKeyDown={controls.onKeyDown}
        className="min-w-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-live-only="true" className="flex min-h-0 flex-col justify-center sm:min-h-[24rem]">
          <p className="text-[11px] font-black text-primary">장면 {String(active + 1).padStart(2, "0")} / {String(labels.length).padStart(2, "0")}</p>
          <h4 className="mt-1 break-keep text-sm font-bold leading-6 sm:mt-2 sm:text-base sm:leading-7">{labels[active]}</h4>
          <div data-viz-canvas className="mt-3 min-w-0 sm:mt-5">
            <MotionConfig transition={controls.reducedMotion ? { duration: 0 } : undefined}>
              {children(active)}
            </MotionConfig>
          </div>
          <p className="mt-4 border-l border-primary/45 pl-3 text-xs leading-6 text-muted-foreground">{notes[active]}</p>
        </div>
        <AnimatedSceneControls
          labels={[...labels]}
          active={active}
          playing={controls.playing}
          reducedMotion={controls.reducedMotion}
          setActive={controls.setActive}
          setPlaying={controls.setPlaying}
        />
        <StaticSceneList labels={labels} notes={notes} />
      </div>
    </VizFrame>
  );
}

export function SentenceVectorViz() {
  const labels = ["토큰별 문맥 벡터", "패딩 제외", "평균과 정규화", "문장 사이의 거리"] as const;
  const notes = [
    "인코더가 문장을 한 번에 읽어도 각 토큰에는 문맥을 반영한 벡터가 하나씩 남는다.",
    "길이를 맞추려고 채운 패딩은 더할 때도, 나눌 개수를 셀 때도 뺀다. 그림에는 실제 토큰 네 개가 남는다.",
    "네 벡터의 평균을 구한다. 평균이 영벡터가 아니면 길이를 1로 맞춰 문장끼리 방향을 비교할 수 있다.",
    "어떤 두 문장을 가깝게 둘지는 학습할 때 정해진다. 질문과 정답을 짝지어 학습하면 두 벡터가 가까워지도록 모델이 바뀐다.",
  ] as const;
  return <Scene id="sentence-vector-viz" eyebrow="문장에서 관계로" title="토큰 네 개로 문장 벡터 하나 만들기" description="패딩을 뺀 네 칸이 평균에 들어간다. 훈련에 쓴 문장 쌍에 따라 가까운 벡터의 의미가 달라진다." labels={labels} notes={notes}>{active => <svg viewBox="0 0 360 220" role="img" aria-label={labels[active]} className="block h-auto w-full"><g>{[0,1,2,3,4].map(i => <motion.rect key={i} x={10+i*38} y={42+(i%2)*16} width="29" height="42" rx="5" fill={i===4 ? "var(--muted)" : "var(--background)"} stroke={active===0 ? accent : border} strokeWidth="1.25" animate={{ y: active >= 1 && i===4 ? 126 : 42+(i%2)*16, opacity: active >= 1 && i===4 ? .25 : 1 }} />)}</g><text x="94" y="113" textAnchor="middle" className="fill-muted-foreground text-[9px]">h₁ · h₂ · h₃ · h₄ · PAD</text><Arrow x1={199} y1={82} x2={224} y2={82} id="sentence-pool-a" active={active >= 2}/><Box x={229} y={48} w={55} h={68} label="평균" detail="토큰 4개" active={active === 2}/><Arrow x1={285} y1={82} x2={306} y2={82} id="sentence-pool-b" active={active >= 2}/><motion.circle cx="327" cy="82" r="18" fill="color-mix(in srgb, var(--primary) 10%, transparent)" stroke={active >= 2 ? accent : border} strokeWidth="1.25" animate={{ scale: active === 3 ? 1.12 : 1 }} /><text x="327" y="86" textAnchor="middle" className="fill-foreground text-[10px] font-bold">z</text>{active === 3 ? <g><circle cx="274" cy="172" r="14" fill="var(--background)" stroke={accent} strokeWidth="1.25"/><circle cx="307" cy="162" r="14" fill="var(--background)" stroke={accent} strokeWidth="1.25"/><circle cx="337" cy="188" r="14" fill="var(--background)" stroke={border} strokeWidth="1.25"/><text x="291" y="211" textAnchor="middle" className="fill-muted-foreground text-[9px]">정답 쌍은 가깝게</text></g> : null}</svg>}</Scene>;
}

export function BiEncoderFlowViz() {
  const labels = ["질의와 문서를 한 쌍씩 계산", "문서 벡터를 미리 저장", "질의 벡터로 후보 검색", "상위 후보만 재정렬"] as const;
  const notes = [
    "교차 인코더로 문서 전체를 검색하면 새 질의가 올 때마다 문서 수만큼 질의와 문서를 한 쌍씩 읽는다.",
    "이중 인코더는 문서만 따로 읽을 수 있다. 문서를 벡터로 바꿔 색인에 저장해 두면 다른 질의에도 쓸 수 있다.",
    "새 질의 하나를 벡터로 바꾸고 근사 최근접 이웃(ANN) 색인에서 가까운 문서 벡터를 찾는다.",
    "교차 인코더가 질의와 각 후보를 함께 읽어 순위를 다시 매긴다. 처음에 후보에서 빠진 문서는 이때도 찾을 수 없다.",
  ] as const;
  return (
    <Scene id="bi-encoder-flow-viz" eyebrow="검색 후 재정렬" title="문서 벡터를 미리 만들면 어떤 계산이 줄어들까" description="같은 질의로 모든 문서를 읽을 때와 색인에서 후보를 추려 읽을 때를 비교한다." labels={labels} notes={notes}>
      {active => (
        <svg viewBox="0 0 360 220" role="img" aria-label={labels[active]} className="block h-auto w-full">
          <Box x={8} y={76} w={58} h={54} label="질의" detail="검색 시" active={active !== 1}/>
          {active === 0 && (
            <>
              <Arrow x1={67} y1={88} x2={94} y2={69} id="bienc-a" active />
              <Arrow x1={67} y1={118} x2={94} y2={150} id="bienc-repeat" active />
            </>
          )}
          {active === 1 && <Arrow x1={136} y1={86} x2={136} y2={132} id="bienc-build" active />}
          {active >= 2 && <Arrow x1={67} y1={118} x2={94} y2={150} id="bienc-query" active />}
          <Box x={97} y={35} w={78} h={50} label={active===0 ? "q+d₁" : "문서 벡터"} detail={active===0 ? "한 쌍 계산" : "미리 계산"} active={active <= 1}/>
          <Box x={97} y={135} w={78} h={50} label={active===0 ? "q+d₂…M" : "ANN 색인"} detail={active===0 ? "반복" : "세대 g"} active={active <= 2}/>
          {active >= 2 && <Arrow x1={176} y1={148} x2={211} y2={100} id="bienc-b" active />}
          <g>{[0,1,2,3].map(i => <motion.circle key={i} cx={220+i*27} cy={103+(i%2?15:-15)} r="11" fill={i<2 && active>=2 ? "color-mix(in srgb, var(--primary) 12%, transparent)" : "var(--background)"} stroke={i<2 && active>=2 ? accent : border} strokeWidth="1.25" />)}
          </g>
          {active === 3 && <Arrow x1={252} y1={128} x2={329} y2={141} id="bienc-c" active />}
          <Box x={332} y={86} w={20} h={68} label="↕" detail="순위" active={active === 3}/>
        </svg>
      )}
    </Scene>
  );
}

export function EmbeddingArtifactViz() {
  const labels = ["질의와 문서 구분", "토큰 수 제한", "벡터를 만드는 규칙", "색인과 질의의 버전 대조"] as const;
  const notes = [
    "이 모델은 질의 앞에 query:를, 문서 앞에 passage:를 붙여 학습했다. 검색할 때도 같은 방식으로 입력을 구분한다.",
    "토크나이저가 다르면 같은 문장도 토큰 수가 달라질 수 있다. 몇 개까지 받고 어느 쪽을 자를지도 정해 둔다.",
    "토큰 벡터를 하나로 합치는 방법과 정규화 규칙을 기록한다. 벡터의 차원과 값을 저장할 자료형도 맞춘다.",
    "색인 g42를 쓸 때는 질의 인코더도 g42에 등록한 설정인지 확인한다. 벡터 길이가 같아도 설정이 어긋나면 순위가 뒤바뀔 수 있다.",
  ] as const;
  return (
    <Scene id="embedding-artifact-viz" eyebrow="체크포인트만으로 부족한 정보" title="질의와 문서를 같은 기준으로 검색하는 법" description="색인 g42에서 질의와 문서가 어떤 설정을 공유하고 어디에서 달라지는지 살펴본다." labels={labels} notes={notes}>
      {active => (
        <svg viewBox="0 0 360 220" role="img" aria-label={labels[active]} className="block h-auto w-full">
          <Box x={8} y={42} w={74} h={46} label="query:" detail="질의 접두어" active={active===0}/>
          <Box x={8} y={132} w={74} h={46} label="passage:" detail="문서 접두어" active={active===0}/>
          <Arrow x1={83} y1={65} x2={109} y2={89} id="artifact-a" active={active >= 1}/>
          <Arrow x1={83} y1={155} x2={109} y2={131} id="artifact-passage" active={active >= 1}/>
          <Box x={112} y={72} w={72} h={76} label="토크나이저" detail="길이와 방향" active={active===1}/>
          <Arrow x1={185} y1={88} x2={211} y2={78} id="artifact-b" active={active >= 2}/>
          <Box x={214} y={54} w={68} h={48} label="인코더" detail="버전" active={active===2}/>
          <Arrow x1={248} y1={103} x2={248} y2={116} id="artifact-pool" active={active >= 2}/>
          <Box x={214} y={119} w={68} h={48} label="풀링·정규화" detail="차원·자료형" active={active===2}/>
          <Arrow x1={283} y1={143} x2={308} y2={132} id="artifact-c" active={active === 3}/>
          <Box x={311} y={67} w={41} h={86} label="g42" detail="색인" active={active===3}/>
        </svg>
      )}
    </Scene>
  );
}

export function EmbeddingEvaluationViz() {
  const labels = ["질의별 정답 문서", "후보에 든 정답 비율", "중요한 정답의 순위", "배포 비용과 검색 품질"] as const;
  const notes = [
    "질의 하나에 정답 문서가 여러 개일 수 있다. 어느 시점의 문서에 어떤 판정 기준을 적용했는지 함께 기록한다.",
    "정답 네 건 중 세 건이 상위 열 개에 들면 재현율(Recall@10)은 75%다. 이 열 개 안에서 순서만 바꿔도 빠진 한 건은 찾을 수 없다.",
    "DCG는 문서별 점수를 순위에 따라 낮춰 더한다. 예를 들어 3위 점수는 log₂(3+1)인 2로 나눈다. 이상적인 순서의 점수(IDCG)가 양수이면 DCG를 IDCG로 나눠 NDCG를 구한다.",
    "언어와 문서 길이, 분야별 품질 기준을 통과한 모델끼리 비교한다. 검색 품질이 비슷하면 응답 시간의 95백분위수와 색인 용량이 선택에 영향을 준다.",
  ] as const;
  return (
    <Scene id="embedding-evaluation-viz" eyebrow="점수보다 먼저 볼 정답" title="정답을 찾은 비율이 같아도 순위가 중요하다" description="같은 세 건을 찾아도 가장 유용한 문서가 몇 위에 놓였는지에 따라 점수가 달라진다." labels={labels} notes={notes}>
      {active => (
        <svg viewBox="0 0 360 220" role="img" aria-label={labels[active]} className="block h-auto w-full">
          <Box x={8} y={70} w={66} h={70} label="정답" detail="{A,B,C,D}" active={active === 0} />
          <Arrow x1={75} y1={105} x2={99} y2={105} id="eval-a" active={active >= 1} />
          <g>
            {["A", "B", "C", "D"].map((doc, i) => (
              <g key={doc}>
                <rect x={104 + i * 24} y={72 + i * 13} width="18" height="35" rx="4"
                  fill={i < 3 ? "color-mix(in srgb, var(--primary) 10%, transparent)" : "var(--background)"}
                  stroke={active === 1 && i < 3 ? accent : border} strokeWidth="1.25"
                  strokeDasharray={i === 3 ? "4 3" : undefined} />
                <text x={113 + i * 24} y={93 + i * 13} textAnchor="middle" className="fill-foreground text-[10px]">{doc}</text>
              </g>
            ))}
          </g>
          <text x="149" y="166" textAnchor="middle" className="fill-muted-foreground text-[10px]">3 / 4 = 75%</text>
          <Arrow x1={197} y1={118} x2={220} y2={84} id="eval-b" active={active >= 2} />
          <Box x={223} y={54} w={59} h={48} label="DCG" detail="실제 순위" active={active === 2} />
          <text x="252" y="114" textAnchor="middle" className="fill-foreground text-[12px]">÷</text>
          <Box x={223} y={119} w={59} h={48} label="IDCG" detail="최적 순위" active={active === 2} />
          <Arrow x1={283} y1={78} x2={306} y2={55} id="eval-c" active={active === 3} />
          <Box x={309} y={35} w={43} h={38} label="NDCG" active={active === 3} />
          <Box x={309} y={91} w={43} h={38} label="p95" active={active === 3} />
          <Box x={309} y={147} w={43} h={38} label="GB" active={active === 3} />
        </svg>
      )}
    </Scene>
  );
}
