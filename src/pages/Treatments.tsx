import { Link } from "react-router-dom";
import { Activity, Leaf, HandHeart, Flame, Droplets, Utensils } from "lucide-react";

const items = [
  { icon: Activity, image: "/media/acupuncture.png", imageAlt: "דיקור סיני", title: "דיקור סיני (Acupuncture)", text: "הדיקור מתבצע באמצעות מחטים דקות, גמישות וחד־פעמיות בנקודות שנבחרות בהתאם להערכה האישית. במהלך המפגש המטפל מסביר על התהליך ומתאים את הטיפול למצב ולנוחות המטופל. אנשים פונים להתייעצות בין היתר סביב כאבי גב וצוואר, כאבי ראש, מתח, קשיי שינה, בעיות עיכול ונושאים הקשורים לבריאות האישה." },
  { icon: Leaf, image: "/media/herbs.png", imageAlt: "צמחי מרפא סיניים", title: "צמחי מרפא סיניים (Herbal Medicine)", text: "הרפואה הסינית עושה שימוש בפורמולות המורכבות מצמחים ומרכיבים טבעיים. הפורמולה, אם נמצאה מתאימה, נבחרת באופן אישי ויכולה להינתן בכמוסות, באבקה או בתמצית. חשוב לעדכן על תרופות, תוספים, רגישויות, היריון ומצבים רפואיים, ולבדוק התאמה ואפשרות לאינטראקציות לפני השימוש." },
  { icon: HandHeart, image: "/media/tuina.png", imageAlt: "טיפול טווינא", title: "טווינא (Tui Na)", text: "טווינא היא שיטת טיפול סינית במגע, המשלבת לחיצות, עיסוי, הנעות ומתיחות. הטיפול נעשה בדרך כלל בלבוש נוח ומותאם לרגישות, לטווח התנועה ולמטרת המפגש. ניתן לברר התאמה במצבים של עומס שרירי, נוקשות, כאבי גב וצוואר או מגבלות תנועה." },
  { icon: Droplets, image: "/media/cupping.png", imageAlt: "טיפול בכוסות רוח", title: "כוסות רוח (Cupping)", text: "בכוסות רוח מניחים כוסות על העור ויוצרים באמצעותן ואקום בעוצמה ובמשך מותאמים. הטיפול עשוי להשאיר סימנים זמניים בעור ואינו מתאים לכל אדם או לכל מצב. לפני הטיפול חשוב לשתף ברקע רפואי, בתרופות ובנטייה לדימומים או לרגישות בעור." },
  { icon: Flame, image: "/media/moksa.png", imageAlt: "טיפול מוקסה", title: "מוקסה (Moxibustion)", text: "מוקסה היא שיטת חימום מסורתית המבוססת על צמח הלענה הסינית. החימום נעשה בקרבת נקודות או אזורים נבחרים, תוך שמירה על מרחק, אוורור וזהירות למניעת כווייה. השיטה אינה מתאימה לכל אדם, ויש להתחשב ברגישות לחום, בתחושה בעור ובמצב הרפואי." },
  { icon: Utensils, image: "/media/food.png", imageAlt: "תזונה סינית", title: "תזונה סינית", text: "התזונה הסינית מתייחסת בין היתר לאופי התרמי של המזון ולהשפעתו לפי עקרונות הרפואה הסינית. במסגרת הייעוץ ניתן לבחון הרגלי אכילה ולהציע התאמות אישיות, תוך התחשבות בהעדפות, באורח החיים ובהנחיות רפואיות או תזונתיות קיימות." },
];

export function Treatments() {
  return (
    <div className="container page-shell">
      <p className="eyebrow">שיטות טיפול</p>
      <h1>שיטות הטיפול בקליניקה</h1>
      <p className="lead">בקליניקה משולבות שיטות שונות מהרפואה הסינית. בחירת הטיפול נעשית לאחר שיחה והיכרות עם הצרכים, הרקע וההעדפות שלך.</p>
      <div className="detail-list">
        {items.map((x) => (
          <article
            className="detail-card"
            key={x.title}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <div className="detail-card-content" style={{ order: 1 }}>
              <div className="icon-circle">
                <x.icon />
              </div>
              <div>
                <h2>{x.title}</h2>
                <p>{x.text}</p>
              </div>
            </div>
            <img
              className="detail-card-image"
              src={x.image}
              alt={x.imageAlt}
              loading="lazy"
              decoding="async"
              style={{ order: 2 }}
            />
          </article>
        ))}
      </div>
      <div className="notice">
        <strong>חשוב לדעת:</strong> המידע באתר הוא כללי ואינו מהווה אבחון, ייעוץ או הבטחה לתוצאה רפואית. הרפואה הסינית אינה תחליף לבירור או לטיפול רפואי. יש להתייעץ עם רופא/ה לגבי מצב רפואי, תרופות או שינוי בטיפול קיים.
      </div>
      <Link className="button button-primary" to="/contact">לשאלות ולתיאום פגישה</Link>
    </div>
  );
}
