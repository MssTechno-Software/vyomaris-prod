import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FadeUp, Stagger, StaggerItem, EASE } from '../../motion/InView'

/** The distinction this audience most often gets wrong, shown plainly. */
export default function IncentiveVsGrant({ tone = 'paper' }) {
  const { t } = useTranslation('home')
  const rows = t('ivg.rows', { returnObjects: true })
  return (
    <section className={`${tone === 'paper' ? 'bg-paper' : 'bg-ivory'} section-y`} aria-labelledby="ivg-heading">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Stagger className="lg:col-span-4">
          <StaggerItem as="h2" id="ivg-heading" className="text-h2">{t('ivg.title')}</StaggerItem>
          <StaggerItem as="p" className="mt-6 text-slate">
            {t('ivg.lead')}
          </StaggerItem>
          <StaggerItem>
            <Link to="/insights/sred-is-not-a-grant" className="mt-8 inline-flex font-medium text-forest underline decoration-champagne decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-forest">
              {t('ivg.link')}
            </Link>
          </StaggerItem>
        </Stagger>
        <FadeUp y={32} className="overflow-x-auto lg:col-span-8">
          <table className="w-full min-w-[36rem] border-separate border-spacing-0 text-left">
            <caption className="sr-only">{t('ivg.caption')}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[24%]"><span className="sr-only">{t('ivg.aspect')}</span></th>
                <th scope="col" className="rounded-tl-2xl bg-forest px-5 py-4 font-[family-name:var(--font-display)] text-[1.45rem] font-[500] text-white">{t('ivg.colSred')}</th>
                <th scope="col" className="rounded-tr-2xl bg-champagne px-5 py-4 font-[family-name:var(--font-display)] text-[1.45rem] font-[500] text-ink">{t('ivg.colGrants')}</th>
              </tr>
            </thead>
              <motion.tbody initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } } }}>
              {rows.map(([k, a, b], i) => (
                <motion.tr key={i} className="group align-top" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                  <th scope="row" className="border-b border-line py-5 pr-4 text-[0.95rem] font-semibold">{k}</th>
                  <td className={`border-b border-line bg-sage/60 px-5 py-5 transition-colors duration-500 group-hover:bg-sage ${i === rows.length - 1 ? 'rounded-bl-2xl' : ''}`}>{a}</td>
                  <td className={`border-b border-line bg-champagne-soft/70 px-5 py-5 transition-colors duration-500 group-hover:bg-champagne-soft ${i === rows.length - 1 ? 'rounded-br-2xl' : ''}`}>{b}</td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </FadeUp>
      </div>
    </section>
  )
}
