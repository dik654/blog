import { ConfigFrame, ConfigRule, ConfigSteps } from "./ConfigVizPrimitives";

export default function RemoteViz() {
  return (
    <ConfigFrame
      label="PINNED BOOTSTRAP BOUNDARY"
      title="환경에서 upstream proxy 연결 재료를 조립한다"
      description="현재 source는 remote flag·session ID·token·base URL·CA를 읽어 proxy subprocess 환경을 만든다."
      note="URL과 environment를 만들었다고 authenticated session transport까지 완성된 것은 아니다."
    >
      <ConfigSteps
        items={[
          {
            label: "LOCAL",
            title: "Environment",
            body: "remote·proxy flag, session ID와 base URL을 읽는다.",
            tone: "blue",
          },
          {
            label: "CHANNEL",
            title: "Enable predicate",
            body: "두 flag·session ID·token이 모두 있어야 활성화한다.",
            tone: "violet",
          },
          {
            label: "REMOTE",
            title: "Proxy state",
            body: "localhost proxy URL, CA bundle과 NO_PROXY를 만든다.",
            tone: "amber",
          },
          {
            label: "UPSTREAM",
            title: "Subprocess env",
            body: "HTTPS proxy와 여러 CA environment key를 전달한다.",
            tone: "emerald",
          },
        ]}
      />
      <ConfigRule>
        Token이 있는지는 확인하지만 signature·scope·expiry 검증은 별도 connector의 책임이다.
      </ConfigRule>
    </ConfigFrame>
  );
}
