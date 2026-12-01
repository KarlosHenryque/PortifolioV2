import { RevealText } from './RevealText'

export function SectionHeader({
  tag,
  title,
  className = '',
}: {
  tag: string
  title: string
  className?: string
}) {
  return (
    <div className={className}>
      <p className="tag">{tag}</p>
      <RevealText text={title} className="section-title" />
    </div>
  )
}
