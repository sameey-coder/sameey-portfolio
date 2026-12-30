import { siCss, siGit, siGithub, siHtml5, siJavascript, siReact, siTailwindcss } from 'simple-icons'
import { MonitorSmartphone, Workflow } from 'lucide-react'

const BRAND_ICONS = {
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  react: siReact,
  tailwind: siTailwindcss,
  git: siGit,
  github: siGithub,
}

function BrandIcon({ icon, size = 28, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={icon.path} />
    </svg>
  )
}

export default function SkillIcon({ name, className = '', size = 28 }) {
  const brand = BRAND_ICONS[name]
  if (brand) {
    return <BrandIcon icon={brand} size={size} className={className} />
  }

  if (name === 'api') {
    return <Workflow size={size} strokeWidth={1.6} className={className} aria-hidden="true" />
  }

  if (name === 'responsive') {
    return <MonitorSmartphone size={size} strokeWidth={1.6} className={className} aria-hidden="true" />
  }

  return <Workflow size={size} strokeWidth={1.6} className={className} aria-hidden="true" />
}
