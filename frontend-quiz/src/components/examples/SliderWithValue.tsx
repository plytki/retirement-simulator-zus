import { useState } from 'react';
import SliderWithValue from '../SliderWithValue';

export default function SliderWithValueExample() {
  const [value, setValue] = useState(4500);

  return (
    <div className="p-8 max-w-2xl">
      <SliderWithValue
        value={value}
        onChange={setValue}
        min={1500}
        max={15000}
        step={100}
      />
    </div>
  );
}
