import ComparisonChart from "../../viz/ComparisonChart";

export default function DiscountFactorViz() {
  return (
    <ComparisonChart
      question="나중에 받을 1원은 오늘 얼마일까?"
      caption="가로축은 기다리는 햇수, 세로축은 오늘의 가치다. 실선은 연 3%, 점선은 연 8%로 할인한 값이다."
      choices={[5, 10, 30]}
      unit="년"
      firstX={0}
      yTick={0.25}
      decimals={2}
      series={[
        { label: "연 3%", value: (years) => 1 / 1.03 ** years },
        { label: "연 8%", value: (years) => 1 / 1.08 ** years },
      ]}
      format={(amount) => amount.toFixed(2) + "원"}
      summary="10년 뒤에 받을 1원은 오늘 약 0.74원과 0.46원으로 1.6배 차이가 난다. 30년 뒤라면 0.41원과 0.10원으로 네 배 넘게 벌어진다. 오랜 기간에 걸쳐 돈을 버는 사업일수록 어떤 할인율로 평가했는지 함께 봐야 한다."
    />
  );
}
