import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_5 } from "./viz/sectionHeads.shorts";
const OPTIONS = [
  {
    option: "A · 소켓 기준",
    owner: "프로세스 관리자",
    behavior: "포트가 열리면 요청을 보낸다",
    risk: "동기화 중인 복제본이 요청을 받을 수 있다",
    status: "기각",
  },
  {
    option: "B · 검증 상태 기준",
    owner: "배포 플랫폼",
    behavior: "동기화와 첫 블록, 대표 조회를 확인한 뒤 요청을 보낸다",
    risk: "점검과 순차 배포 정책을 따로 구현해야 한다",
    status: "제안",
  },
  {
    option: "C · 외부 대체 출처 자동 조회",
    owner: "헬리오스의 복구 기능",
    behavior: "첫 동기화 실패 시 외부 루트를 다시 고른다",
    risk: "많이 나온 값을 신뢰할 기준으로 오인할 수 있다",
    status: "기본으로 끔",
  },
] as const;

export default function Decision() {
  return (
    <section id="decision" className="mb-16 scroll-mt-20">
      <h2 className="mb-3 text-2xl font-bold">배포안과 재검토 조건</h2>
      <ShortExplainer spec={SECTION_5} />
      <p className="mb-6 max-w-3xl break-keep text-base leading-7 text-muted-foreground">실행 성능은 측정 전이다. 먼저 준비가 끝나기 전에 요청을 받거나 신뢰하던 기준이 바뀌지 않도록 최소 조건부터 정한다.</p>

      <div className="not-prose min-w-0 max-w-full overflow-x-auto border-y border-border py-3" aria-label="Helios 시작 정책 대안 비교">
        <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
          <thead>
            <tr className="text-muted-foreground">
              <th className="px-3 py-2">대안</th>
              <th className="px-3 py-2">상태 기록 담당</th>
              <th className="px-3 py-2">요청을 보내는 조건</th>
              <th className="px-3 py-2">주요 위험</th>
              <th className="px-3 py-2">현재 판정</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {OPTIONS.map((row) => (
              <tr key={row.option}>
                <td className="px-3 py-3 font-bold">{row.option}</td>
                <td className="px-3 py-3">{row.owner}</td>
                <td className="px-3 py-3">{row.behavior}</td>
                <td className="px-3 py-3">{row.risk}</td>
                <td className="px-3 py-3 font-bold text-primary">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose [overflow-wrap:anywhere] prose-neutral mt-8 max-w-none dark:prose-invert">
        <h3>ADR-HC-001 · 제안 단계</h3>
        <p><strong>[A]</strong> 첫 배포안은 헬리오스 0.12.0으로 고정한다. 네트워크 설정과 허용한 합의·실행 접속점, 체크포인트 출처를 명시한다. <code className="whitespace-normal [overflow-wrap:anywhere]">strict_checkpoint_age=true</code>를 적용하고 자동 외부 조회는 끈다.</p>
        <p>헬리오스에서 먼저 확인할 항목은 동기화 상태와 첫 블록 확보다. 같은 후보에서 대표 조회가 증명 검사까지 통과해야 배포 플랫폼이 서비스에 연결한다. 동기화 상태는 헬리오스가, 요청을 받을지는 배포 플랫폼이 기록해 두 제어기가 같은 상태를 동시에 바꾸지 않게 한다.</p>
        <h3>아직 측정하지 않은 가설</h3>
        <p>소켓만 보고 요청을 보낼 때보다 검증을 기다리면 잘못된 응답을 줄이면서도 허용한 시작 시간 안에 준비할 수 있을까? <strong>[O]</strong> 코드에서 소켓과 동기화가 따로 움직인다는 점은 확인했다. <strong>[M]</strong> 실제 파드의 시작 시간 p50·p95와 대표 조회 시간, 대체 출처 실패율은 미측정이다. 어느 쪽이 안정적이고 얼마나 빠른지는 아직 알 수 없다.</p>
        <h3>후보를 격리해 시험하고 이전 버전으로 되돌린다</h3>
        <p>실행 파일과 네트워크, 접속점과 체크포인트를 고정한 뒤 후보 전용 네임스페이스에서 다음 상황을 재현한다.</p>
        <ul>
          <li>포트가 일찍 열린 경우와 오래된 체크포인트</li>
          <li>31·33바이트 파일과 체크포인트 기록 중단</li>
          <li>다른 네트워크에 속한 접속점</li>
          <li>대체 출처가 응답하지 않거나 서로 다른 값을 보낸 경우</li>
        </ul>
        <p>실행마다 설정 요약 해시와 체크포인트 출처, 동기화 상태와 첫 블록, 대표 조회 결과와 서비스 편입 시각을 남긴다. 실패하면 후보에만 요청을 끊는다. 이전 실행 파일과 비밀값을 가린 설정, 체크포인트 백업으로 되돌리고 같은 점검을 다시 통과하는지 본다.</p>
        <h3>채택과 재검토 기준</h3>
        <p>모든 사례에서 조기 편입은 허용하지 않는다. 이전 버전으로 복구해 다시 요청을 받고 정해 둔 시작 시간도 지키면 채택할 수 있다. 다른 체인과 오래된 기준, 손상된 파일을 정상으로 처리하거나 안전하게 복구할 수 없다면 기각한다. 헬리오스 버전과 체크포인트 형식, 네트워크 설정, 접속점 API, 배포 플랫폼이나 서비스 수준 목표(SLO)가 바뀌면 이 결정 기록(ADR)을 재검토한다.</p>
      </div>
    </section>
  );
}
