import {LcrIcon} from '../../../components/ui/LcrIcon';
import {useLanguage,formatNumber} from '../../../locales/LanguageContext';
import {PageHeading} from '../../../components/ui/Section';
import content from '../../../content/PrismaContent.json';
import normalization from '../../../content/ReviewYearNormalization.json';
import progress from '../../../content/PrismaProgress.json';
import FigureGallery from '../../../components/viewers/FigureGallery';
import PrismaFlow from './PrismaFlow';
import './Prisma.css';

const duplicateCounts=Object.values(progress.duplicates);
const removed=duplicateCounts.reduce((sum,n)=>sum+n,0);
const remaining=progress.identified-removed;
const urls=['https://www.prisma-statement.org/','https://doi.org/10.1136/bmj.n71','https://www.prisma-statement.org/prisma-2020-flow-diagram','https://creativecommons.org/licenses/by/4.0/'];
export default function PrismaPage(){
  const {t,language}=useLanguage();
  const c=content[language==='pt-BR'?'pt':'en'];
  const number=(n:number)=>formatNumber(n,language);
  const percent=new Intl.NumberFormat(language,{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2}).format(removed/progress.identified);
  const metrics=[number(progress.identified),number(removed),number(remaining),progress.included===null?c.unknown:number(progress.included)];
  const duplicates=[...duplicateCounts.map(number),number(removed),number(remaining),percent];
  return <div className="prisma-page">
    <PageHeading eyebrow={t.systematicReview} title={t.prismaMethodology}/>
    <section className="prisma-panel" aria-label={c.dashboard}>
      <h2>{c.dashboard}</h2><p>{c.scope}</p>
      <div className="prisma-metrics">{c.metrics.map((label,i)=><div className="prisma-metric" key={label}><strong data-testid={'prisma-metric-'+i}>{metrics[i]}</strong><span>{label}</span></div>)}</div>
      <p className="prisma-current">{c.current}</p><p>{language==='pt-BR'?normalization.pt:normalization.en}</p>
    </section>
    <section className="prisma-panel"><h2>{c.intro}</h2><p>{c.description}</p><ul className="prisma-goals">{c.goals.map(goal=><li key={goal}>{goal}</li>)}</ul><p>{c.goalNote}</p></section>
    <section className="prisma-panel"><h2>{c.flowTitle}</h2><p>{c.flowNote}</p><PrismaFlow phases={c.phases} nodes={c.nodes} branches={c.branches} label={c.flowTitle}/><FigureGallery ids={[2]}/><p>{c.terminology}</p><small>{c.adaptation}</small></section>
    <section><h2>{c.stepsTitle}</h2><p>{c.stepsNote}</p><div className="prisma-steps">
      {c.steps.map((step,i)=><details className="prisma-step" key={step.id} data-stage={step.id} id={'prisma-'+step.id}><summary><span className="prisma-index">{formatNumber(i+1,language,2)}</span><span className="prisma-step-heading"><strong>{step.title}</strong><small>{step.details[1]}</small></span><span className={'prisma-status '+step.status}>{c.statuses[step.status as keyof typeof c.statuses]}</span><span className="prisma-chevron" aria-hidden="true"><LcrIcon name="down"/></span></summary>
      <div className="prisma-details"><dl>{c.fields.map((field,j)=><div key={field}><dt>{field}</dt><dd>{step.details[j]}</dd></div>)}</dl>
      {step.id==='question'&&<blockquote>{c.question}</blockquote>}
      {step.id==='collect'&&<p>{number(progress.identified)}{" · "}{number(progress.exports)} {c.exports}</p>}
      {step.id==='dedup'&&<dl className="prisma-audit">{c.duplicateLabels.map((label,j)=><div key={label}><dt>{label}</dt><dd>{duplicates[j]}</dd></div>)}</dl>}
      {step.id==='synthesis'&&<ul>{c.axes.map(axis=><li key={axis}>{axis}</li>)}</ul>}
      </div></details>)}
    </div></section>
    <section className="prisma-panel"><h2>{c.refs}</h2><ul>{urls.map((url,i)=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{c.links[i]} <LcrIcon name="external"/></a></li>)}</ul></section>
  </div>
}
