import { CitationBlock } from "@/components/ui/citation";
import ConfigMergeViz from "./viz/ConfigMergeViz";

const sources = [
  ["USER", "사용자 홈에서 읽은 낮은 우선순위의 파일 설정"],
  ["PROJECT", "프로젝트가 공유하는 파일 설정"],
  ["LOCAL", "현재 장비에만 두는 가장 높은 파일 우선순위"],
] as const;
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MERGE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        설정 loader의 핵심은 최종 값과 출처를 함께 남기는 것이다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={MERGE_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <ConfigMergeViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          설정 파일은 프로그램의 동작을 바꾸는 JSON 문서다. 여러 파일이 같은 값을 지정하면 나중 파일이 앞선 값을 덮을 수 있으므로 loader는 JSON을 읽기만 하는 함수가 아니며, 발견 순서와 재귀 병합에 더해 최종 값의 출처인<strong> provenance</strong>까지 함께 계산해야 한다.
        </p>
        <p>
          이 글은 commit <code>b71afdd</code>를 고정해 읽는다. 그 snapshot의 <code>ConfigLoader</code>가 직접 관리하는 출처는 USER, PROJECT, LOCAL 세 종류이고, 발견한 파일을 낮은 우선순위부터 deep merge한다. 환경 변수와 CLI 인자는 더 바깥 실행 계층에서 적용할 수 있지만, 이를 이 loader 자체의 다섯 단계 cascade라고 주장하면 실제 코드보다 넓은 설명이 된다.
        </p>

        <p>
          같은 실행에서 USER는 <code>model=slow</code>와 <code>sandbox.network=false</code>를, PROJECT는 <code>model=fast</code>와 <code>sandbox.fs=workspace</code>를 지정했고 LOCAL은 <code>sandbox.network=true</code>만 지정했다고 해 보자.
        </p>
        <p>이어 읽기 전에 세 가지를 스스로 답해 보자.</p>
        <ol>
          <li>최종 <code>model</code> 값과 그 출처는 USER와 PROJECT 가운데 어느 쪽일까?</li>
          <li>LOCAL이 <code>sandbox.network</code>만 바꾸면 PROJECT의 <code>sandbox.fs</code>는 사라질까?</li>
          <li>최종 값과 provenance를 모두 기록하면 project file에 API key를 저장해도 안전해질까?</li>
        </ol>

        <div id="paper-claw-config-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code config loader @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/config.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> 여러 위치의 JSON 설정을 결정적인 순서로 합치고 최종 field의 출처를 설명해야 한다. <strong>기여:</strong> pinned source는 USER·PROJECT·LOCAL 발견 순서, recursive merge, winner·shadowed provenance를 구현한다.
            </p>
            <p>
              <strong>전제:</strong> commit, 실행 directory, home/config path와 file bytes를 고정한다. <strong> 근거 범위:</strong> 이 loader가 읽는 file source와 inspection 결과까지다. <strong>일반화 금지:</strong> 모든 environment·CLI override, secret storage, schema validation과 권한 축소가 이 파일에서 완결된다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-4 sm:grid-cols-3">
        {sources.map(([source, description], index) => (
          <div key={source} className="min-w-0 rounded-lg border bg-card p-4">
            <span className="text-xs text-muted-foreground">
              파일 우선순위 {index + 1}
            </span>
            <strong className="mt-1 block text-sm">{source}</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          병합과 검증은 별도 단계다
        </h3>
        <p>
          <code>deep merge</code>는 object 안쪽의 field는 재귀적으로 합치고, scalar나 array처럼 더 쪼개지지 않는 값은 우선순위가 높은 값으로 바꾸는 규칙이다.
        </p>
        <p>
          그 뒤에 최종 <code>AppConfig</code>를 만들고 교차 필드 제약을 따로 검증해야 하는데, 원격 공급자를 골랐는데 인증 정보가 없거나 read-only 모드와 쓰기 전용 기능을 함께 켠 경우는 필드 하나하나의 타입만으로는 찾기 어렵다. 오류 메시지에는 잘못된 값과 함께 어느 설정 파일이나 환경 변수에서 왔는지도 보여 줘야 고치기 쉽다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Secret과 일반 설정은 저장 경로가 다르다
        </h3>
        <p>
          API key나 OAuth token을 프로젝트 설정에 저장하면 저장소와 로그를 타고 노출될 수 있다. 일반적인 hardening에서는 OS keychain이나 전용 secret store를 쓰지만, 이 snapshot의 OAuth 구현은 별도 credentials JSON을 임시 파일에 쓴 뒤 rename한다.
        </p>
        <p>
          여기서는 ‘권장 저장 방식’과 ‘현재 구현 방식’을 구분하고, 진단 출력의 redaction·파일 권한·crash durability는 따로 검증한다.
        </p>
        <p>
          이어지는 <strong>bootstrap</strong> 절은 설정 출처를 발견하는 순서를, <strong>OAuth</strong> 절은 인증 정보의 저장과 갱신을 본다. 마지막 <strong>remote</strong> 절에서는 환경 변수로 upstream proxy를 준비하는 현재 helper와, 별도 transport가 갖춰야 할 session protocol을 구분한다.
        </p>
      </div>
    </section>
  );
}
