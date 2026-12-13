import { html, css } from 'lit-element';
import { unsafeHTML } from 'lit-html/directives/unsafe-html';
import { mdCss, pageCss, codeCss } from '../styles';
import I18nElement from './I18nElement';
import { interpolate, locale } from '../services/i18n';
import content from '../services/content';
import router from '../services/router';
import { setPageMeta } from '../services/meta';
import { tryToNavigateElement, scrollToSectionIn } from '../hooks/scrollToSection';

function renderContent(page, vars) {
  return unsafeHTML(interpolate(page.content, vars));
}

export default class Page extends I18nElement {
  static cName = 'app-page';
  static properties = {
    type: { type: String },
    name: { type: String },
    vars: { type: Object, attribute: false },
    content: { type: Function, attribute: false },
    nav: { type: Array },
    _page: { type: Object },
  };

  constructor() {
    super();

    this._page = null;
    this._loadVersion = 0;
    this.nav = [];
    this.name = null;
    this.vars = {};
    this.type = 'page';
    this.content = renderContent;
  }

  connectedCallback() {
    super.connectedCallback();
    this._unwatchRouter = router.observe(() => this.requestUpdate());
    this.shadowRoot.addEventListener('click', (event) => {
      tryToNavigateElement(this.shadowRoot, event.target);
    }, false);
  }

  disconnectedCallback() {
    this._unwatchRouter?.();
    super.disconnectedCallback();
  }

  async updated(changed) {
    if (this._page === null || changed.has('name') || changed.has('type')) {
      await this.reload();
    } else {
      await this._publishContentReady(this._loadVersion);
    }
  }

  async reload() {
    const loadVersion = ++this._loadVersion;
    const page = await content(this.type).load(locale(), this.name);
    if (loadVersion !== this._loadVersion || !this.isConnected) return;
    this._page = page;
    await this._publishContentReady(loadVersion);
  }

  async _publishContentReady(loadVersion) {
    await this.updateComplete;
    if (!this._page || loadVersion !== this._loadVersion || !this.isConnected) return;
    setPageMeta(this._page);
    scrollToSectionIn(this.shadowRoot);
    this.dispatchEvent(new CustomEvent('content-ready', {
      bubbles: true,
      composed: true,
      detail: { notFound: this.name === 'notfound' },
    }));
  }

  _renderNav() {
    const [prev, next] = this.nav;
    return html`
      <app-page-nav pageType="${this.type}" .prev="${prev}" .next="${next}"></app-page-nav>
    `;
  }

  render() {
    if (!this._page) {
      return html``;
    }

    return html`
      <article itemscope itemtype="http://schema.org/Article">
        <h1>${interpolate(this._page.title)}</h1>
        <old-version-alert></old-version-alert>
        <div class="description md">${this.content(this._page, this.vars)}</div>
      </article>
      ${this.nav && this.nav.length ? this._renderNav() : ''}
    `;
  }
}

Page.styles = [
  pageCss,
  mdCss,
  codeCss,
  css`
    :host {
      display: block;
    }

    app-page-nav {
      margin-top: 20px;
    }
  `
];
