import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMIT, LOSS, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "./StorageEngineLocator";
import LsmLifecycleViz from "./viz/LsmLifecycleViz";
import WalDurabilityViz from "./viz/WalDurabilityViz";
import ReadCandidatesViz from "./viz/ReadCandidatesViz";
import LevelTierViz from "./viz/LevelTierViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">키 A를 지운 뒤에도 옛값 9를 읽을 수 있을까</h2>
        <LsmLifecycleViz />
        <p className="text-lg leading-8">
          키 A에 7을 썼다가 9로 고친 뒤 지웠다. 지금 읽으면 A는 없다. 그런데 9를 쓴 직후의 상태를 계속 읽는 프로그램에게는 여전히 9가 보여야 한다. 이때의 읽기 시점을 고정한 것을 스냅숏(snapshot)이라고 한다.
        </p>
        <p className="leading-7">
          LSM 트리는 변경할 때마다 순번과 종류를 붙인 기록을 하나씩 더한다. 새 기록은 복구용 로그와 메모리 표를 거쳐 정렬된 파일로 옮겨 간다. 디스크에서 같은 위치를 세 번 찾아 고쳐 쓸 필요가 없다.
        </p>
        <p>
          그 대신 읽을 때는 여러 곳에 흩어진 기록 중에서 조회 시점에 맞는 하나를 골라야 한다. 나중에 파일을 합칠 때도 그 답이 달라지지 않게 해야 한다.
        </p>
        <StorageEngineLocator current="lsm-tree" />
      </section>

      <section id="write-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">성공한 쓰기는 어디까지 남을까</h2>
        <WalDurabilityViz />
        <p>
          첫 요청 <code>Put(A, 7)</code>에 순번 41이 붙었다고 하자. 먼저 복구용 로그(WAL)에 41번을 덧붙인다. 다음에는 새 항목을 바로 찾을 수 있도록 메모리의 정렬된 표(memtable)에 넣는다.
        </p>
        <p>
          메모리 표가 기준에 닿으면 그 표는 더 바꾸지 않는다. 새 표가 다음 쓰기를 받는 동안 기존 표를 디스크의 정렬 파일(SSTable)로 옮긴다. 이 작업을 플러시(flush)라고 한다.
        </p>
        <p>
          록스디비(RocksDB)에서 동기화를 기다리지 않는 쓰기는 WAL을 운영체제 버퍼에 넘긴 뒤 성공을 알릴 수 있다. 그때 프로그램만 종료되면 남아 있는 WAL로 복구할 수 있다. 전원이 꺼지면 장치에 도착하지 않은 최근 변경은 사라질 수 있다.
        </p>
        <p>
          <code>sync=true</code>는 돌려주기 전에 WAL을 저장 장치까지 동기화하도록 요청한다. WAL을 껐다면 파일로 옮기기 전에 프로그램만 종료돼도 값을 잃을 수 있다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="쓰기 경계의 세 책임">
          <div className="bg-background p-4">
            <strong className="text-sm">WAL</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">아직 정렬 파일로 옮기지 않은 변경을 다시 적용한다. 성공 응답 뒤에도 기록이 남을지는 동기화 설정에 달려 있다.</p>
          </div>
          <div className="bg-background p-4">
            <strong className="text-sm">Memtable</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">새 기록을 정렬해 바로 읽거나 다음 변경을 추가할 수 있다.</p>
          </div>
          <div className="bg-background p-4">
            <strong className="text-sm">SSTable</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">더 바뀌지 않는 항목들을 정렬해 보관한다. 다음 변경은 새 항목으로 남긴다.</p>
          </div>
        </div>
      </section>

      <section id="read-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">55번 시점의 답과 61번 시점의 답</h2>
        <ReadCandidatesViz />
        <p>
          A의 세 기록을 <code>A@41=7</code>, <code>A@52=9</code>, <code>A@60=tombstone</code>으로 적어 보자. 60번은 삭제를 표시한다. 록스디비의 내부 키에는 사용자 키 뒤에 순번과 값의 종류가 붙는다. 같은 키에서는 순번이 클수록 앞에 온다.
        </p>
        <p>
          조회할 때는 새 변경을 받는 표와 더는 바뀌지 않는 표, 정렬 파일에서 A의 후보를 모은다. 그중 스냅숏의 순번 이하에서 가장 큰 순번을 고른다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[38rem] border-collapse text-left text-xs leading-5">
            <thead className="text-muted-foreground">
              <tr>
                <th className="px-3 py-3">조회 시점</th>
                <th className="px-3 py-3">제외되는 항목</th>
                <th className="px-3 py-3">선택되는 항목</th>
                <th className="px-3 py-3">사용자가 보는 결과</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-3 py-3 font-mono">스냅숏 55</td>
                <td className="px-3 py-3">A@60은 아직 없음</td>
                <td className="px-3 py-3 font-mono">A@52=9</td>
                <td className="px-3 py-3 font-bold">A = 9</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-3 font-mono">스냅숏 61</td>
                <td className="px-3 py-3">없음</td>
                <td className="px-3 py-3 font-mono">A@60=tombstone</td>
                <td className="px-3 py-3 font-bold">없음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          삭제 표시(tombstone)는 그 시점부터 이전 값을 가린다. 삭제 표시를 보고도 더 오래된 파일에서 A=7을 찾아 돌려주면 지운 값이 되살아난다. 반대로 55번 시점의 조회가 남아 있는 동안 A@52를 없애면 그 시점의 결과가 달라진다.
        </p>
        <p>
          정렬 파일의 블룸 필터(Bloom filter)가 정상적으로 A가 없다고 알려 주면 그 파일의 데이터 블록은 읽지 않아도 된다. 있을 수 있다고 나오면 색인과 실제 데이터를 확인한다. 필터만으로는 어떤 순번이 보이는지, 삭제 표시가 있는지 알 수 없다.
        </p>
      </section>

      <section id="compaction" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">파일을 합칠 때 남겨야 할 항목</h2>
        <LevelTierViz />
        <p>
          메모리 표를 파일로 여러 번 옮기면 같은 키 범위를 담은 정렬 묶음(run)이 늘어난다. 병합(compaction)은 이 묶음들을 키와 순번에 따라 합쳐 새 정렬 파일을 만드는 일이다.
        </p>
        <p>
          열려 있는 스냅숏에 필요한 값은 남겨야 한다. 아래층의 옛값이 다시 보일 수 있다면 삭제 표시도 남긴다. 새 파일을 파일 목록(manifest)에 안전하게 등록한 뒤에야 기존 파일을 없앨 수 있다.
        </p>
        <p>
          층별 병합(leveled)은 첫 층인 L0 아래에서 같은 층의 파일끼리 키 범위가 겹치지 않게 정리한다. 키 하나를 찾을 때 열어 볼 파일과 중복 저장 공간을 줄일 수 있다. 대신 아래층과 겹치는 부분을 여러 번 다시 쓸 수 있다.
        </p>
        <p>
          크기별 병합(tiered)은 크기가 비슷한 묶음들을 모아 두었다가 늦게 합친다. 같은 바이트를 여러 번 쓰는 일을 줄일 수 있지만 읽을 묶음과 임시 공간이 늘어날 수 있다. 두 방식을 비교할 때는 입력 분포와 읽기, 쓰기의 비율을 함께 본다.
        </p>
        <ExplainedFormula
          question="20MB를 저장하라는 요청에 실제로는 몇 배를 쓸까?"
          idea="물리 쓰기에 어느 작업을 포함할지 먼저 정한다. 그 양을 같은 관측 기간에 사용자가 쓰는 데 성공한 바이트 수로 나눈다."
          formula={String.raw`WA=\frac{B_{\mathrm{WAL}}+B_{\mathrm{flush}}+B_{\mathrm{compaction}}}{B_{\mathrm{user}}}`}
          mobileFormula={"\\begin{aligned}W&=B_{\\mathrm{WAL}}+B_{\\mathrm{flush}}\\\\&\\quad+B_{\\mathrm{compaction}}\\\\WA&=W/B_{\\mathrm{user}}\\end{aligned}"}
          annotatedFormula={String.raw`WA=\frac{\underbrace{B_{\mathrm{WAL}}+B_{\mathrm{flush}}+B_{\mathrm{compaction}}}_{\text{저장 계층이 실제로 쓴 바이트}}}{\underbrace{B_{\mathrm{user}}}_{\text{성공한 사용자 쓰기 바이트}}}`}
          operations={[
            { expression: String.raw`20+20+60=100\ \mathrm{MB}`, annotation: ["복구 기록 20MB", "정렬 파일로 옮긴 양 20MB", "병합 결과 60MB"] },
            { expression: String.raw`100/20=5`, annotation: ["같은 기간의 사용자 쓰기 20MB로 나눈다.", "이 범위에서 쓰기 증폭은 5다."] },
          ]}
          terms={[
            { symbol: "WA", name: "쓰기 증폭", description: "사용자가 쓴 한 바이트당 관측한 저장 계층에서 쓴 바이트 수다." },
            { symbol: "B_user", name: "사용자 쓰기", description: "같은 기간에 성공한 논리 쓰기의 바이트 수다." },
            { symbol: "B_WAL", name: "WAL 쓰기", description: "복구 기록과 그 경계를 표시하는 데 쓴 바이트 수다." },
            { symbol: "B_flush", name: "정렬 파일 쓰기", description: "메모리 표를 정렬 파일로 옮길 때 쓴 바이트 수다." },
            { symbol: "B_compaction", name: "병합 결과 쓰기", description: "병합하면서 새 파일에 다시 쓴 바이트 수다." },
          ]}
          assumptions={["모든 항을 같은 기간과 같은 계층에서 잰다.", "압축 전과 후 중 어느 쪽인지 정한다. 메타데이터와 임시 파일을 포함했는지도 밝힌다.", "특정 엔진의 실측치와 구분하기 위해 계산용으로 가정한 수치를 쓴다."]}
          interpretation="사용자 쓰기 20MB를 처리하면서 복구 기록에 20MB, 정렬 파일로 옮길 때 20MB, 병합 결과로 60MB를 썼다. 이 범위에서 총 100MB를 썼으니 쓰기 증폭은 5다."
        />
      </section>

      <section id="stall" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">밀린 양이 한도에 닿기까지 걸리는 시간</h2>
        <ShortExplainer spec={LIMIT} />
        <p>
          새로 들어오는 쓰기를 처리하는 동안 정렬 파일을 만들고 합치는 작업이 뒤처질 수 있다. 이때 밀린 메모리 표와 L0 파일, 병합을 기다리는 바이트가 늘어난다. 그대로 두면 읽어야 할 파일과 임시 공간도 늘어난다. 록스디비는 이 세 가지에 한도를 두고 쓰기를 늦추거나 멈춘다.
        </p>
        <ExplainedFormula
          question="한도까지 1,000MB가 남으면 언제 도달할까?"
          idea="매초 새로 생기는 일에서 그동안 처리한 양을 빼면 밀린 일이 늘어나는 속도가 나온다. 이 속도가 양수일 때만 남은 양을 그 값으로 나눈다."
          formula={String.raw`t_{\mathrm{limit}}=\frac{D_{\mathrm{limit}}-D_0}{\max(\lambda_{\mathrm{ingest}}-\mu_{\mathrm{compact}},0)}`}
          mobileFormula={"\\begin{aligned}r&=\\lambda_{\\mathrm{ingest}}-\\mu_{\\mathrm{compact}}\\\\t_{\\mathrm{limit}}&=\\frac{D_{\\mathrm{limit}}-D_0}{r},\\ r>0\\end{aligned}"}
          annotatedFormula={String.raw`t_{\mathrm{limit}}=\frac{\underbrace{D_{\mathrm{limit}}-D_0}_{\text{한도까지 남은 일}}}{\underbrace{\max(\lambda_{\mathrm{ingest}}-\mu_{\mathrm{compact}},0)}_{\text{초마다 늘어나는 일}}}`}
          operations={[
            { expression: String.raw`80-60=20\ \mathrm{MB/s}`, annotation: ["입력 80MB/s", "처리 60MB/s", "초당 20MB씩 밀린다."] },
            { expression: String.raw`1000/20=50\ \mathrm{s}`, annotation: ["한도까지 1,000MB", "평균이 유지되면 약 50초"] },
          ]}
          terms={[
            { symbol: "D", name: "처리 예정량", description: "아직 파일로 옮기거나 병합해야 할 양이다. D₀는 처음 밀린 양이고 한도는 넘지 않았다고 본다." },
            { symbol: "λ_ingest", name: "입력 속도", description: "사용자 쓰기로 새로 생기는 일의 양을 초당 바이트로 나타낸다." },
            { symbol: "μ_compact", name: "처리 속도", description: "뒤에서 밀린 일을 처리하는 속도다." },
          ]}
          assumptions={["짧은 구간에서 두 속도와 한도는 일정하다.", "입력이 처리량 이하이고 처음에 여유가 있으면 이 모형에서는 한도에 닿지 않는다.", "실제 엔진에서는 L0 파일 수와 제한 조건을 따로 관찰한다.", "여기서는 1GB를 1,000MB로 둔다."]}
          interpretation="입력이 80MB/s이고 처리량이 60MB/s이면 초당 20MB가 밀린다. 한도까지 1,000MB가 남았다면 약 50초 뒤에 도달한다. 평균 입력이 낮아도 순간적으로 쓰기가 몰리면 파일 수 제한이 먼저 걸릴 수 있다."
        />
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">지운 값이 다시 보이거나 새 값이 사라진다면</h2>
        <ShortExplainer spec={LOSS} />
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-2">
          {[
            ["WAL에 남기기 전 성공 응답", "재시작해도 메모리 표의 값을 복구할 기록이 없다."],
            ["동기화 전에 전원이 꺼짐", "운영체제 버퍼에만 있던 최근 복구 기록이 사라질 수 있다."],
            ["삭제 표시를 너무 일찍 제거", "아래층에 남은 옛값이 다시 보일 수 있다."],
            ["열린 스냅숏에 필요한 값을 제거", "같은 시점을 다시 읽었는데 결과가 달라진다."],
            ["밀린 병합을 방치", "L0 파일과 임시 공간이 늘어난다. 더 많이 읽어야 하므로 요청 처리도 늦어진다."],
            ["쓰기 제한을 무시", "호출한 스레드가 오래 기다릴 수 있다. 지연을 허용하지 않는 쓰기는 미완료 상태로 돌아올 수 있다."],
          ].map(([title, description]) => (
            <div key={title} className="bg-background p-4">
              <strong className="break-keep text-sm">{title}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
        <p>
          다음 실무 글은 여기서 다룬 쓰기와 읽기, 병합의 세 단계에서 출발한다. 어떤 설정을 골라 복구와 쓰기 증폭, 쓰기 지연을 시험할지 순서대로 살펴본다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">원 논문과 록스디비에서 각각 확인할 점</h2>
        <ShortExplainer spec={SOURCE} />
        <div id="paper-lsm-1996">
          <CitationBlock source="O’Neil et al. · The Log-Structured Merge-Tree" citeKey={1} href="https://doi.org/10.1007/s002360050048">
            <p>원 논문은 메모리와 디스크에 나눠 저장한 항목을 조금씩 합쳐 가는 방식(rolling merge)과 삽입이 잦을 때의 비용을 설명한다.</p>
            <p>현재 록스디비의 WAL 동기화와 블룸 필터, 스냅숏, 쓰기 제한 설정은 구현과 운영 문서에서 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-rocksdb-source">
          <CitationBlock source="facebook/rocksdb · commit 2dc6bc5" citeKey={2} href="https://github.com/facebook/rocksdb/tree/2dc6bc51b498c7fcae16e78a54de9058181c8b75">
            <p>이 판본의 소스에서 내부 키의 순번과 종류, WAL에 쓴 뒤 메모리 표에 넣는 순서, 스냅숏을 고려한 병합을 확인할 수 있다. 메모리 표와 L0 파일 수, 대기 중인 바이트 수에 따른 쓰기 제한도 살펴볼 수 있다.</p>
            <p>장비와 설정에 따라 달라지는 성능과 내구성은 별도로 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-rocksdb-operations">
          <CitationBlock source="RocksDB 공식 Wiki · WAL·Snapshot·Write Stalls" citeKey={3} href="https://github.com/facebook/rocksdb/wiki/Write-Stalls">
            <p>운영 문서에서 WAL의 복구 역할과 동기화 조건, 스냅숏의 순번 보존, 쓰기를 제한하는 세 가지 원인을 확인했다.</p>
            <p>문서의 기본값과 설명은 바뀔 수 있다. 적용할 때는 해당 판본과 실제로 출력한 설정값을 다시 확인한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="review" className="not-prose scroll-mt-20 border-y border-border py-5" aria-labelledby="lsm-review-title">
        <p className="text-[10px] font-bold text-primary">복습</p>
        <h2 id="lsm-review-title" className="mt-2 text-xl font-bold">키 A의 기록에서 세 질문에 답하기</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 쓰기</strong><span className="mt-2 block">복구 기록과 메모리 표, 정렬 파일은 각각 어떤 손실을 막거나 비용을 줄일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 읽기</strong><span className="mt-2 block">55번과 61번 시점에서 같은 키 A의 값이 달라지는 이유는 무엇일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 합치기</strong><span className="mt-2 block">어떤 값과 삭제 표시를 없앨 수 있을까? 병합이 밀리면 왜 쓰기를 제한할까?</span></li>
        </ol>
      </section>

      <StorageEngineMapReturn current="lsm-tree" />
    </article>
  );
}
