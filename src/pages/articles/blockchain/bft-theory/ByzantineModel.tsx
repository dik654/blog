import ByzantineModelViz from "./viz/ByzantineModelViz";
export default function ByzantineModel() {
  return (
      <section id="byzantine-model" data-teach-level="4" className="space-y-5 [&_p]:leading-8"><h2 className="text-2xl font-bold">7. 주문 7의 어느 후보에 보낸 표인지 확인한다</h2>
        <ByzantineModelViz />

        <p>D가 A에게 <code>vote(7, X)</code>를, C에게 <code>vote(7, Y)</code>를 보낸다. D가 두 메시지 모두에 직접 서명했을 수 있다. 서명을 검증하면 누가 어떤 바이트에 서명했는지 알 수 있지만 그 사람이 거짓말하지 않는다고 증명할 수는 없다.</p>

        <p>A는 발신자가 현재 참여자 명단에 있는지, 주문 7의 현재 단계와 진행 차수에 맞는 표인지 확인한다. 후보의 내용도 서비스 규칙에 맞아야 한다. D의 표가 여러 경로로 도착해도 한 번만 센다. 이 과정을 거쳐 X의 서명자가 A·B·D가 됐다고 하자.</p>
        <p>Y가 B·C·D의 세 표를 얻으려면 B가 필요하다. B가 같은 조건에서 모순되는 표를 내지 않으면 D 혼자 두 후보를 통과시키지 못한다. 다른 단계의 서명을 한데 섞거나 대표를 바꾼 뒤 무조건 잠금을 풀면 이 전제가 사라진다. 표의 수와 표를 내는 규칙을 함께 살펴야 한다.</p>
        <p>어느 시점 뒤에는 메시지 지연이 유한한 상한 안에 들어오지만 참여자는 그 시점을 미리 모른다고 가정한다. 이를 부분 동기성이라고 한다. 그전에는 진행이 늦어져도 충돌하는 결정을 막아야 한다. 네 사람의 사례에서 필요한 표 수를 일반식으로 나타내 보자.</p>
      </section>
  )
}
