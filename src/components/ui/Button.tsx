import type { AnchorHTMLAttributes } from 'react'

const variants = {
  solid: 'bg-black text-white border-black hover:bg-white hover:text-black',
  outline: 'border-black text-black hover:bg-black hover:text-white',
  peach: 'bg-peach text-black border-peach hover:bg-white hover:border-white',
  line: 'border-white text-white hover:bg-white hover:text-black',
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof variants; small?: boolean }

export default function Button({ variant = 'solid', small, className = '', ...props }: Props) {
  const external = props.href?.startsWith('http')
  const size = small ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm'
  return (
    <a
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`inline-flex items-center gap-2 border font-semibold transition-colors ${size} ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
