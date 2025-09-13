'use client'
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useImageContext } from '@/contexts/ImageContext';
import { toast } from 'sonner';
import { useRef } from 'react';

interface ReplaceImageProps {
  onImageReplace: () => void;
}

export const ReplaceImage = ({ onImageReplace }: ReplaceImageProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setOriginalImage } = useImageContext();

  const validateFile = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff'];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid image file (JPG, PNG, TIFF)');
      return false;
    }

    if (!file.size || file.size > maxSize) {
      toast.error('File size must be less than 50MB');
      return false;
    }

    return true;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const processImage = async (file: File) => {
    if (!validateFile(file)) return;

    try {
      toast('Processing new image...');
      const base64Image = await convertToBase64(file);
      setOriginalImage(base64Image);
      onImageReplace();
      toast.success('Image replaced successfully!');
    } catch (error) {
      toast.error('Failed to process image. Please try again.');
      console.error('Image processing error:', error);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImage(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Replace Image</h3>
      
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/tiff"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div 
        className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
        onClick={handleClick}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-sm text-muted-foreground mb-4">
          Click to upload a new image or drag and drop
        </p>
        
        <Button 
          className="upload-button"
        >
          <Upload className="w-4 h-4 mr-2" />
          Choose New Image
        </Button>
      </div>

      <div className="text-xs text-muted-foreground">
        <p>• Supported formats: JPG, PNG, TIFF</p>
        <p>• Max file size: 50MB</p>
        <p>• Minimum resolution: 300 DPI recommended</p>
      </div>
    </div>
  );
};