import { LitElement, css, html } from 'lit-element';
import shieldURL from '../assets/casl-shield.png';
import { t, ut } from '../directives/i18n.js';
import adoption from '../partials/caslAdoption.js';
import features from '../partials/caslFeatures.js';
import { trackEvent } from '../services/analytics.js';
import { btnCss, codeCss, gridCss } from '../styles/index.js';
import {
  databaseIntegrations,
  frontendIntegrations,
  sqlIntegration,
  sqlIntegrations
} from './heroIntegrations.js';

export default class HomePage extends LitElement {
  static cName = 'home-page';
  static properties = { _sqlExpansion: { state: true } };

  constructor() {
    super();
    this._sqlExpansion = null;
  }

  _onSqlPointerEnter(event) {
    if (event.pointerType !== 'mouse') return;

    clearTimeout(this._sqlHoverTimeout);
    if (!this._sqlExpansion) {
      this._sqlExpansion = 'hover';
    }
  }

  _onSqlPointerLeave(event) {
    if (event.pointerType !== 'mouse' || this._sqlExpansion !== 'hover') return;

    const sql = event.currentTarget;
    this._sqlHoverTimeout = setTimeout(() => {
      if (this._sqlExpansion === 'hover' && !sql.matches(':focus-within')) {
        this._sqlExpansion = null;
      }
    }, 180);
  }

  _onSqlFocusOut(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      this._sqlExpansion = null;
    }
  }

  _onOutsidePointerDown = (event) => {
    if (!this._sqlExpansion) return;

    const sql = this.shadowRoot.querySelector('.sql-integration');
    if (!event.composedPath().includes(sql)) {
      this._sqlExpansion = null;
    }
  };

  _onEscape = (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented || !this._sqlExpansion) return;

    if (this.shadowRoot.activeElement?.closest('.sql-options')) {
      this.shadowRoot.querySelector('.link-toggle').focus();
    }
    this._sqlExpansion = null;
    event.preventDefault();
  };

  _renderIntegrationContent(integration, expanded = false) {
    return html`
      <img src="${integration.icon}" width="28" height="28" alt="${integration.name}">
      ${expanded ? '' : html`<span aria-hidden="true">${integration.name}</span>`}
    `;
  }

  _renderIntegration(integration, expanded = false) {
    const trackDocs = () => trackEvent('integration_docs_open', { technology: integration.name });
    const content = this._renderIntegrationContent(integration, expanded);

    return integration.url ? html`
      <a
        class="${expanded ? 'expanded-integration-link': 'integration-link'}"
        href="${integration.url}"
        title="${integration.name}"
        @click="${trackDocs}"
      >${content}</a>
    ` : html`
      <app-link
        class="integration-link"
        to="page"
        .params="${{ id: integration.page }}"
        .hash="${integration.hash || ''}"
        title="${integration.name}"
        @click="${trackDocs}"
      >${content}</app-link>
    `;
  }

  _renderSqlIntegration() {
    const expanded = Boolean(this._sqlExpansion);

    return html`
      <div
        class="sql-integration"
        @pointerenter="${this._onSqlPointerEnter}"
        @pointerleave="${this._onSqlPointerLeave}"
        @focusout="${this._onSqlFocusOut}"
      >
        <button
          type="button"
          class="integration-link link-toggle"
          aria-label="SQL integrations"
          aria-expanded="${expanded}"
          aria-controls="sql-options"
          @click="${() => {
            this._sqlExpansion = this._sqlExpansion === 'disclosure' ? null : 'disclosure';
          }}"
        >
          <div class="expandable-link-label">
            ${this._renderIntegrationContent(sqlIntegration)}
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m3 4 3 3 3-3"/>
            </svg>
          </div>
        </button>
        <div class="sql-options" id="sql-options" ?hidden="${!expanded}">
          ${sqlIntegrations.map(integration => this._renderIntegration(integration, true))}
        </div>
      </div>
    `;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this._onEscape);
    window.addEventListener('pointerdown', this._onOutsidePointerDown);
    this._publishVersion = (this._publishVersion || 0) + 1;
    this._publishContentReady(this._publishVersion);
  }

  disconnectedCallback() {
    clearTimeout(this._sqlHoverTimeout);
    window.removeEventListener('keydown', this._onEscape);
    window.removeEventListener('pointerdown', this._onOutsidePointerDown);
    this._sqlExpansion = null;
    super.disconnectedCallback();
  }

  async _publishContentReady(version) {
    await this.updateComplete;
    await Promise.all(Array.from(
      this.shadowRoot.querySelectorAll('app-link'),
      link => link.updateComplete
    ));
    if (!this.isConnected || version !== this._publishVersion) return;
    this.dispatchEvent(new CustomEvent('content-ready', { bubbles: true, composed: true }));
  }

  render() {
    return html`
      <div class="bg">
        <header class="row wrap container main-row">
          <div class="col row wrap align-start main">
            <div class="col details">
              <div class="row hero-row">
                <img src="${shieldURL}" width="126" height="152" class="col col-fixed logo">
                <div class="hero">
                  <p class="eyebrow">${t('hero.heading')}</p>
                  <h1 class="hero-title">${t('hero.title')}</h1>
                  <p class="description">${t('hero.description')}</p>
                  <div class="buttons">
                    <app-link to="page" .params="${{ id: 'guide/intro' }}" class="btn btn-lg">
                      ${t('buttons.start')}
                    </app-link>
                    <why-casl-video></why-casl-video>
                    <div class="package-stats">
                      <github-button></github-button>
                      <npm-downloads-button></npm-downloads-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col col-fixed col-example">
            <div class="example">${ut('exampleCode')}</div>
            <nav class="integrations" aria-labelledby="integrations-label">
              <p class="integrations-label" id="integrations-label">${t('hero.integrations')}</p>
              ${databaseIntegrations.map(integration => this._renderIntegration(integration))}
              ${this._renderSqlIntegration()}
              ${frontendIntegrations.map(integration => this._renderIntegration(integration))}
            </nav>
          </div>
        </header>
      </div>
      ${adoption()}
      <section class="features-brand">
        <div class="container">
          <p class="eyebrow">POWERFUL PERMISSIONS. MINIMAL OVERHEAD</p>
          ${features()}
        </div>
      </section>
      <section class="capabilities container">
        <p class="eyebrow">${t('home.evolution.heading')}</p>
        <h2>${t('home.evolution.title')}</h2>
        <p class="capabilities-intro">${t('home.evolution.subtitle')}</p>
        <authorization-examples></authorization-examples>
        <p class="capabilities-note">${t('home.evolution.note')}</p>
      </section>
    `;
  }
}

HomePage.styles = [
  gridCss,
  btnCss,
  features.styles,
  adoption.styles,
  codeCss,
  css`
    :host {
      display: block;
    }

    .bg {
      background: #fff;
      background: linear-gradient(90deg, #fff 0%, rgba(222,228,234,1) 41%, rgba(235,245,253,1) 60%, rgba(82,84,87,1) 100%);
    }

    header {
      justify-content: center;
      padding: 2rem 1rem;
    }

    .integrations {
      box-sizing: border-box;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(56px, 1.3fr) repeat(4, minmax(0, 1fr));
      padding: 5px 3px;
      border: 1px solid #d5e0e8;
      border-radius: 7px;
      background: #f1f5f8;
      margin: 0 auto;
    }

    .integrations-label {
      text-align: center;
      grid-column: 1 / -1;
      margin: 3px 8px 5px;
      color: #526575;
      font-size: .75rem;
      font-weight: 600;
    }

    .sql-integration + .integration-link {
      margin-left: 3px;
      border-left: 1px solid #c9d6df;
      border-radius: 0 5px 5px 0;
    }

    .integration-link {
      display: grid;
      justify-items: center;
      align-content: center;
      padding: 4px 0;
      border: 0;
      border-radius: 5px;
      color: #273849;
      text-align: center;
      text-decoration: none;
      font-size: 10px;
      font-weight: 600;
    }

    .integration-link img,
    .integration-link span {
      display: block;
      margin-inline: auto;
    }

    .integration-link span { margin-top: 3px; }

    .integrations img { object-fit: contain; }

    .integration-link:hover { background: #ddeaf2; }

    .integration-link:focus-visible,
    app-link.integration-link:focus-within,
    .expanded-integration-link:focus-visible {
      outline: 2px solid #175d82;
      outline-offset: -2px;
    }

    .sql-integration {
      position: relative;
      display: grid;
    }

    .link-toggle {
      background: transparent;
      font-family: inherit;
      cursor: pointer;
    }

    .expandable-link-label { position: relative; }

    .expandable-link-label svg {
      position: absolute;
      bottom: 1px;
      right: -8px;
      color: #526575;
    }

    .link-toggle[aria-expanded="true"] svg {
      transform: rotate(180deg);
    }

    .sql-options {
      position: absolute;
      z-index: 1;
      bottom: 100%;
      left: 50%;
    }

    /* Keep hover active across the gap between the SQL item and the arc. */
    .sql-options::before {
      position: absolute;
      bottom: -1px;
      left: -76px;
      width: 152px;
      height: 68px;
      clip-path: polygon(0 40%, 30% 0, 70% 0, 100% 40%, 77% 100%, 23% 100%);
      content: '';
    }

    .expanded-integration-link {
      --x: -51px;
      --y: -25px;
      position: absolute;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 44px;
      height: 44px;
      border: 1px solid #c9d6df;
      border-radius: 50%;
      background: #fff;
      color: #273849;
      box-shadow: 0 3px 8px #27384926;
      text-decoration: none;
      transform: translate(-50%, -50%) translate(var(--x), var(--y));
    }

    .expanded-integration-link:nth-child(2) {
      --x: 0px;
      --y: -53px;
      --delay: 25ms;
    }

    .expanded-integration-link:nth-child(3) {
      --x: 51px;
      --delay: 50ms;
    }

    .expanded-integration-link:nth-child(4) {
      --x: 51px;
      --y: 27px;
      --delay: 75ms;
    }

    .expanded-integration-link:hover { background: #edf5fa; }

    @media (prefers-reduced-motion: no-preference) {
      .expanded-integration-link {
        animation: expand-sql 150ms ease-out var(--delay, 0ms) backwards;
      }

      @keyframes expand-sql {
        from {
          opacity: 0;
          transform: translate(-50%, -50%) translateY(17px) scale(.65);
        }
      }
    }

    @media (max-width: 480px) {
      .integration-link { min-height: 36px; }
      .integration-link img { width: min(24px, 100%); height: 24px; }
      .integration-link span { display: none; }
    }

    .main {
      padding-top: 22px;
      text-align: center;
      justify-content: center;
    }

    .hero {
      margin-bottom: 1rem;
    }

    .hero-row {
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 20px;
    }

    .hero-title {
      font-size: clamp(30px, 3vw, 43px);
      letter-spacing: -.055em;
      font-weight: 650;
      color: #214e70;
      white-space: pre-line;
      margin: 0;
    }

    .hero-title::first-line {
      color: #202428;
    }

    .hero .description {
      max-width: 480px;
      color: #506575;
      font-size: 18px;
      line-height: 1.65;
      margin-bottom: 28px;
    }

    .eyebrow {
      font: 11px / 1.5 ui-monospace, SFMono-Regular, Consolas, monospace;
      letter-spacing: .09em;
      margin: 0;
    }

    .hero .eyebrow {
      display: none;
    }

    .buttons {
      display: inline-block;
      text-align: center;
    }

    .buttons app-link {
      margin-right: 5px;
      background: #273849;
      border-color: #273849;
      color: #fff;
    }

    .buttons > * { margin-bottom: 8px; vertical-align: middle; }
    .buttons app-link:focus-visible { outline: 3px solid #81a2be; outline-offset: 3px; }

    .package-stats {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 10px;
      margin-left: auto;
      margin-right: auto;
    }

    .details {
      min-width: 300px;
    }

    .col-example {
      min-width: 0;
      max-width: 550px;
      margin: 0 auto;
    }

    .main-row {
      flex-direction: column;
      gap: 10px;
    }

    .example { display: none; }

    .example code {
      font-size: clamp(.7rem, 0.75vw, 0.9rem);
    }

    .capabilities {
      padding-block: 20px;
      border-top: 1px solid #ced9e0;
      padding: 1.5rem 1rem;
    }

    .capabilities h2,
    .features-brand h2 {
      margin-bottom: 12px;
    }
    .capabilities-intro { max-width: 760px; color: #506575; line-height: 1.6; margin: 0; }
    .capabilities-note { color: #526575; font-size: .9rem; line-height: 1.6; margin: 16px 0 0; }

    .features-brand {
      background: #f7f7f7;
      padding: 2rem 1rem;
    }

    .features-brand h2 {
      margin-top: 0;
    }

    @media (min-width: 768px) {
      .main > img {
        margin-right: 30px;
      }

      .logo {
        margin-top: 40px;
      }

      .hero .eyebrow {
        display: block;
        margin-bottom: 22px;
      }

      .hero-row {
        max-width: 777px;
        margin: 0 auto;
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
        justify-content: center;
      }

      .hero-title {
        line-height: 1.07;
      }
    }

    @media (min-width: 1024px) {
      .main {
        text-align: left;
      }

      .col-example {
        flex-basis: 50%;
        width: 100%;
      }

      .main-row {
        flex-direction: row;
      }

      .example { display: block; }

      .hero-title {
        max-width: initial;
      }

      .hero .description {
        margin-left: 0;
      }
    }

    @media (min-width: 1200px) {
      .col-example {
        flex-basis: auto;
      }
    }
  `
];
