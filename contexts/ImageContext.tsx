'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CropData {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageContextType {
  originalImage: string | null;
  setOriginalImage: (image: string | null) => void;
  croppedImage: string | null;
  setCroppedImage: (image: string | null) => void;
  cropData: CropData | null;
  setCropData: (data: CropData | null) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  frameThickness: string;
  setFrameThickness: (thickness: string) => void;
  edgeDesign: string;
  setEdgeDesign: (design: string) => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const ImageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [cropData, setCropData] = useState<CropData | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('20x20cm');
  const [frameThickness, setFrameThickness] = useState<string>('2cm');
  const [edgeDesign, setEdgeDesign] = useState<string>('stretched');

  const value: ImageContextType = {
    originalImage,
    setOriginalImage,
    croppedImage,
    setCroppedImage,
    cropData,
    setCropData,
    selectedSize,
    setSelectedSize,
    frameThickness,
    setFrameThickness,
    edgeDesign,
    setEdgeDesign,
  };

  return (
    <ImageContext.Provider value={value}>
      {children}
    </ImageContext.Provider>
  );
};

export const useImageContext = (): ImageContextType => {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error('useImageContext must be used within an ImageProvider');
  }
  return context;
};