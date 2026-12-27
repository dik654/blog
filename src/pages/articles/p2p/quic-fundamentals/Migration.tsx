import MigrationViz from "./viz/MigrationViz";

export default function Migration() {
  return (
    <section id="migration" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        와이파이에서 LTE로 바뀌면 연결은 어떻게 될까?
      </h2>
      <div className="not-prose my-8">
        <MigrationViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          휴대전화가 와이파이에서 LTE로 옮기면 발신 IP와 포트가 달라진다. 서버는 내부 구조를 알 필요 없이 패킷의 연결 ID(CID)로 기존 스트림과 키 상태를 찾을 수 있다.
        </p>
        <p>
          그러나 같은 CID가 보였다는 사실은 새 주소가 실제 peer의 주소라는
          증거가 아닙니다. 이를 곧바로 믿으면 공격자가 피해자 주소로 traffic을
          반사할 수 있습니다. 그래서 새 path가 응답을 돌려보낼 수 있는지 따로
          검증합니다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>PATH_CHALLENGE와 PATH_RESPONSE</h3>
        <p>
          새 LTE 경로로 예측하기 어려운 8바이트 값을 PATH_CHALLENGE에 담아 보낸다. PATH_RESPONSE로 같은 값이 돌아오면 상대가 그 주소에서 패킷을 받을 수 있음을 확인한다. 사용자 신원이나 네트워크의 안전성까지 인증하는 것은 아니다.
        </p>
        <p>
          검사하는 동안에도 연결 상태는 남는다. 새 경로의 왕복 시간과 혼잡 상태를 다시 평가해야 한다. 검증 패킷을 주고받는 시간과 패킷 손실 때문에 즉시 끊김 없이 전환된다는 보장은 없다.
        </p>
        <h3>경로가 바뀔 때 연결 ID를 관리하는 이유</h3>
        <p>
          같은 CID를 계속 쓰면 와이파이와 LTE에서 오간 통신이 같은 연결이라는 단서가 남는다. 상대가 미리 보낸 NEW_CONNECTION_ID를 쓰고 정해진 폐기 순서에 따라 예전 CID를 버린다. 상태 비저장 재설정 토큰과 CID 라우팅 키의 수명도 관리한다.
        </p>
        <p>
          NAT가 주소 대응을 갱신하면서 포트만 바뀌기도 한다. 이런 변화와 사용자가 직접 경로를 옮긴 경우를 관측만으로 항상 구분할 수는 없다. 상황에 맞게 경로 검증과 혼잡 정책을 적용한다.
        </p>
      </div>
    </section>
  );
}
