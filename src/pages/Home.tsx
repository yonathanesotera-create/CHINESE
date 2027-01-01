import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
  Leaf,
  Sprout,
  CircleDot,
  Flame,
  BowlFood,
  MapPin,
} from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { ClinicImage } from "../components/ClinicImage";
import { ADDRESS, MAPS_URL } from "../lib/constants";

const treatments = [
  {
    icon: Sparkles,
    image: "/media/acupuncture.png",
    imageAlt: "טיפול בדיקור סיני בקליניקה",
    title: "דיקור סיני",
    desc: "טיפול באמצעות מחטים דקות וסטריליות בנקודות דיקור נבחרות, בהתאם לצרכים ולמצב האישי.",
  },
  {
    icon: Leaf,
    image: "/media/herbs.png",
    imageAlt: "מבחר צמחי מרפא ותבלינים סיניים",
    title: "צמחי מרפא סיניים",
    desc: "פורמולות צמחים בהתאמה אישית, בצורת כמוסות, אבקה או תמצית, לאחר בירור והתאמה מקצועית.",
  },
  {
    icon: Sprout,
    image: "/media/tuina.png",
    imageAlt: "טיפול טווינא במגע",
    title: "טווינא",
    desc: "טיפול במגע הכולל לחיצות, עיסוי ומתיחות עדינות, בהתאם למצב השרירים והמפרקים.",
  },
  {
    icon: CircleDot,
    image: "/media/cupping.png",
    imageAlt: "טיפול בכוסות רוח",
    title: "כוסות רוח",
    desc: "שימוש בכוסות היוצרות ואקום עדין על פני העור כחלק מטיפול במגע ובהתאמה האישית.",
  },
  {
    icon: Flame,
    image: "/media/moksa.png",
    imageAlt: "טיפול מוקסה בחימום עדין",
    title: "מוקסה",
    desc: "חימום נקודות ואזורים נבחרים באמצעות צמח הלענה הסינית, תוך הקפדה על בטיחות והתאמה.",
  },
  {
    icon: BowlFood,
    image: "/media/food.png",
    imageAlt: "מבחר חומרי גלם וצמחי מרפא בגישה התזונתית הסינית",
    title: "תזונה סינית",
    desc: "המלצות תזונתיות לפי עקרונות הרפואה הסינית, בהתייחסות לאופי המזון ולצרכים האישיים.",
  },
];

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">רפואה סינית בבאר שבע</p>
            <h1>
              להקשיב לגוף,
              <br />
              <em>למצוא את האיזון שלך</em>
            </h1>
            <p className="hero-copy">
              אלירן כהן – רפואה סינית. מגוון שיטות טיפול המותאמות לאדם ולצרכיו, בגישה אישית
              המשלבת אבחון מדוייק, הקשבה, בירור והתאמה לשיטת הטיפול.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">
                לתיאום פגישה <ArrowLeft size={18} />
              </Link>
              <Link className="button button-outline" to="/treatments">
                להיכרות עם שיטות הטיפול
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <ClinicImage src="/media/hero.png" alt="טיפול בדיקור סיני" className="hero-image" />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">הטיפולים</p>
          <h2>כל דרכים לעבוד עם הגוף</h2>
          <p>
            שיטת הטיפול נבחרת בהתאם לשיחה, למצב האישי ולשיקולים המקצועיים. לעיתים ניתן לשלב
            מספר שיטות במקביל.
          </p>
        </div>
        <div className="treatment-grid">
          {treatments.map((t) => (
            <article className="treatment-card" key={t.title}>
              <div className="icon-circle">
                <t.icon size={25} />
              </div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <Link to="/treatments">
                לפרטים נוספים <ArrowLeft size={16} />
              </Link>
              <ClinicImage src={t.image} alt={t.imageAlt} className="treatment-card-image" />
            </article>
          ))}
        </div>
      </section>

      <section className="section about-strip">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">נעים להכיר</p>
            <h2>אלירן כהן – רפואה סינית</h2>
            <p>
              מטפל ברפואה סינית עם ניסיון של למעלה מ־20 שנה בקופות החולים ובקליניקות פרטיות,
              הטיפול מתחיל באבחון מדוייק הכולל היכרות, הקשבה ובירור הצרכים, כדי לבחור יחד את
              דרך הטיפול המתאימה.
            </p>
            <p>
              בטיפול נעשה שימוש בדיקור סיני, צמחי מרפא, טווינא, כוסות רוח, מוקסה והכוונה
              תזונתית סינית.
            </p>
            <Link className="inline-link" to="/about">
              עוד על הגישה בקליניקה <ArrowLeft size={17} />
            </Link>
          </div>
          <ClinicImage src="/media/clinic.png" alt="חדר הטיפולים" />
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">נשמח לשמוע מכם</p>
          <h2>מתחילים בשיחה</h2>
          <p>
            אפשר להשאיר פרטים ונחזור אליכם לתיאום ולבירור ראשוני. אין למסור בטופס מידע רפואי
            רגיש.
          </p>
        </div>
        <div className="contact-layout">
          <ContactForm />
          <aside className="location-card">
            <div className="icon-circle">
              <MapPin />
            </div>
            <h3>מיקום הקליניקה</h3>
            <p>{ADDRESS}</p>
            <a className="inline-link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              פתיחה במפות Google <ArrowLeft size={16} />
            </a>
            <div className="map-placeholder">
              <MapPin size={30} />
              <span>לניווט מדויק, לחצו כאן Google</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
