import './SubscriptionPaywall.css';
import { KIVO_PRICING } from '../subscriptions';

const copy = {
  pt: {
    back: 'Voltar', title: 'Prepare cada largada com o Kivo Pro',
    reasons: {
      secondRace: 'Sua pr\u00f3xima prova merece um lugar no calend\u00e1rio. No Free, voc\u00ea pode manter 1 prova ativa.',
      intervalTraining: 'Monte treinos intervalados e acompanhe cada tiro com metas em tempo real.',
      raceMap: 'Explore as provas no mapa e encontre a largada ideal para voc\u00ea.',
      shareTemplate: 'Deixe seus melhores treinos com a sua cara usando modelos Pro.',
    },
    annual: 'Anual', annualPrice: 'R$ 99,90 / ano', annualMonthly: 'Equivale a R$ 8,33 por m\u00eas \u00b7 economia aproximada de 44%', annualTrial: '7 dias gr\u00e1tis',
    monthly: 'Mensal', monthlyPrice: 'R$ 14,90 / m\u00eas', monthlyTrial: '3 dias gr\u00e1tis',
    featuresTitle: 'No Kivo Pro voc\u00ea tamb\u00e9m tem', features: ['Provas ilimitadas e alertas de novas corridas', 'Widget e lembretes estrat\u00e9gicos', 'Metas de pace e treinos intervalados', 'Hist\u00f3rico completo e integra\u00e7\u00f5es com rel\u00f3gios', 'Modelos exclusivos para compartilhar'],
    unavailable: 'Assinaturas ainda n\u00e3o est\u00e3o conectadas neste prot\u00f3tipo.', close: 'Continuar no Free',
  },
  en: {
    back: 'Back', title: 'Get ready for every race with Kivo Pro',
    reasons: {
      secondRace: 'Make room for your next race. Free includes 1 active race at a time.',
      intervalTraining: 'Build interval workouts and track every rep with live targets.',
      raceMap: 'Explore races on the map and find your next starting line.',
      shareTemplate: 'Make your best workouts yours with Pro templates.',
    },
    annual: 'Annual', annualPrice: 'R$ 99.90 / year', annualMonthly: 'Equivalent to R$ 8.33 per month \u00b7 about 44% savings', annualTrial: '7 days free',
    monthly: 'Monthly', monthlyPrice: 'R$ 14.90 / month', monthlyTrial: '3 days free',
    featuresTitle: 'Kivo Pro also includes', features: ['Unlimited races and new-race alerts', 'Widget and strategic reminders', 'Pace goals and interval workouts', 'Full history and watch integrations', 'Exclusive sharing templates'],
    unavailable: 'Subscriptions are not connected in this prototype yet.', close: 'Stay on Free',
  },
};

export default function SubscriptionPaywall({ language = 'pt', reason = 'secondRace', onBack }) {
  const text = copy[language] ?? copy.pt;
  const brl = (amount) => `R$ ${amount.toFixed(2).replace('.', language === 'en' ? '.' : ',')}`;
  const annualPrice = `${brl(KIVO_PRICING.annualBRL)} / ${language === 'en' ? 'year' : 'ano'}`;
  const monthlyPrice = `${brl(KIVO_PRICING.monthlyBRL)} / ${language === 'en' ? 'month' : 'm\u00eas'}`;
  const annualMonthly = language === 'en'
    ? `Equivalent to ${brl(KIVO_PRICING.annualMonthlyEquivalentBRL)} per month \u00b7 about 44% savings`
    : `Equivale a ${brl(KIVO_PRICING.annualMonthlyEquivalentBRL)} por m\u00eas \u00b7 economia aproximada de 44%`;
  const annualTrial = language === 'en' ? `${KIVO_PRICING.annualTrialDays} days free` : `${KIVO_PRICING.annualTrialDays} dias gr\u00e1tis`;
  const monthlyTrial = language === 'en' ? `${KIVO_PRICING.monthlyTrialDays} days free` : `${KIVO_PRICING.monthlyTrialDays} dias gr\u00e1tis`;
  return <main className="subscription-screen"><section className="subscription-phone">
    <button className="subscription-back" onClick={onBack} aria-label={text.back}>&lsaquo;</button>
    <span className="subscription-brand">KIVO <b>PRO</b></span>
    <h1>{text.title}</h1><p className="subscription-reason">{text.reasons[reason] ?? text.reasons.secondRace}</p>
    <article className="subscription-plan annual"><header><strong>{text.annual}</strong><b>{annualTrial}</b></header><strong className="subscription-price">{annualPrice}</strong><small>{annualMonthly}</small></article>
    <article className="subscription-plan"><header><strong>{text.monthly}</strong><b>{monthlyTrial}</b></header><strong className="subscription-price">{monthlyPrice}</strong></article>
    <h2>{text.featuresTitle}</h2><ul>{text.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
    <p className="subscription-unavailable">{text.unavailable}</p>
    <button className="subscription-close" onClick={onBack}>{text.close}</button>
  </section></main>;
}
