import { useMemo } from 'react'
import QRCode from 'qrcode'

interface Props {
  /** Что зашито в код — ссылка wa.me с готовым сообщением. */
  value: string
  size?: number
  className?: string
}

/**
 * QR-код ссылки WhatsApp — для компьютера: наводят камеру телефона, и WhatsApp открывается с готовым сообщением.
 * Рисуется SVG-квадратиками, без картинок и запросов в сеть. Подгружается отдельно, только на компьютере.
 */
export default function WaQr({ value, size = 136, className }: Props) {
  const { n, d } = useMemo(() => {
    const { modules } = QRCode.create(value, { errorCorrectionLevel: 'M' })
    let path = ''
    for (let y = 0; y < modules.size; y++) {
      for (let x = 0; x < modules.size; x++) {
        if (modules.get(y, x)) path += `M${x} ${y}h1v1h-1z`
      }
    }
    return { n: modules.size, d: path }
  }, [value])

  const pad = 2 // белая рамка вокруг кода — без неё камера читает хуже
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`${-pad} ${-pad} ${n + pad * 2} ${n + pad * 2}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="WhatsApp sifarişi üçün QR kod"
    >
      <rect x={-pad} y={-pad} width={n + pad * 2} height={n + pad * 2} fill="#fff" />
      <path d={d} fill="#141414" />
    </svg>
  )
}
