
import { useState, useEffect } from 'react'

type Joke = { setup: string; punchline: string }

export default function JokeCard() {
  const [joke, setJoke] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/jokes.json', {
      signal: controller.signal
    })
      .then(res => res.json())
      .then((jokes: Joke[]) => {
        if (!controller.signal.aborted && jokes.length > 0) {
          const pick = jokes[Math.floor(Math.random() * jokes.length)]
          setJoke(`${pick.setup} ${pick.punchline}`)
        }
      })
      .catch(error => {
        if (error.name !== 'AbortError') {
          setJoke('Failed to load joke.')
        }
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <div>
      <h2>Joke of the mount</h2>
      <p data-testid="joke">{joke ?? 'Loading...'}</p>
    </div>
  )
}
