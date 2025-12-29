import { ContentEditable as LexicalContentEditable } from "@lexical/react/LexicalContentEditable"
import type { JSX } from "react"

type Props = {
  placeholder: string
  className?: string
  placeholderClassName?: string
}

export function ContentEditable({
  placeholder,
  className,
  placeholderClassName,
}: Props): JSX.Element {
  return (
    <LexicalContentEditable
      className={
        className ??
        `ContentEditable__root relative block overflow-auto px-4 py-4 text-sm min-h-40 focus:outline-none`
      }
      aria-placeholder={placeholder}
      placeholder={
        <div
          className={
            placeholderClassName ??
            `text-muted-foreground pointer-events-none absolute top-0 left-0 overflow-hidden px-4 py-4.5 text-sm text-ellipsis select-none`
          }
        >
          {placeholder}
        </div>
      }
    />
  )
}
