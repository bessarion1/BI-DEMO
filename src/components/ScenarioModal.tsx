import { Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface ScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function ScenarioModal({
  isOpen,
  onClose,
  title,
  description,
  children,
}: ScenarioModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md border-[#cca43b]/30">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-[#cca43b]/10 flex items-center justify-center">
              <Info className="h-4 w-4 text-[#cca43b]" />
            </div>
            <DialogTitle className="text-[#0f172a] text-lg">{title}</DialogTitle>
          </div>
          <DialogDescription className="text-slate-600 leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>
        {children && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            {children}
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button
            onClick={onClose}
            className="bg-[#0f172a] hover:bg-[#1e293b] text-white"
          >
            Got it
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
