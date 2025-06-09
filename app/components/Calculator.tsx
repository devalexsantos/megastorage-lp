"use client";

import { useState } from "react";
import { Volume, volumes } from "../data/spaces";
import { Minus, PlusIcon, Trash } from "lucide-react";


export function Calculator() {
  const [chartCalculator, setChartCalculator] = useState<Volume[]>(volumes);

  const livingRoomVolumes = chartCalculator.filter(item => item.category === 'sala');

  const totalSize = livingRoomVolumes.reduce((acc, item) => acc + (item.size * item.quantity), 0);

  const handleClear = () => {
    setChartCalculator(prev => prev.map(item => ({ ...item, quantity: 0 })));
  }

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-4 w-full max-w-6xl m-auto bg-white py-20 px-6">
      <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
        <div className="flex flex-col gap-4">
          <div className="w-full flex items-center justify-between">
            <span className="text-2xl text-base font-bold">Sala</span>
            <button
              className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
              onClick={handleClear}
            >
              <Trash size={16} />
              Limpar
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 space-x-8 space-y-8">
            {livingRoomVolumes.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <span className="text-sm font-semibold">{item.name}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setChartCalculator(prev =>
                        prev.map(vol => vol.id === item.id ? { ...vol, quantity: Math.max(0, vol.quantity - 1) } : vol)
                      );
                    }}
                    className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-2 py-1 border border-gray-300 rounded"
                    value={item.quantity}
                    onChange={(e) => {
                      const newQuantity = parseInt(e.target.value, 10);
                      setChartCalculator(prev =>
                        prev.map(vol => vol.id === item.id ? { ...vol, quantity: newQuantity } : vol)
                      );
                    }}
                  />
                  <button
                    onClick={() => {
                      setChartCalculator(prev =>
                        prev.map(vol => vol.id === item.id ? { ...vol, quantity: vol.quantity + 1 } : vol)
                      );
                    }}
                    className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                  >
                    <PlusIcon size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      <div className="flex flex-col items-center bg-primary-900 p-6 rounded-lg w-full md:max-w-[350px]">
        <h2 className="text-xl font-semibold text-white text-center">Você precisará de:</h2>
        <span className="text-4xl font-bold text-white text-center">{totalSize.toFixed(2)} m3</span>
      </div>
    </div>
  )
}
