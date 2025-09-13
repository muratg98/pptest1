import React, { useRef } from 'react';
import { defaultVisibleArea, FixedCropper, FixedCropperRef, ImageRestriction } from 'react-advanced-cropper';
import 'react-advanced-cropper/dist/style.css';
import { useImageContext } from '@/contexts/ImageContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export const ImagePreview = () => {
  const { 
    originalImage, 
    croppedImage, 
    selectedSize, 
    frameThickness, 
    edgeDesign,
    setCroppedImage,
    setCropData
  } = useImageContext();
  
  const cropperRef = useRef<FixedCropperRef>(null);
  
  // Calculate stencil size based on selected size (convert cm to pixels for display)
  const getStencilSize = (size: string) => {
    if (size.includes('x')) {
      const [width, height] = size.split('x').map(s => parseInt(s));
      // Scale down for display (1cm = 20px for visual purposes)
      return {
        width: width * 20,
        height: height * 20
      };
    }
    return { width: 400, height: 400 }; // Default square
  };

  const stencilSize = getStencilSize(selectedSize);

  if (!originalImage) {
    return (
      <div className="h-[600px] flex items-center justify-center bg-muted/30 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-muted-foreground mb-2">
            No Image Selected
          </div>
          <p className="text-sm text-muted-foreground">
            Please upload an image to get started
          </p>
          <Button 
            onClick={() => window.history.back()} 
            variant="outline" 
            className="mt-4"
          >
            Back to Upload
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[800px] flex flex-col bg-white rounded-lg p-4 border">
  {/* Cropper Interface */}
  <div className="flex-1 mb-4 overflow-hidden rounded-lg">
    <FixedCropper
      ref={cropperRef}
      src={originalImage}
      stencilSize={stencilSize}
      stencilProps={{
        handlers: false,
        lines: false,
        movable: false,
        resizable: false,
        overlayClassName: 'fixed-overly',
      }}
      
      defaultPosition={defaultVisibleArea}
      imageRestriction={ImageRestriction.stencil}
      className="w-full h-full object-contain shadow-xl"
      style={{ backgroundColor: 'white' }}
    />
  </div>
</div>
  );
};