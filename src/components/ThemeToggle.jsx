import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
    try {
      localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro')
    } catch {}
  }, [oscuro])

  return (
    <button
      type="button"
      onClick={() => setOscuro((o) => !o)}
      aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black text-[#0A0A0A] transition-colors hover:bg-black hover:text-white dark:border-[#27272A] dark:text-zinc-100 dark:hover:bg-white dark:hover:text-[#0A0A0A]"
    >
      {oscuro ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}