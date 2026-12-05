import { html, css } from 'lit-element';
import { ut, t } from '../directives/i18n.js';

export const projects = [
  // https://github.com/strapi/strapi/blob/develop/docs/docs/docs/01-core/admin/02-permissions/01-how-they-work.mdx
  { name: 'Strapi', url: 'https://strapi.io/' },
  // https://docs.meshery.io/reference/extensibility/authorization/
  { name: 'Meshery', url: 'https://meshery.io/' },
  // https://github.com/Infisical/infisical/blob/main/backend/package.json
  { name: 'Infisical', url: 'https://infisical.com/' },
  // https://github.com/lightdash/lightdash/blob/main/.context/PERMISSIONS.md
  { name: 'Lightdash', url: 'https://www.lightdash.com/' }
];

const template = (options) => {
  let adoptionEvidenceSection;
  if (options?.adoptionEvidenceType === 'projects') {
    adoptionEvidenceSection = html`
      <ul class="adoption-projects">
        ${projects.map((project, index) => html`
          <li>
            ${index ? html`<span aria-hidden="true">·</span>` : ''}
            <a href="${project.url}" target="_blank" rel="noopener noreferrer">
              ${project.name}
            </a>
          </li>
        `)}
      </ul>
    `;
  } else {
    adoptionEvidenceSection = html`
      <p class="adoption-description">${ut('adoption.description')}</p>
      <p class="adoption-contribute">
        <a href="https://github.com/stalniy/casl/discussions/1307" target="_blank" rel="noopener noreferrer">
          ${t('adoption.contribute')}
          <span aria-hidden="true">→</span>
        </a>
      </p>
    `;
  }

  return html`
    <div class="adoption">
      <section aria-labelledby="adoption-title">
        <h2 id="adoption-title">${t('adoption.title')}</h2>
        <ul class="adoption-metrics">
          <li>
            <a href="https://github.com/stalniy/casl/network/dependents" target="_blank" rel="noopener noreferrer">
              <strong>100K+</strong>
              <span>${t('adoption.githubDependents')}</span>
            </a>
          </li>
          <li>
            <a href="https://www.npmjs.com/package/@casl/ability?activeTab=dependents" target="_blank" rel="noopener noreferrer">
              <strong>600+</strong>
              <span>${t('adoption.npmDependents')}</span>
            </a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="adoption-projects-title">
        <h2 id="adoption-projects-title">${t('adoption.projectsTitle')}</h2>
        ${adoptionEvidenceSection}
      </section>
    </div>
  `;
};

template.styles = css`
  .adoption {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 400px);
    align-items: start;
    gap: 1.5rem;
    max-width: 900px;
    margin: 0 auto;
    padding: 1.5rem 1rem;
    justify-content: center;
    text-align: center;
  }

  .adoption h2 {
    margin: 0 0 .5rem;
    color: #202428;
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.4;
  }

  .adoption-description {
    margin: 0;
  }

  .adoption .adoption-metrics {
    display: flex;
    flex-wrap: wrap;
    gap: .75rem 30px;
    margin: .75rem 0 0;
    justify-content: center;
  }

  .adoption-metrics a {
    display: flex;
    flex-direction: column;
    gap: .25rem;
    color: #506575;
    text-decoration: none;
  }

  .adoption-metrics span {
    color: #506575;
    font-size: .9375rem;
  }

  .adoption-metrics strong {
    color: #214e70;
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .adoption ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .adoption .adoption-projects {
    display: flex;
    flex-wrap: wrap;
    column-gap: .625rem;
    color: #506575;
  }

  .adoption-projects li {
    display: flex;
    align-items: center;
    gap: .625rem;
  }

  .adoption-projects a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: #214e70;
    font-size: 1rem;
    font-weight: 400;
    text-decoration: none;
  }

  .adoption-contribute {
    font-size: .8125rem;
    margin: .375rem 0 0;
    color: #506575;
  }

  .adoption-contribute a {
    color: inherit;
  }

  .adoption-metrics a:hover span,
  .adoption-projects a:hover,
  .adoption-projects a:focus-visible,
  .adoption-contribute a:hover,
  .adoption-contribute a:focus-visible {
    color: #333;
    text-decoration: underline;
  }

  .adoption-metrics a:focus-visible,
  .adoption-projects a:focus-visible,
  .adoption-contribute a:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  @media (min-width: 768px) {
    .adoption {
      grid-template-columns: max-content minmax(0, 400px);
      column-gap: clamp(2rem, 5vw, 4rem);
      text-align: left;
    }

    .adoption .adoption-metrics {
      justify-content: flex-start;
    }
  }
`;

export default template;
