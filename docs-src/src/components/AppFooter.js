import { LitElement, html, css } from 'lit-element';
import { t, ut } from '../directives/i18n.js';
import {
  analyticsEnabled,
  browserBlocksAnalytics,
  observeAnalyticsPreference,
  setAnalyticsEnabled,
} from '../services/analytics.js';
import { btnCss, mdCss } from '../styles/index.js';

export default class Footer extends LitElement {
  static cName = 'app-footer';

  year = new Date().getFullYear();

  connectedCallback() {
    super.connectedCallback();
    this._unobserve = observeAnalyticsPreference(() => this.requestUpdate());
  }

  disconnectedCallback() {
    this._unobserve();
    super.disconnectedCallback();
  }

  async _showPreferences() {
    this.requestUpdate();
    await this.updateComplete;
    const dialog = this.shadowRoot.querySelector('dialog');
    if (this.isConnected && !dialog.open) dialog.showModal();
  }

  _changePreference(event) {
    setAnalyticsEnabled(event.target.checked);
    event.target.checked = analyticsEnabled();
    this.requestUpdate();
  }

  render() {
    const blocked = browserBlocksAnalytics();
    return html`
      <p class="copyright md">${ut('copyright', { year: this.year })}</p>
      <p><app-link to="privacy">${t('menu.privacy')}</app-link> · <button class="settings-link" type="button" aria-haspopup="dialog"
        @click="${this._showPreferences}">${t('analytics.settings')}</button></p>
      <dialog aria-labelledby="analytics-title" aria-describedby="analytics-description">
        <h2 id="analytics-title">${t('analytics.title')}</h2>
        <p id="analytics-description">${t('analytics.description')}</p>
        <label>
          <input type="checkbox" role="switch" aria-describedby="analytics-help"
            .checked="${analyticsEnabled()}" ?disabled="${blocked}" @change="${this._changePreference}">
          ${t('analytics.toggle')}
        </label>
        <p id="analytics-help">${t(blocked ? 'analytics.browserSignal' : 'analytics.help')}</p>
        <form method="dialog">
          <button type="submit" class="btn" autofocus>${t('analytics.close')}</button>
        </form>
      </dialog>
    `;
  }
}

Footer.styles = [
  mdCss,
  btnCss,
  css`
    :host {
      --app-footer-background: #838385;
      --app-footer-text-color: #fff;
      --app-footer-text-size: 13px;

      display: block;
      padding: 40px 0;
      background-color: #303846;
      font-size: var(--app-footer-text-size);
      text-align: center;
      color: var(--app-footer-text-color);
    }

    .copyright {
      white-space: pre-line;
    }

    .settings-link {
      background: transparent;
      border: 0;
      padding: 8px;
      color: inherit;
      font: inherit;
      text-decoration: underline;
      cursor: pointer;
    }

    button:focus-visible, input:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }

    dialog {
      box-sizing: border-box;
      width: min(28rem, calc(100% - 2rem));
      max-height: calc(100% - 2rem);
      padding: 1.25rem;
      border: 1px solid #bdccd6;
      border-radius: 12px;
      box-shadow: 0 4px 24px #0003;
      background: #fff;
      color: #202428;
      font-size: 1rem;
      line-height: 1.5;
      text-align: start;
    }

    dialog::backdrop { background: #0006; }
    h2 { margin: 0; font-size: 1.25rem; }
    label { display: flex; align-items: center; gap: .5rem; min-height: 44px; font-weight: 700; }
    input { width: 1.125rem; height: 1.125rem; margin: 0; accent-color: #175d82; }
    #analytics-help { margin-top: 0; font-size: .875rem; }
    form { text-align: end; }
    .btn { font-family: inherit; }
  `,
];
