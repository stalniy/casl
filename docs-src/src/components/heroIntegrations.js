import mongodbIcon from '../assets/integrations/mongodb.svg';
import prismaIcon from '../assets/integrations/prisma.svg';
import typeormIcon from '../assets/integrations/typeorm.svg';
import drizzleIcon from '../assets/integrations/drizzle.svg';
import sqlIcon from '../assets/integrations/sql.svg';
import sequelizeIcon from '../assets/integrations/sequelize.svg';
import objectionIcon from '../assets/integrations/objection.png';
import mikroormIcon from '../assets/integrations/mikroorm.png';
import angularIcon from '../assets/integrations/angular.svg';
import reactIcon from '../assets/integrations/react.svg';
import vueIcon from '../assets/integrations/vue.svg';
import svelteIcon from '../assets/integrations/svelte.svg';

const sqlGuide = 'advanced/ability-to-database-query';
const ucastGuide = 'https://github.com/stalniy/ucast/blob/main/packages/sql/README.md';

export const databaseIntegrations = [
  { name: 'MongoDB', icon: mongodbIcon, page: 'package/casl-mongoose' },
  { name: 'Prisma', icon: prismaIcon, page: 'package/casl-prisma' },
  { name: 'Drizzle', icon: drizzleIcon, page: sqlGuide, hash: 'integrate-casl-with-drizzle-orm' },
  { name: 'TypeORM', icon: typeormIcon, url: `${ucastGuide}#typeorm` },
];

export const sqlIntegration = { name: 'SQL', icon: sqlIcon, page: sqlGuide };

export const sqlIntegrations = [
  { name: 'MikroORM', icon: mikroormIcon, url: `${ucastGuide}#mikroorm` },
  { name: 'Sequelize', icon: sequelizeIcon, url: `${ucastGuide}#sequelize` },
  { name: 'Objection.js', icon: objectionIcon, url: `${ucastGuide}#objectionjs` },
];

export const frontendIntegrations = [
  { name: 'Angular', icon: angularIcon, page: 'package/casl-angular' },
  { name: 'React', icon: reactIcon, page: 'package/casl-react' },
  { name: 'Vue', icon: vueIcon, page: 'package/casl-vue' },
  { name: 'Svelte', icon: svelteIcon, page: 'package/casl-svelte' }
];
