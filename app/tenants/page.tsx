import type { Metadata } from 'next';
import { AlderLeafMotif, DoorHangerCard } from '../../components/art';
import { Icon } from '../../components/icons';
import { OfficeHours } from '../../components/office-hours';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { SectionHeader } from '../../components/sections';
import { CropMarks, RailEdge, SlabEdge } from '../../components/decor';
import { business, telHref, tenantContactFallback } from '../../content/business';
import { maintenanceEmailChecklist, maintenanceTiers } from '../../content/maintenance';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Tenants & repairs',
  description:
    'Repair reporting, rent and lease questions, and a moving-out checklist for residents of managed homes.',
  alternates: { canonical: absoluteUrl('/tenants/') },
};

const RENT_FAQ = [
  {
    q: 'When is rent due and how do I pay?',
    a: 'Your lease packet lists your rent due date and payment instructions.',
  },
  {
    q: 'Can I add a roommate or a pet to my lease?',
    a: `Check the occupancy and pet terms in your lease. Contact ${business.email} before adding a roommate or pet to ask about the application process.`,
  },
  {
    q: 'How do lease renewals work?',
    a: 'Contact your property manager to ask about renewal options and check your lease for notice dates.',
  },
  {
    q: 'Should I use the website Contact form for a repair?',
    a: 'Use the repair contacts on this page or in your lease packet. The website enquiry form is for general questions and landlord appraisals.',
  },
] as const;

const MOVING_OUT_STEPS = [
  'Check your lease for the written notice requirements.',
  'Leave the home broom-clean, empty of personal belongings and with appliances wiped out.',
  'Replace burnt-out standard light bulbs and return all keys and fobs using your move-out instructions.',
  'Share your forwarding address so we can send your deposit statement and any refund.',
] as const;

export default function TenantsPage() {
  const { address, hours, phone, emergencyPhone, maintenanceEmail } = business;
  const emergencyTier = maintenanceTiers.find(t => t.id === 'emergency');
  const sortedTiers = [...maintenanceTiers].sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHead
        kicker="L1 · Tenants"
        title="Something broken? Start here."
        planCode="REPAIR · TRIAGE"
      >
        <p>
          For residents of homes managed by {site.name}. Use the repair contacts below or the ones
          listed in your lease packet.
        </p>
      </PageHead>

      {/* Gas / fire safety warning + Three door hangers on a rail */}
      <section aria-labelledby="triage-heading" className="bg-concrete pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="wrap">
          {emergencyTier?.firstStep ? (
            <div
              role="note"
              className="mb-8 border-2 border-primary bg-surface p-5 text-ink"
            >
              <p className="font-mono text-xs font-bold tracking-widest text-primary-ink uppercase">
                Safety first · Gas smell or fire
              </p>
              <p className="mt-1.5 text-base font-medium text-ink">
                {emergencyTier.firstStep}
              </p>
            </div>
          ) : null}

          <SectionHeader
            id="triage-heading"
            kicker="Maintenance triage"
            title="Pick the hanger that matches the problem"
          />

          {/* Aluminium hanger rail */}
          <div className="mt-7 border-t-4 border-ink pt-6">
            <div className="grid items-start gap-6 lg:grid-cols-12">
              {sortedTiers.map(tier => {
                const isEmergency = tier.id === 'emergency';
                const usePhone = tier.howToReport === 'call-emergency-line';
                return (
                  <div
                    key={tier.id}
                    className={isEmergency ? 'lg:col-span-5' : 'lg:col-span-3 lg:last:col-span-4'}
                  >
                    <DoorHangerCard accent={tier.id} size={isEmergency ? 'large' : 'normal'}>
                      <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                        <span className="font-mono text-xs font-bold tracking-widest text-muted uppercase">
                          TIER 0{tier.order}
                        </span>
                        <Icon name={tier.icon} className="h-6 w-6 text-ink" />
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {tier.label}
                      </h3>

                      <ul className="mt-3 space-y-2 text-sm text-ink">
                        {tier.examples.map(ex => (
                          <li key={ex} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 border-t border-line pt-4">
                        {(usePhone ? emergencyPhone : maintenanceEmail) ? (
                          <>
                            <p className="mb-4 font-mono text-xs text-muted">{tier.responseAim}</p>
                            {usePhone ? (
                              <a href={telHref(emergencyPhone)} className="button w-full font-mono text-sm">
                                Call 24/7: {emergencyPhone}
                              </a>
                            ) : (
                              <a
                                href={`mailto:${maintenanceEmail}?subject=${encodeURIComponent(`${tier.label} repair request`)}`}
                                className="button button-leaf w-full font-mono text-xs wrap-anywhere sm:text-sm"
                              >
                                Email {maintenanceEmail}
                              </a>
                            )}
                          </>
                        ) : <p className="text-sm text-muted">{tenantContactFallback}</p>}
                      </div>
                    </DoorHangerCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SlabEdge label={`L1 · Maintenance desk`} />

      {/* What to put in a maintenance email — envelope + checklist */}
      {maintenanceEmail && (
        <section aria-labelledby="email-checklist-heading" className="bg-aluminium py-12 md:py-16">
          <div className="wrap grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="kicker">Faster dispatch</p>
              <h2 id="email-checklist-heading" className="mt-2 text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold text-ink">
                What to put in a maintenance email
              </h2>
              <p className="mt-3 text-base text-muted">
                Sending photos and entry details in your first message lets us book the right trade
                without back-and-forth emails.
              </p>
              <p className="mt-4 font-mono text-sm">
                Send to:{' '}
                <a className="text-link font-bold" href={`mailto:${business.maintenanceEmail}`}>
                  {business.maintenanceEmail}
                </a>
              </p>
            </div>

            <div className="border-[1.5px] border-ink bg-surface p-6 sm:p-8 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                <span className="font-mono text-xs font-bold tracking-widest text-muted uppercase">
                  TO: {business.maintenanceEmail}
                </span>
                <Icon name="envelope" className="h-5 w-5 text-ink" />
              </div>
              <ul className="space-y-3">
                {maintenanceEmailChecklist.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                    <span className="font-mono text-xs font-bold text-primary-ink">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <RailEdge />

      {/* Rent & lease FAQ as filing tabs */}
      <section aria-labelledby="faq-heading" className="relative bg-surface pt-12 pb-16 md:pt-16 md:pb-20">
        <CropMarks />
        <div className="wrap max-w-4xl">
          <SectionHeader
            id="faq-heading"
            kicker="Filing cabinet"
            title="Rent and lease questions"
          />

          <div className="mt-7 divide-y divide-line border-[1.5px] border-ink bg-bg">
            {RENT_FAQ.map(item => (
              <details key={item.q} className="faq-tab p-5">
                <summary className="font-display text-lg font-bold text-ink">
                  {item.q}
                </summary>
                <p className="mt-3 pl-9 text-sm leading-relaxed text-muted sm:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Moving-out checklist + Office hours with OpenBadge */}
      <SlabEdge />

      <section id="moving-out" aria-labelledby="moveout-heading" className="bg-concrete py-12 md:py-16">
        <div className="wrap grid items-start gap-8 lg:grid-cols-12">
          {/* Moving-out clipboard */}
          <div className="border-[1.5px] border-ink bg-surface p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <p className="kicker">Move-out clipboard</p>
              <Icon name="clipboard" className="h-5 w-5 text-ink" />
            </div>
            <h2 id="moveout-heading" className="font-display text-2xl font-bold text-ink">
              Moving-out checklist
            </h2>
            <ul className="mt-5 space-y-3.5">
              {MOVING_OUT_STEPS.map(step => (
                <li key={step} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                  <AlderLeafMotif className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {(address || hours.length > 0 || phone) && (
            <div className="border-[1.5px] border-ink bg-surface p-6 sm:p-8 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-ink">{hours.length ? 'Office hours' : 'Office details'}</h2>
                <OpenBadge hours={hours} />
              </div>
              {address && <p className="mt-2 text-sm text-muted wrap-anywhere">{address.street}, {address.locality}</p>}
              <OfficeHours className="mt-5 text-sm" />
              {phone && (
                <p className="mt-4 font-mono text-xs text-muted">
                  Office phone:{' '}<a className="text-link" href={telHref(phone)}>{phone}</a>
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
