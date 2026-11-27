import { Calendar, Share2, Download, MessageCircle } from 'lucide-react'
import type { MouseEvent } from 'react'
import type { Offer } from '@/demos/classic/data/offers'
import { loadCanvasFonts } from '@/demos/classic/components/canvasFonts'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function isExpired(expiryDate: string) {
  return new Date(expiryDate) < new Date()
}

function isUpcoming(startDate: string) {
  return new Date(startDate) > new Date()
}

export function OfferCard({ offer }: { offer: Offer }) {
  const expired = isExpired(offer.expiryDate)
  const upcoming = isUpcoming(offer.startDate)

  const shareText = `${offer.title} - ${offer.description}`
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  function handleShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: offer.title, text: shareText, url: shareUrl })
    } else {
      handleShareFacebook()
    }
  }

  function handleShareWhatsApp() {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handleShareFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  async function handleDownloadVoucher(event: MouseEvent<HTMLButtonElement>) {
    const canvas = document.createElement('canvas')
    canvas.width = 800
    canvas.height = 400
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const themeRoot = event.currentTarget.closest('[data-demo="classic"]') ?? document.documentElement
    const themeStyles = getComputedStyle(themeRoot)
    const token = (name: string) => themeStyles.getPropertyValue(name).trim()
    const inkColor = token('--ink')
    const brassColor = token('--brass')
    const paperColor = token('--paper')
    const bodyColor = token('--ink-text')
    const mutedColor = token('--ink-text-soft')
    const scriptFont = token('--script')
    const bodyFont = token('--font-body')

    await loadCanvasFonts([`italic 600 48px ${scriptFont}`, `16px ${bodyFont}`])

    ctx.fillStyle = inkColor
    ctx.fillRect(0, 0, 800, 400)

    ctx.fillStyle = brassColor
    ctx.fillRect(0, 0, 800, 6)

    if (offer.discountLabel) {
      ctx.fillStyle = brassColor
      ctx.font = `italic 600 48px ${scriptFont}`
      ctx.fillText(offer.discountLabel, 40, 70)
    }

    ctx.fillStyle = paperColor
    ctx.font = `italic 600 32px ${scriptFont}`
    ctx.fillText(offer.title, 40, 130)

    ctx.fillStyle = bodyColor
    ctx.font = `16px ${bodyFont}`
    const words = offer.description.split(' ')
    let line = ''
    let y = 170
    for (const word of words) {
      const test = line + word + ' '
      if (ctx.measureText(test).width > 720) {
        ctx.fillText(line, 40, y)
        line = word + ' '
        y += 24
      } else {
        line = test
      }
    }
    ctx.fillText(line, 40, y)

    if (offer.voucherCode) {
      ctx.strokeStyle = brassColor
      ctx.lineWidth = 2
      ctx.setLineDash([6, 4])
      ctx.strokeRect(40, 280, 300, 50)
      ctx.setLineDash([])
      ctx.fillStyle = paperColor
      ctx.font = 'bold 22px monospace'
      ctx.fillText(`CODICE: ${offer.voucherCode}`, 60, 313)
    }

    ctx.fillStyle = mutedColor
    ctx.font = `14px ${bodyFont}`
    ctx.fillText(
      `Valido: ${formatDate(offer.startDate)} – ${formatDate(offer.expiryDate)}`,
      40,
      370,
    )

    const link = document.createElement('a')
    link.download = `voucher-${offer.voucherCode || offer.id}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div
      className={`rounded-xl border overflow-hidden bg-[var(--paper)] transition-shadow hover:shadow-md ${
        expired ? 'opacity-60 border-[var(--line)]' : 'border-[var(--line)]'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[32/9] bg-[var(--line)] overflow-hidden">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        {offer.discountLabel && (
          <span className="absolute top-3 left-3 bg-[var(--brass)] text-[var(--ink)] text-xs font-bold px-3 py-1 rounded-full">
            {offer.discountLabel}
          </span>
        )}
        {expired && (
          <span className="absolute top-3 right-3 bg-[var(--sale)] text-white text-xs font-bold px-3 py-1 rounded-full">
            Scaduta
          </span>
        )}
        {upcoming && !expired && (
          <span className="absolute top-3 right-3 bg-[var(--marble)] text-white text-xs font-bold px-3 py-1 rounded-full">
            Prossimamente
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-[var(--ink)] mb-2">{offer.title}</h3>
        <p className="text-sm text-[var(--mute)] mb-4 leading-relaxed">{offer.description}</p>

        {/* Dates */}
        <div className="flex items-center gap-4 text-xs text-[var(--mute)] mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            Dal {formatDate(offer.startDate)}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            Al {formatDate(offer.expiryDate)}
          </span>
        </div>

        {/* Voucher code */}
        {offer.voucherCode && (
          <div className="bg-[var(--line)] border border-dashed border-[var(--oak)] rounded-lg px-4 py-2 mb-4 text-center">
            <span className="text-xs text-[var(--ink)] block">Codice Voucher</span>
            <span className="text-lg font-mono font-bold text-[var(--ink)] tracking-wider">
              {offer.voucherCode}
            </span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--ink)] bg-[var(--line)] rounded-lg hover:bg-[var(--oak)] transition-colors"
          >
            <Share2 size={15} />
            Condividi
          </button>
          <button
            onClick={handleShareWhatsApp}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <MessageCircle size={15} />
            WhatsApp
          </button>
          <button
            onClick={handleDownloadVoucher}
            disabled={expired}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--ink)] bg-[var(--brass-soft)] rounded-lg hover:bg-[var(--brass)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={15} />
            Scarica Voucher
          </button>
        </div>
      </div>
    </div>
  )
}
