import PensionBarChart from '../PensionBarChart';

export default function PensionBarChartExample() {
  return (
    <div className="p-8 max-w-4xl">
      <PensionBarChart expected={7000} projected={4500} />
    </div>
  );
}
