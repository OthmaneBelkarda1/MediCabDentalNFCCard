import business from '../config/business'
import { QrBlock, ShareButtons } from './ShareModal'
import Reveal from './ui/Reveal'

/** Inline sharing block: QR code + share, copy and vCard actions. */
export default function SharePanel() {
  return (
    <section id="partager" aria-labelledby="partager-title" className="bg-pearl pb-24 lg:pb-32">
      <div className="container-x">
        <Reveal className="grid items-center gap-10 rounded-[30px] border border-line bg-[linear-gradient(180deg,#ffffff,#f3f7fb)] p-5 sm:p-7 lg:grid-cols-[auto_1fr] lg:gap-16 lg:p-12">
          <QrBlock size="lg" />
          <div>
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span className="h-px w-8 bg-accent/50" />
              Partager
            </p>
            <h2 id="partager-title" className="mt-5 font-display text-[clamp(1.6rem,6.6vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-navy text-balance">
              Transmettez la carte de {business.company.name}.
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
              Faites scanner le QR code, partagez le lien ou enregistrez directement la fiche contact.
            </p>
            <div className="mt-7 max-w-md">
              <ShareButtons />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
