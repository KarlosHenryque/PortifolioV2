type Props = {
  name: string
  alt: string
  width: number
  height: number
  sizes: string
  className?: string
  priority?: boolean
}

// Usa os arquivos gerados por `npm run images` em public/img
export function Picture({ name, alt, width, height, sizes, className, priority }: Props) {
  const set = (ext: string) => `/img/${name}-480.${ext} 480w, /img/${name}-960.${ext} 960w`
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/img/${name}-960.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
