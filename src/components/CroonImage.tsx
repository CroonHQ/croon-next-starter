import type { Asset } from '@/lib/croon.types'

interface Props {
  asset: Asset
  /** How wide the image shows, for the browser to pick a size. */
  sizes: string
  className?: string
  priority?: boolean
}

/** An image of Croon's media library, in the sizes and formats Croon makes of it. */
export function CroonImage({ asset, sizes, className, priority = false }: Props) {
  const sources = Object.entries(asset.srcset ?? {})

  return (
    <picture>
      {sources.map(([type, srcSet]) => (
        <source key={type} type={type} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        className={className}
        src={asset.url}
        alt={asset.alt ?? ''}
        width={asset.width ?? undefined}
        height={asset.height ?? undefined}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}
