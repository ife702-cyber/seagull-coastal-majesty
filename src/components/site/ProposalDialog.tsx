import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { FileText, ExternalLink, Download } from "lucide-react";
import proposalOne from "@/assets/sponsorship-proposal.pdf.asset.json";
import proposalTwo from "@/assets/sponsorship-proposal-2.pdf.asset.json";

const proposals = [
  {
    asset: proposalOne,
    eyebrow: "2026/2027 Cycle",
    title: "Partnership & Financial Sponsorship Proposal",
    summary: "Audience data, partnership tiers, activations and next steps.",
  },
  {
    asset: proposalTwo,
    eyebrow: "2026 – 2028 Cycle",
    title: "Proposal for International Partnership",
    summary: "From December spectacle to year-round cultural enterprise.",
  },
];

export function ProposalDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto max-w-[calc(100vw-2rem)] sm:max-w-2xl rounded-sm border-border/70 bg-background p-6 sm:p-10">
        <DialogHeader className="text-left">
          <div className="eyebrow">Sea Gull Band</div>
          <DialogTitle className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-foreground">
            Sponsorship Proposals
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm sm:text-base text-muted-foreground">
            Partnership and sponsorship overviews for the upcoming carnival cycles.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex flex-col gap-5">
          {proposals.map((p) => (
            <article
              key={p.asset.asset_id}
              className="rounded-sm border border-border/70 bg-card p-5 sm:p-6 transition hover:border-crimson/50"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-crimson/5 text-crimson">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="eyebrow">{p.eyebrow}</div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl leading-snug text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={p.asset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-crimson px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium text-ivory transition hover:bg-gold hover:text-crimson"
                >
                  View Proposal <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={p.asset.url}
                  download={p.asset.original_filename}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-crimson px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium text-crimson transition hover:bg-crimson hover:text-ivory"
                >
                  Download <Download className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
