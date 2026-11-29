import escrita from '../assets/images/escrita.svg';
import globe from '../assets/images/globe.svg';
import arrowDown from '../assets/images/arrow-down.svg';
import homeIndicator from '../assets/images/home-indicator.svg';
import { translateNode, useLocale } from '../i18n';
import './SplashScreen.css';

export default function SplashScreen({ onStart }) {
  const language = useLocale();
  return translateNode((
    <main className="splash-container">
      <section className="splash-phone" aria-label="Kivo">
        <div className="splash-glow" />
        <div className="language-pill">
          <img src={globe} alt="" className="flag" />
          <span className="lang-text">{language === 'en' ? 'EN' : 'PT'}</span>
          <img src={arrowDown} alt="" className="arrow" />
        </div>
        <div className="hero-content">
          <svg className="splash-symbol" viewBox="0 0 132.72 117.6" aria-hidden="true">
            <path className="k-mark-blade" d="M0 39.5 27.8 21.2v70.2c0 6.2-2.9 11.9-8 15.5L0 118V39.5Z" fill="#19E9B7" />
            <path className="k-mark-upper" d="M38 47 75.2 8.4C81.2 2.2 89.2 0 97.5 0h32.7c2.3 0 3.2 2.8 1.4 4.3L95.5 35.8c-6.8 5.9-14.2 8.5-23 8.5H38V47Z" fill="#42EFA0" />
            <path className="k-mark-lower" d="M38 52.8h29.5c9.2 0 16.7 3.5 22.8 10.3l40 44.3c1.7 1.8.4 4.1-2 4.1h-25.5c-9.7 0-17.2-3.5-23.8-10.7L38 52.8Z" fill="#48F19D" />
          </svg>
          <img src={escrita} alt="KIVO" className="splash-wordmark" />
          <p className="tagline">Sua próxima largada começa aqui.</p>
        </div>
        <div className="bottom-actions">
          <button className="start-btn" onClick={onStart}>Começar</button>
          <button className="login-link" type="button">Já tenho conta</button>
        </div>
        <div className="splash-home-indicator"><img src={homeIndicator} alt="" /></div>
      </section>
    </main>
  ), language);
}
