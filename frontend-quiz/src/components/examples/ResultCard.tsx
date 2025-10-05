import ResultCard from '../ResultCard';

export default function ResultCardExample() {
  return (
    <div className="p-8 max-w-md space-y-4">
      <ResultCard
        title="Emerytura z ZUS"
        amount={4500}
        subtitle="Twoja emerytura w dzisiejszych pieniądzach"
      />
      <ResultCard
        title="Łączna emerytura (ZUS + PPK)"
        amount={5800}
        subtitle="Obliczyliśmy, ile będą warte Twoje pieniądze, biorąc pod uwagę przyszły wzrost cen (inflację)"
        variant="primary"
      />
    </div>
  );
}
