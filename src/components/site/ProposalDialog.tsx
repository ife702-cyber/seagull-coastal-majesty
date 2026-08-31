import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { FileText, ExternalLink, Download } from "lucide-react";
import proposal from "@/assets/sponsorship-proposal.pdf.asset.json";

function absolute(url: string) {
  if (typeof window === "undefined") return url;
  return window.location.origin + url;
}

function viewerUrl(url: string) {
  return `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(absolute(url))}`;
}

export function ProposalDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-2xl rounded-sm border-border/70 bg-background p-6 sm:p-10">
        <DialogHeader className="text-left">
          <div className="eyebrow">Sea Gull Band</div>
          <DialogTitle className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-foreground">
            Sponsorship Proposal
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm sm:text-base text-muted-foreground">
            International Partnership & Financial Sponsorship Proposal for the 2026/2027 carnival cycle.
          </DialogDescription>
        </DialogHeader>

        <article className="mt-4 rounded-sm border border-border/70 bg-card p-5 sm:p-6 transition hover:border-crimson/50">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-crimson/5 text-crimson">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="eyebrow">2026/2027 Cycle</div>
              <h3 className="mt-2 font-display text-xl sm:text-2xl leading-snug text-foreground">
                International Partnership & Financial Sponsorship Proposal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Executive summary, audience data, partnership tiers, activation opportunities and next steps for international sponsors.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <a
              href={viewerUrl(proposal.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-crimson px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium text-ivory transition hover:bg-gold hover:text-crimson"
            >
              View Proposal <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={proposal.url}
              download={proposal.original_filename}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-crimson px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium text-crimson transition hover:bg-crimson hover:text-ivory"
            >
              Download <Download className="h-4 w-4" />
            </a>
          </div>
        </article>
      </DialogContent>
    </Dialog>
  );
}
