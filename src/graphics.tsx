/// <reference types="vite/client" />
import type { CSSProperties } from 'react'

const files = import.meta.glob<string>('./assets/*.{svg,png}', {
  eager: true,
  import: 'default',
  query: '?url',
})

export function assetUrl(name: string) {
  return files[`./assets/${name}.svg`] ?? files[`./assets/${name}.png`]
}

type GraphicProps = {
  name: string
  width: number
  height: number
  className?: string
}

export function Graphic({ name, width, height, className }: GraphicProps) {
  const src = assetUrl(name)
  const style: CSSProperties = { width, aspectRatio: width / height }

  return src
    ? <img alt="" className={className} src={src} width={width} height={height} />
    : <span aria-hidden="true" className={className} style={style} />
}

export function Brand({ light = false }: { light?: boolean }) {
  const src = assetUrl(light ? 'brand-light' : 'brand-dark')

  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label="Positivus home">
      {src ? <img src={src} alt="Positivus" /> : <><span className="brand-mark" aria-hidden="true" />Positivus</>}
    </a>
  )
}
