import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FadeUp, Stagger, StaggerItem, EASE } from '../../motion/InView'

/**
 * The distinction this audience most often gets wrong, shown plainly.
 * On phones each row becomes its label with the two answers side by side under it, so nothing is off screen;
 * the explicit roles keep it a table to screen readers when the rows are laid out as grids.
 */
export default function IncentiveVsGrant({ tone = 'paper' }) {
  const { t } = useTranslation('home')
  const rows = t('ivg.rows', { returnObjects: true })
  return (
    <section className={`${tone === 'paper' ? 'bg-paper' : 'ground-cloud'} section-y`} aria-labelledby="ivg-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Stagger className="lg:col-span-4">
          <StaggerItem as="h2" id="ivg-heading" className="text-h2">{t('ivg.title')}</StaggerItem>
          <StaggerItem as="p" className="mt-6 text-slate">
            {t('ivg.lead')}
          </StaggerItem>
          <StaggerItem>
            <Link to="/insights/sred-is-not-a-grant" className="mt-8 inline-flex font-medium text-blue-ink underline decoration-gold decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-blue-ink">
              {t('ivg.link')}
            </Link>
          </StaggerItem>
        </Stagger>
        <FadeUp y={32} className="lg:col-span-8">
          <table role="table" className="w-full border-separate border-spacing-0 text-left max-sm:block">
            <caption className="sr-only">{t('ivg.caption')}</caption>
            <thead role="rowgroup" className="max-sm:block">
              <tr role="row" className="max-sm:grid max-sm:grid-cols-2">
                <th scope="col" role="columnheader" className="w-[24%] max-sm:sr-only"><span className="sr-only">{t('ivg.aspect')}</span></th>
                <th scope="col" role="columnheader" className="rounded-tl-2xl max-sm:px-4 max-sm:text-[1.15rem] bg-[linear-gradient(180deg,#d9f0fc,#eaf5fc)] px-5 py-4 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">{t('ivg.colSred')}</th>
                <th scope="col" role="columnheader" className="rounded-tr-2xl max-sm:px-4 max-sm:text-[1.15rem] bg-[linear-gradient(180deg,#fbe5b4,#fcf1d8)] px-5 py-4 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">{t('ivg.colGrants')}</th>
              </tr>
            </thead>
            <motion.tbody role="rowgroup" className="max-sm:block" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } } }}>
              {rows.map(([k, a, b], i) => (
                <motion.tr key={i} role="row" className="group align-top max-sm:grid max-sm:grid-cols-2" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                  <th scope="row" role="rowheader" className="border-b border-line py-5 pr-4 text-[0.95rem] font-semibold max-sm:col-span-2 max-sm:border-b-0 max-sm:pb-2.5">{k}</th>
                  <td role="cell" className={`border-b border-line bg-sky/60 px-5 py-5 max-sm:px-4 max-sm:py-4 max-sm:text-[0.95rem] transition-colors duration-500 group-hover:bg-sky ${i === rows.length - 1 ? 'rounded-bl-2xl' : ''}`}>{a}</td>
                  <td role="cell" className={`border-b border-line bg-gold-soft/70 px-5 py-5 max-sm:px-4 max-sm:py-4 max-sm:text-[0.95rem] transition-colors duration-500 group-hover:bg-gold-soft ${i === rows.length - 1 ? 'rounded-br-2xl' : ''}`}>{b}</td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </FadeUp>
      </div>
    </section>
  )
}
