import simbolo from '../assets/images/simbolo.svg';
import { translateNode, useLocale } from '../i18n';
import './LoginScreen.css';
import './LoginLegal.css';

function BackIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>;
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
}

function LockIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>;
}

export default function LoginScreen({ onBack, onLogin, onLegal }) {
  const language = useLocale();
  return translateNode((
    <main className="login-screen">
      <section className="login-phone" aria-label="Entrar no Kivo">
        <button className="login-back" aria-label="Voltar" onClick={onBack}><BackIcon /></button>
        <img className="login-logo" src={simbolo} alt="Kivo" />
        <h1>Bem-vinda ao Kivo</h1>
        <p className="login-subtitle">Demonstração: o login não cria conta nem envia seus dados.</p>

        <div className="social-login">
          <button type="button" className="social-button" onClick={onLogin}><strong className="google-mark">G</strong>Continuar com Google</button>
          <button type="button" className="social-button" onClick={onLogin}>Continuar com Apple</button>
        </div>

        <div className="login-divider"><span>ou com e-mail</span></div>
        <label className="login-field"><MailIcon /><span><small>E-mail</small><input type="email" placeholder="lary@kivo.app" /></span></label>
        <label className="login-field password-field"><LockIcon /><span><small>Senha</small><input type="password" placeholder="••••••••" /></span></label>
        <button type="button" className="forgot-password">Esqueci minha senha</button>
        <button type="button" className="login-submit" onClick={onLogin}>Entrar</button>
        <p className="login-terms">Consulte os <button type="button" onClick={() => onLegal('terms')}>Termos de Uso</button> e a <button type="button" onClick={() => onLegal('privacy')}>Política de Privacidade</button>. Ambos são rascunhos; não há cadastro neste protótipo.</p>
        <div className="login-home-indicator" />
      </section>
    </main>
  ), language);
}
