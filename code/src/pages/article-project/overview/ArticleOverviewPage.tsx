import PdfViewer from '../../../components/viewers/PdfViewer';
import {Link} from 'react-router-dom';
import {fields,interests,sections} from '../../../content/AcademicContent';
import {PageHeading,Panel} from '../../../components/ui/Section';
import {useLanguage,formatNumber} from '../../../locales/LanguageContext';

export default function ArticleOverviewPage(){
  const {t,language}=useLanguage();
  return <>
    <PageHeading eyebrow={t.articleProject+' / 01'} title={t.overview} description={t.overviewDesc}/>
    <Panel title={t.researchDirection}>
      <h3>{t.researchDirectionTitle}</h3>
      <div className="tags">{interests.map(x=><span key={x}>{t.interests[x]}</span>)}</div>
    </Panel>
      {fields.map((field,index)=><Panel key={field} title={String(index+1).padStart(2,'0')+' — '+t.fields[field]}>
        {field==='specific'
          ? <ol>{t.researchDirectionContent[field].map(item=><li key={item}>{item}</li>)}</ol>
          : t.researchDirectionContent[field].map(item=><p key={item}>{item}</p>)}
      </Panel>)}
    <section className="panel"><h2>{t.seminarTitle}</h2><PdfViewer kind="seminar" title={t.seminarTitle}/></section>
    <Panel title={t.structure}><p>{t.length}</p><div className="table-wrap"><table><thead><tr><th>{t.section}</th><th>{t.words}</th><th>{t.status}</th></tr></thead><tbody>{sections.map(({id,words})=><tr key={id}><td>{t.sections[id]}</td><td>{words===null?t.asNeeded:(id==='abstract'?t.upTo+' ':'≈ ')+formatNumber(words,language)}</td><td>{t.inProgress}</td></tr>)}</tbody></table></div><h3>{t.articleRequirements}</h3><ul><li>{t.req1}</li><li>{t.req2}</li><li>{t.req3}</li></ul></Panel>
    <Panel title={t.tracking}><p>{t.trackingDesc}</p><Link className="action" to="/projeto-artigo/revisao">{t.review} →</Link></Panel>
  </>
}
