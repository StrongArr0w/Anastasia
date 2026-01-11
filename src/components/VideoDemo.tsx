import { useState } from "react";
import videoDemo from "@/assets/2026-01-06 18.46.02.mp4";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export const VideoDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Zobacz, jak to działa
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Obejrzyj krótki przykład użycia bota w praktyce
          </p>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                variant="hero"
                size="lg"
                className="text-lg inline-flex items-center gap-2"
              >
                <Play className="h-5 w-5" />
                Obejrzyj demo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg w-[70vw] max-h-[85vh] p-4 overflow-auto">
              <DialogHeader className="sr-only">
                <DialogTitle>Demo użycia bota</DialogTitle>
                <DialogDescription>
                  Przykład użycia bota do rezerwacji w Telegram
                </DialogDescription>
              </DialogHeader>
              <div className="relative w-full">
                <video
                  src={videoDemo}
                  controls
                  className="w-full h-auto max-h-[75vh] rounded-lg"
                  preload="metadata"
                >
                  Twoja przeglądarka nie obsługuje odtwarzania wideo.
                </video>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

