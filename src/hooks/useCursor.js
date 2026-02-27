import { useEffect, useRef } from 'react'

export function useCursor() {
  const posRef = useRef({ x: 0, y: 0 })
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = document.getElementById('cursor')
    const dot    = document.getElementById('cursor-dot')
    if (!cursor || !dot) return

    let animX = 0, animY = 0
    let rafId

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }
    const onDown = () => cursor.classList.add('clicked')
    const onUp   = () => cursor.classList.remove('clicked')

    const loop = () => {
      animX += (posRef.current.x - animX) * 0.18
      animY += (posRef.current.y - animY) * 0.18
      cursor.style.left = animX + 'px'
      cursor.style.top  = animY + 'px'
      rafId = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup',   onUp)
    rafId = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup',   onUp)
      cancelAnimationFrame(rafId)
    }
  }, [])
}
