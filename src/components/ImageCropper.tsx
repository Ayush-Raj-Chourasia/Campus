import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ZoomIn, ZoomOut, RotateCcw, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface ImageCropperProps {
  isOpen: boolean;
  imageSrc: string;
  onCrop: (croppedImage: string) => void;
  onClose: () => void;
}

export const ImageCropper = ({
  isOpen,
  imageSrc,
  onCrop,
  onClose,
}: ImageCropperProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(100);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const cropBoxSize = 280; // Fixed 280x280 crop box
  const containerSize = 350;

  // Draw the preview
  useEffect(() => {
    if (!canvasRef.current || !imageSrc) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw white background
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw image with zoom and offset
    const img = new Image();
    img.onload = () => {
      const scale = zoom / 100;
      const imgWidth = img.width * scale;
      const imgHeight = img.height * scale;

      ctx.drawImage(img, offsetX, offsetY, imgWidth, imgHeight);

      // Draw crop box outline
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 3;
      const x = (containerSize - cropBoxSize) / 2;
      const y = (containerSize - cropBoxSize) / 2;
      ctx.strokeRect(x, y, cropBoxSize, cropBoxSize);
    };
    img.src = imageSrc;
  }, [zoom, offsetX, offsetY, imageSrc]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    setOffsetX((prev) => prev + deltaX);
    setOffsetY((prev) => prev + deltaY);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleCrop = () => {
    if (!canvasRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = cropBoxSize;
    canvas.height = cropBoxSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Calculate crop position
    const containerSize = 350;
    const cropX = (containerSize - cropBoxSize) / 2;
    const cropY = (containerSize - cropBoxSize) / 2;

    // Create image and draw cropped section
    const img = new Image();
    img.onload = () => {
      const scale = zoom / 100;
      const imgWidth = img.width * scale;
      const imgHeight = img.height * scale;

      ctx.drawImage(
        img,
        -cropX + offsetX,
        -cropY + offsetY,
        imgWidth,
        imgHeight
      );

      const croppedDataUrl = canvas.toDataURL("image/jpeg", 0.9);
      onCrop(croppedDataUrl);
      onClose();
    };
    img.src = imageSrc;
  };

  const handleReset = () => {
    setZoom(100);
    setOffsetX(0);
    setOffsetY(0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Crop Image</DialogTitle>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {/* Crop Preview */}
          <div className="flex justify-center">
            <div
              className="relative bg-muted rounded-lg overflow-hidden cursor-move border-2 border-border"
              style={{
                width: containerSize,
                height: containerSize,
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <canvas
                ref={canvasRef}
                width={containerSize}
                height={containerSize}
                className="w-full h-full"
              />
              {/* Crop Box Overlay */}
              <div
                className="absolute border-2 border-green-500 pointer-events-none"
                style={{
                  width: cropBoxSize,
                  height: cropBoxSize,
                  left: (containerSize - cropBoxSize) / 2,
                  top: (containerSize - cropBoxSize) / 2,
                  boxShadow: "0 0 0 4000px rgba(0, 0, 0, 0.4)",
                }}
              />
            </div>
          </div>

          {/* Zoom Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ZoomOut className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{zoom}%</span>
                <ZoomIn className="w-4 h-4 text-muted-foreground" />
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleReset}
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
            <Slider
              value={[zoom]}
              onValueChange={(value) => setZoom(value[0])}
              min={50}
              max={200}
              step={10}
              className="w-full"
            />
          </div>

          {/* Instructions */}
          <p className="text-xs text-muted-foreground text-center">
            Drag to move • Use slider to zoom
          </p>
        </motion.div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleCrop}>
            <Check className="w-4 h-4 mr-2" />
            Crop Image
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
