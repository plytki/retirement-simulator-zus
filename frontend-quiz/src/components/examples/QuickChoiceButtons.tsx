import QuickChoiceButtons from '../QuickChoiceButtons';

export default function QuickChoiceButtonsExample() {
  const choices = [
    { label: 'Skromne życie (2500 zł)', value: 2500 },
    { label: 'Wygodna codzienność (4500 zł)', value: 4500 },
    { label: 'Podróże i pasje (7000 zł)', value: 7000 },
  ];

  return (
    <div className="p-8">
      <QuickChoiceButtons choices={choices} onSelect={(v) => console.log('Selected:', v)} />
    </div>
  );
}
