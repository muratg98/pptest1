"use client";

import { useState, useRef } from "react";
import { Upload as UploadIcon, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useRouter } from "next/navigation";
import { useImageContext } from "@/contexts/ImageContext";
import { toast } from "sonner";

const Home = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { setOriginalImage } = useImageContext();

  const validateFile = (file: File): boolean => {
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/tiff"];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a valid image file (JPG, PNG, TIFF)");
      return false;
    }

    if (file.size > maxSize) {
      toast.error("File size must be less than 50MB");
      return false;
    }

    return true;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const processImage = async (file: File) => {
    if (!validateFile(file)) return;

    setIsLoading(true);
    toast("Processing your image...");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const base64Image = await convertToBase64(file);
      setOriginalImage(base64Image);

      toast.success("Image uploaded successfully!");
      router.push("/design"); // ✅ Next.js navigation
    } catch (error) {
      toast.error("Failed to process image. Please try again.");
      console.error("Image processing error:", error);
    } finally {
      setIsLoading(false);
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

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImage(file);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <LoadingSpinner size="large" />
          <h2 className="text-2xl font-semibold mt-6 mb-2 text-foreground">
            Processing Your Image
          </h2>
          <p className="text-muted-foreground">
            Please wait while we prepare your photo for editing...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Create Your Perfect Print
          </h1>
          <p className="text-lg text-muted-foreground">
            Upload your photo and start designing with our professional tools
          </p>
        </div>

        <div className="space-y-6">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/tiff"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div
            className={`border-2 border-dashed rounded-lg p-12 cursor-pointer transition-colors ${
              dragOver
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary hover:bg-primary/5"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
          >
            <div className="text-center">
              <ImageIcon className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-xl font-semibold text-foreground mb-2">
                Drop your image here or click to upload
              </p>
              <p className="text-muted-foreground mb-4">
                Drag and drop your photo or click to browse files
              </p>

              <Button className="upload-button" size="lg">
                <UploadIcon className="mr-2 h-5 w-5" />
                Choose Image
              </Button>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            <p>• Supported formats: JPG, PNG, TIFF</p>
            <p>• Max file size: 50MB</p>
            <p>• Minimum resolution: 300 DPI recommended</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
