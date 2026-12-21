import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, ArrowRight } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import LanguageSwitcher from './LanguageSwitcher'
import { mainNav } from '../../data/navigation'
import { useServices } from '../../i18n/content'
import { useTranslation } from 'react-i18next'
import useScrolled from '../../hooks/useScrolled'

const linkCls = ({ isActive }) =>
  `group relative flex items-center whitespace-nowrap px-2.5 py-2 text-[0.9rem] xl:px-3 xl:text-[0.94rem] tracking-[-0.005em] transition-colors duration-300 ${isActive ? 'text-ink' : 'text-slate hover:text-ink'}`

/** Underline that sweeps in from the left on hover and stays (in forest) for the active page. */
function Underline({ active }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-x-2.5 -bottom-0.5 h-[1.5px] xl:inset-x-3.5 origin-left rounded-full transition-transform duration-500 ease-out-expo ${
        active ? 'scale-x-100 bg-forest' : 'scale-x-0 bg-champagne group-hover:scale-x-100 group-focus-visible:scale-x-100'
      }`}
    />
  )
}

/**
 * A compact dropdown for nav items with `children` (Insights → Articles, Knowledge Lab). Same trigger
 * styling, hover timing and keyboard behaviour as the Services menu, in a small Liquid Glass panel.
 */
function NavDropdown({ item }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const closeTimer = useRef()
  const openedAt = useRef(0)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const id = `nav-${item.key}`
  const active = pathname === item.to || pathname.startsWith(`${item.to}/`)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus() } }
    const onClick = (e) => { if (!panelRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [open])
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const show = () => { clearTimeout(closeTimer.current); if (!open) openedAt.current = Date.now(); setOpen(true) }
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 180) }
  // A click right after hover-open should not immediately close the menu.
  const toggle = () => setOpen((v) => (v && Date.now() - openedAt.current < 600 ? true : !v))
  const links = () => [...(panelRef.current?.querySelectorAll('a[href]') ?? [])]
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); show(); requestAnimationFrame(() => links()[0]?.focus()) }
  }
  const onPanelKeyDown = (e) => {
    const els = links(), i = els.indexOf(document.activeElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); els[(i + 1) % els.length]?.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? triggerRef.current?.focus() : els[i - 1]?.focus() }
  }
  const onBlur = (e) => {
    const to = e.relatedTarget
    if (to && !panelRef.current?.contains(to) && !triggerRef.current?.contains(to)) setOpen(false)
  }

  return (
    <li className="relative" onMouseEnter={show} onMouseLeave={hide} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`group relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.9rem] xl:px-3 xl:text-[0.94rem] tracking-[-0.005em] transition-colors duration-300 ${active || open ? 'text-ink' : 'text-slate hover:text-ink'}`}
      >
        {t(`nav.${item.key}`)}
        <ChevronDown aria-hidden strokeWidth={2.2} className={`size-3.5 opacity-60 transition-[transform,opacity] duration-500 ease-out-expo group-hover:opacity-100 ${open ? 'rotate-180 opacity-100' : ''}`} />
        <span aria-hidden className={`pointer-events-none absolute left-2.5 right-6.5 -bottom-0.5 xl:left-3.5 xl:right-7.5 h-[1.5px] origin-left rounded-full transition-transform duration-500 ease-out-expo ${active ? 'scale-x-100 bg-forest' : `bg-champagne ${open ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            ref={panelRef}
            onKeyDown={onPanelKeyDown}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
          >
            <ul className="rounded-[1.5rem] border border-white/80 bg-ivory/[0.97] p-2 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_0_0_1px_rgb(32_44_48/0.05),0_30px_70px_-30px_rgb(16_55_47/0.45)] backdrop-blur-2xl backdrop-saturate-150">
              {item.children.map((c) => (
                <li key={c.key}>
                  <NavLink
                    to={c.to}
                    end={c.end}
                    className={({ isActive }) => `group/link block rounded-[1.1rem] px-4 py-3.5 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_10px_30px_-18px_rgb(32_44_48/0.35)] focus-visible:bg-white ${isActive ? 'bg-white/70' : ''}`}
                  >
                    <span className="flex items-center justify-between gap-3 text-[0.98rem] font-semibold tracking-[-0.01em] text-ink">
                      {t(`nav.${c.key}`)}
                      <ArrowRight aria-hidden className="size-3.5 text-forest opacity-0 transition-[opacity,transform] duration-300 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-[0.85rem] leading-snug text-slate">{t(`nav.${c.descKey}`)}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const services = useServices()
  const scrolled = useScrolled(12)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const closeTimer = useRef()
  const triggerRef = useRef(null)
  const panelRef = useRef(null)

  // Close menus on navigation
  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Escape closes mega menu and returns focus; outside click closes it
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!panelRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen])

  const hoverOpenedAt = useRef(0)
  const open = () => {
    clearTimeout(closeTimer.current)
    if (!megaOpen) hoverOpenedAt.current = Date.now()
    setMegaOpen(true)
  }
  // A click right after hover-open should not immediately close the menu.
  const toggle = () => setMegaOpen((v) => (v && Date.now() - hoverOpenedAt.current < 600 ? true : !v))
  const scheduleClose = () => { closeTimer.current = setTimeout(() => setMegaOpen(false), 180) }

  // Keyboard: the panel lives outside the nav in the DOM, so route Tab focus through it explicitly.
  const panelLinks = () => [...(panelRef.current?.querySelectorAll('a[href]') ?? [])]
  const onTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && megaOpen)) {
      e.preventDefault()
      clearTimeout(closeTimer.current)
      setMegaOpen(true)
      requestAnimationFrame(() => panelLinks()[0]?.focus())
    }
  }
  const onPanelKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const links = panelLinks()
    if (e.shiftKey && document.activeElement === links[0]) {
      e.preventDefault()
      triggerRef.current?.focus()
    } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
      // Continue to the nav item after Services, and close.
      e.preventDefault()
      const navLinks = [...document.querySelectorAll('#primary-nav a, #primary-nav button')]
      const next = navLinks[navLinks.indexOf(triggerRef.current) + 1]
      setMegaOpen(false)
      next?.focus()
    }
  }
  const onPanelBlur = (e) => {
    const to = e.relatedTarget
    if (to && !panelRef.current?.contains(to) && !triggerRef.current?.contains(to)) setMegaOpen(false)
  }
  const servicesActive = pathname.startsWith('/services')
  const solid = scrolled || megaOpen
  // The logo is the way home; the desktop bar lists the sections only (the mobile menu keeps Home).
  const navItems = mainNav.filter((n) => n.to !== '/')

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-white">
        {t('header.skip')}
      </a>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-500 ease-out-expo ${
          megaOpen
            ? 'border-white/60 bg-ivory/[0.97] shadow-[0_1px_0_var(--color-line)] backdrop-blur-2xl'
            : solid
            ? 'border-white/60 bg-ivory/80 shadow-[0_1px_0_rgb(32_44_48/0.07),0_12px_32px_-20px_rgb(32_44_48/0.3)] backdrop-blur-2xl backdrop-saturate-[1.8]'
            : 'border-white/30 bg-ivory/40 backdrop-blur-md'
        }`}
      >
        <div className="container-x flex h-18 items-center justify-between gap-4 md:h-20 xl:gap-5">
          <Logo />

          <nav id="primary-nav" aria-label={t('header.primary')} className="hidden min-w-0 nav:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) =>
                item.children ? (
                  <NavDropdown key={item.key} item={item} />
                ) : item.mega ? (
                  <li key={item.key} onMouseEnter={open} onMouseLeave={scheduleClose}>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-services"
                      onClick={toggle}
                      onKeyDown={onTriggerKeyDown}
                      className={`group relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.9rem] xl:px-3 xl:text-[0.94rem] tracking-[-0.005em] transition-colors duration-300 ${servicesActive || megaOpen ? 'text-ink' : 'text-slate hover:text-ink'}`}
                    >
                      {t('nav.services')}
                      <ChevronDown aria-hidden strokeWidth={2.2} className={`size-3.5 opacity-60 transition-[transform,opacity] duration-500 ease-out-expo group-hover:opacity-100 ${megaOpen ? 'rotate-180 opacity-100' : ''}`} />
                      <span aria-hidden className={`pointer-events-none absolute left-2.5 right-6.5 -bottom-0.5 xl:left-3.5 xl:right-7.5 h-[1.5px] origin-left rounded-full transition-transform duration-500 ease-out-expo ${servicesActive ? 'scale-x-100 bg-forest' : `bg-champagne ${megaOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}`} />
                    </button>
                  </li>
                ) : (
                  <li key={item.key}>
                    <NavLink to={item.to} end={item.to === '/'} className={linkCls}>
                      {({ isActive }) => (<>{t(`nav.${item.key}`)}<Underline active={isActive} /></>)}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher />
            <span className="hidden sm:block"><Button to="/contact?intent=consultation" className="shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_20px_-10px_rgb(23_75_67/0.6)]">{t('header.cta')}</Button></span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t('header.openMenu')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full bg-white/50 ring-1 ring-line backdrop-blur transition-colors hover:bg-white nav:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>

      </motion.header>

      {/* Services mega menu: a sibling of the header (not a child) so its backdrop blur samples the page,
          and a near-opaque surface so nothing behind it competes with the text. */}
      <AnimatePresence>
        {megaOpen && (
          <div className="pointer-events-none fixed inset-x-0 top-18 z-[49] hidden justify-center px-6 pt-2 md:top-20 nav:flex">
            <motion.div
              id="mega-services"
              ref={panelRef}
              role="region"
              aria-label={t('nav.services')}
              onMouseEnter={open}
              onMouseLeave={scheduleClose}
              onBlur={onPanelBlur}
              onKeyDown={onPanelKeyDown}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full max-w-[1160px] rounded-[1.75rem] border border-white/80 bg-ivory/[0.97] p-2.5 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_0_0_1px_rgb(32_44_48/0.05),0_30px_70px_-30px_rgb(16_55_47/0.45)] backdrop-blur-2xl backdrop-saturate-150"
            >
              <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_17rem] gap-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_19rem]">
                <ul className="col-span-3 grid grid-cols-3">
                  {services.map((s, i) => (
                    <motion.li
                      key={s.id}
                      className="relative"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.04 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {i > 0 && <span aria-hidden className="absolute inset-y-6 left-0 w-px bg-line/70" />}
                      <Link
                        to={s.to}
                        className="group flex h-full flex-col rounded-[1.25rem] p-5 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_10px_30px_-18px_rgb(32_44_48/0.35)] focus-visible:bg-white"
                      >
                        <span className="grid size-11 place-items-center rounded-xl bg-sage text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-champagne">
                          <s.icon aria-hidden strokeWidth={1.7} className="size-5" />
                        </span>
                        <span className="mt-4 text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">{s.name}</span>
                        <span className="mt-0.5 text-[0.82rem] font-medium text-gold-ink">{s.kind}</span>
                        <span className="mt-2.5 text-[0.88rem] leading-relaxed text-slate">{s.short}</span>
                        <span className="mt-auto flex items-center gap-1 pt-4 text-[0.85rem] font-medium text-forest">
                          {t('header.learnMore')}
                          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.12 }}
                  className="flex flex-col justify-center rounded-[1.25rem] bg-[linear-gradient(160deg,var(--color-forest),var(--color-forest-deep))] px-6 py-5 text-white"
                >
                  <p className="text-[0.82rem] font-medium text-champagne">{t('header.megaTitle')}</p>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-white/90">{t('header.megaBody')}</p>
                  <div className="mt-4 grid gap-0.5 border-t border-white/15 pt-3 text-[0.9rem]">
                    <Link to="/services" className="group flex items-center justify-between rounded-lg py-1.5 font-medium text-white transition-colors hover:text-champagne">
                      {t('header.exploreAll')} <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link to="/contact?intent=consultation" className="group flex items-center justify-between rounded-lg py-1.5 font-medium text-white transition-colors hover:text-champagne">
                      {t('actions.bookConsultation')} <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
