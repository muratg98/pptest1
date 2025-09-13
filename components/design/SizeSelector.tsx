import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SizeSelectorProps {
  selectedSize: string;
  onSizeSelect: (size: string) => void;
}

const sizeOptions = {
  popular: [
    { size: '20x20cm', price: '£12.99' },
    { size: '30x30cm', price: '£19.99' },
    { size: '40x40cm', price: '£29.99' },
    { size: '50x50cm', price: '£39.99' },
  ],
  portrait: [
    { size: '20x30cm', price: '£15.99' },
    { size: '30x40cm', price: '£24.99' },
    { size: '40x60cm', price: '£39.99' },
    { size: '50x70cm', price: '£49.99' },
  ],
  landscape: [
    { size: '30x20cm', price: '£15.99' },
    { size: '40x30cm', price: '£24.99' },
    { size: '60x40cm', price: '£39.99' },
    { size: '70x50cm', price: '£49.99' },
  ],
  square: [
    { size: '15x15cm', price: '£9.99' },
    { size: '25x25cm', price: '£16.99' },
    { size: '35x35cm', price: '£26.99' },
    { size: '45x45cm', price: '£36.99' },
  ],
};

export const SizeSelector = ({ selectedSize, onSizeSelect }: SizeSelectorProps) => {
  const [activeSizeTab, setActiveSizeTab] = useState('popular');

  const renderSizeOptions = (options: typeof sizeOptions.popular) => (
    <div className="grid grid-cols-1 gap-3 mt-4">
      {options.map(({ size, price }) => (
        <div
          key={size}
          className={`size-option cursor-pointer rounded border p-3 transition ${
            selectedSize === size ? 'border-pink-500 bg-pink-50' : 'border-gray-200 hover:border-pink-300'
          }`}
          onClick={() => onSizeSelect(size)}
        >
          <div className="flex justify-between items-center">
            <span className="font-medium text-foreground">{size}</span>
            <span className="price-text">{price}</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Tabs value={activeSizeTab} onValueChange={setActiveSizeTab} className="w-full">
      {/* Size Tabs — flush with top, no background */}
      <TabsList className="grid w-full grid-cols-4 gap-1 mb-2 bg-transparent p-0 border-b border-gray-200">
        <TabsTrigger
          value="popular"
          className="px-2 py-1 text-xs bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-pink-500"
        >
          Popular
        </TabsTrigger>
        <TabsTrigger
          value="portrait"
          className="px-2 py-1 text-xs bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-pink-500"
        >
          Portrait
        </TabsTrigger>
        <TabsTrigger
          value="landscape"
          className="px-2 py-1 text-xs bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-pink-500"
        >
          Landscape
        </TabsTrigger>
        <TabsTrigger
          value="square"
          className="px-2 py-1 text-xs bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-pink-500"
        >
          Square
        </TabsTrigger>
      </TabsList>

      <TabsContent value="popular">{renderSizeOptions(sizeOptions.popular)}</TabsContent>
      <TabsContent value="portrait">{renderSizeOptions(sizeOptions.portrait)}</TabsContent>
      <TabsContent value="landscape">{renderSizeOptions(sizeOptions.landscape)}</TabsContent>
      <TabsContent value="square">{renderSizeOptions(sizeOptions.square)}</TabsContent>
    </Tabs>
  );
};
