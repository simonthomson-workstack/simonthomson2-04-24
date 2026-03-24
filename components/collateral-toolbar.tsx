"use client";

import { Button } from "@/components/ui/button";
import { Download, ExternalLink, FileText, Play } from "lucide-react";
import Link from "next/link";

interface CollateralToolbarProps {
  title: string;
  onPresent?: () => void;
}

export function CollateralToolbar({ title, onPresent }: CollateralToolbarProps) {
  const handleDownloadPDF = () => {
    window.print();
  };

  const handleOpenInCanva = () => {
    window.open("https://www.canva.com/design/create", "_blank");
  };

  return (
    <div className="no-print sticky top-16 z-40 bg-background/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-border">
      <div className="max-w-[900px] mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/collateral">
            <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors" data-testid="link-back-collateral">
              Collateral
            </span>
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">{title}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onPresent && (
            <Button
              size="sm"
              onClick={onPresent}
              className="gap-1.5 text-xs"
              data-testid="button-present"
            >
              <Play className="h-3.5 w-3.5" />
              Present
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadPDF}
            className="gap-1.5 text-xs"
            data-testid="button-download-pdf"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenInCanva}
            className="gap-1.5 text-xs"
            data-testid="button-open-canva"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in Canva
          </Button>
        </div>
      </div>
    </div>
  );
}
