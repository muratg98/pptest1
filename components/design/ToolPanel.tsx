import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SizeSelector } from './SizeSelector';
import { OptionsPanel } from './OptionsPanel';
import { ReplaceImage } from './ReplaceImage';
import { ImageIcon, Ruler, Settings, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ToolPanelProps {
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  frameThickness: string;
  setFrameThickness: (thickness: string) => void;
  edgeDesign: string;
  setEdgeDesign: (design: string) => void;
  onImageReplace: () => void;
}

export const ToolPanel = ({
  selectedSize,
  setSelectedSize,
  frameThickness,
  setFrameThickness,
  edgeDesign,
  setEdgeDesign,
  onImageReplace,
}: ToolPanelProps) => {
  const [activeTab, setActiveTab] = useState('size');

  return (
    <div className="w-full h-[calc(100svh-200px)] flex flex-col pl-4">
      {/* Tabs with fixed height */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col border pb-0 mb-0">
        <TabsList className="grid w-full grid-cols-4 gap-1 h-auto">
          <TabsTrigger 
            value="product" 
            className="flex items-center gap-2 px-3 py-2 data-[state=active]:tab-active data-[state=inactive]:tab-inactive"
          >
            <ImageIcon className="w-4 h-4" />
            Product
          </TabsTrigger>
          <TabsTrigger 
            value="size"
            className="flex items-center gap-2 px-3 py-2 data-[state=active]:tab-active data-[state=inactive]:tab-inactive"
          >
            <Ruler className="w-4 h-4" />
            Size
          </TabsTrigger>
          <TabsTrigger 
            value="options"
            className="flex items-center gap-2 px-3 py-2 data-[state=active]:tab-active data-[state=inactive]:tab-inactive"
          >
            <Settings className="w-4 h-4" />
            Options
          </TabsTrigger>
          <TabsTrigger 
            value="replace"
            className="flex items-center gap-2 px-3 py-2 data-[state=active]:tab-active data-[state=inactive]:tab-inactive"
          >
            <RefreshCw className="w-4 h-4" />
            Replace
          </TabsTrigger>
        </TabsList>

        {/* Fixed-height tab content */}
        <div className="flex-1 overflow-y-auto">
          <TabsContent value="product" className="h-full">
            <div className="text-center py-8 text-muted-foreground">
              <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Canvas print options</p>
              <p className="text-sm">Not added yet</p>
            </div>
          </TabsContent>

          <TabsContent value="size" className="h-full">
            <SizeSelector selectedSize={selectedSize} onSizeSelect={setSelectedSize} />
          </TabsContent>

          <TabsContent value="options" className="h-full">
            <OptionsPanel
              frameThickness={frameThickness}
              setFrameThickness={setFrameThickness}
              edgeDesign={edgeDesign}
              setEdgeDesign={setEdgeDesign}
            />
          </TabsContent>

          <TabsContent value="replace" className="h-full">
            <ReplaceImage onImageReplace={onImageReplace} />
          </TabsContent>
        </div>
      </Tabs>

      {/* Add to Cart button fixed at the bottom */}
      <div className="mt-4">
        <Button className="w-full">Add to Cart</Button>
      </div>
    </div>
  );
};
