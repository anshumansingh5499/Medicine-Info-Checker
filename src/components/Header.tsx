import ThemeToggle from './ThemeToggle'
import logo from '../assets/image.png'
interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-line dark:border-lineDark">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-5 sm:px-6">
        <div className="flex items-center gap-2.5">
         <img
  src={logo}
  alt="Dosage"
  className="h-22 w-20 rounded-lg object-cover"
/>
          <div>
            {/* <span className="font-display text-xl font-medium text-ink dark:text-white">Dosage</span> */}
            <p className="font-body text-[18px] text-ink/50 dark:text-white/40">
              FDA-sourced medicine intelligence
            </p>
          </div>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
