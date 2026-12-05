import {useLanguage} from '../../../locales/LanguageContext';
import {PageHeading,Panel} from '../../../components/ui/Section';
export default function LiteratureReviewWhitepaperPage(){const {t}=useLanguage();return <><PageHeading eyebrow={t.systematicReview} title={t.literatureReviewWhitepaper}/><Panel title={t.sectionInPreparation}><p>{t.sectionPreparationDescription}</p></Panel></>}
