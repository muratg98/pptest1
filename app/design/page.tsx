'use client'
import React from 'react';
import { ImagePreview } from '@/components/design/ImagePreview';
import { ToolPanel } from '@/components/design/ToolPanel';
import { useImageContext } from '@/contexts/ImageContext';

const Design = () => {
  const { 
    selectedSize, 
    setSelectedSize,
    frameThickness, 
    setFrameThickness,
    edgeDesign, 
    setEdgeDesign,
    setOriginalImage,
    setCroppedImage,
    setCropData
  } = useImageContext();

  const handleImageReplace = () => {
    setOriginalImage(null);
    setCroppedImage(null);
    setCropData(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">PrinterPix Designer</h1>
        </div>
      </header>

      {/* Main Design Interface */}
      <div className="flex p-8 px-42">
        {/* Image Preview - 2/3 width */}
        <div className="w-4/5 ">
          <ImagePreview />
        </div>

        {/* Tool Panel - 1/3 width */}
        <div className="w-1/5 ">
          <ToolPanel
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
            frameThickness={frameThickness}
            setFrameThickness={setFrameThickness}
            edgeDesign={edgeDesign}
            setEdgeDesign={setEdgeDesign}
            onImageReplace={handleImageReplace}
          />
        </div>
      </div>
    </div>
  );
};

export default Design;