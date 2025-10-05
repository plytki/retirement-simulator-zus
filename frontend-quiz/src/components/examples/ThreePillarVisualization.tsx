import ThreePillarVisualization from '../ThreePillarVisualization';

export default function ThreePillarVisualizationExample() {
  return (
    <div className="p-8 max-w-2xl">
      <ThreePillarVisualization zus={4500} ppk={1300} investment={2000} />
    </div>
  );
}
