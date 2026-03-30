import { Sprout, ChevronLeft } from 'lucide-react';

export default function HomeScreen({ onStart }) {
  return (
    <div className="screen home-screen">
      <div className="home-bg-pattern" aria-hidden="true" />

      <div className="home-content">
        <div className="home-logo-wrapper">
          <div className="home-logo-ring">
            <Sprout size={44} className="home-logo-icon" />
          </div>
        </div>

        <div className="home-text">
          <h1 className="home-title">نظام دعم القرار للمزرعة الذكية</h1>
          <p className="home-subtitle">مولد برومبتات زراعية باستخدام الذكاء الاصطناعي</p>
        </div>

        <div className="home-features">
          <div className="feature-badge">تحليل ذكي</div>
          <div className="feature-badge">توصيات فورية</div>
          <div className="feature-badge">دعم متعدد المحاصيل</div>
        </div>

        <button className="btn-primary btn-large" onClick={onStart}>
          <span>ابدأ التحليل الزراعي</span>
          <ChevronLeft size={20} className="btn-icon-rtl" />
        </button>

        <p className="home-hint">اختر نوع التحليل المناسب لمزرعتك</p>
      </div>
    </div>
  );
}
