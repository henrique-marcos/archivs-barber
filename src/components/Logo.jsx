import { useId } from 'react'
export function Marca({ size = 28 }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="8 8 48 48" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#7d8590" /><stop offset="1" stopColor="#eef1f6" />
      </linearGradient></defs>
      <path fill={`url(#${id})`} d="M28 9h10l17 46H44l-3.500-10H23.500L19 55H9zm-1 27h11l-5.500-17z" />
    </svg>
  )
}
