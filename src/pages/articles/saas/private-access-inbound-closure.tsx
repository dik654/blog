import Overview from "./private-access-inbound-closure/Overview";
import ReachScope from "./private-access-inbound-closure/ReachScope";
import OutboundConnector from "./private-access-inbound-closure/OutboundConnector";
import PrivateEndpoint from "./private-access-inbound-closure/PrivateEndpoint";
import PerRequestDecision from "./private-access-inbound-closure/PerRequestDecision";
import AccessGate from "./private-access-inbound-closure/AccessGate";

/**
 * 사내 도구를 인터넷에 열지 않고 쓰려면
 *
 * 제품 구조는 각 사업자의 공개 문서 범위까지만 다루고 구체 설정값은 권고하지 않는다.
 */
export default function PrivateAccessInboundClosureArticle() {
  return (
    <div className="space-y-16">
      <Overview />
      <ReachScope />
      <OutboundConnector />
      <PrivateEndpoint />
      <PerRequestDecision />
      <AccessGate />
    </div>
  );
}
