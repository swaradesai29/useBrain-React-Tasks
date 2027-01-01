
import { useEffect, useRef } from 'react'

export default function SearchBox() {
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div>
      <input
        ref={inputRef}
        placeholder="Search memes"
      />

      <button onClick={() => inputRef.current?.focus()}>
        Focus search
      </button>
    </div>
  )
}
