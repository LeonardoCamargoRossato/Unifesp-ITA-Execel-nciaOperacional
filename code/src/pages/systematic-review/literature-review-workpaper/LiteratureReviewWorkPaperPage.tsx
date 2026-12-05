import {useLanguage} from '../../../locales/LanguageContext';
import {PageHeading,Panel} from '../../../components/ui/Section';
export default function LiteratureReviewWorkPaperPage(){const {t}=useLanguage();return <><PageHeading eyebrow={t.systematicReview} title={t.literatureReviewWorkPaper}/><Panel title={t.sectionInPreparation}><p>{t.sectionPreparationDescription}</p></Panel></>}
