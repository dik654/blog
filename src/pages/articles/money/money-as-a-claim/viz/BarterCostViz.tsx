import ComparisonChart from "../../viz/ComparisonChart";

export default function BarterCostViz() {
  return (
    <ComparisonChart
      question="거래할 물건이 늘면 교환 비율이 몇 개나 필요할까?"
      caption="가로축은 물건의 종류 수 n, 세로축은 교환 비율의 개수다. 실선은 직접 교환할 때의 n(n−1)/2, 점선은 한 종류를 공통 단위로 쓸 때의 n−1이다."
      choices={[5, 10, 20]}
      unit="종"
      firstX={1}
      yTick={50}
      decimals={0}
      series={[
        { label: "직접 교환", value: (n) => (n * (n - 1)) / 2 },
        { label: "공통 단위", value: (n) => n - 1 },
      ]}
      format={(count) => count + "개"}
      summary="물건이 10종이면 직접 교환할 때 비율이 45개, 공통 단위를 쓰면 9개 필요하다. 100종이면 4,950개와 99개다. 공통 단위를 쓰면 기억할 비율이 줄어든다. 거래할 상대를 찾는 수고는 이 계산에서 뺐다."
    />
  );
}
