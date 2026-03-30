import { Droplets, Bug, FlaskConical, CloudLightning, TrendingUp, ArrowRight } from 'lucide-react';
import { ANALYSIS_TYPES } from '../promptEngine';

const ICONS = {
  irrigation: Droplets,
  disease: Bug,
  fertilizer: FlaskConical,
  climate: CloudLightning,
  market: TrendingUp,
};

const COLORS = {
  irrigation: 'card-blue',
  disease: 'card-green',
  fertilizer: 'card-amber',
  climate: 'card-sky',
  market: 'card-violet',
};

const DESCRIPTIONS = {
  irrigation: 'تحسين كفاءة استخدام المياه وجدول الري',
  disease: 'تشخيص الأمراض النباتية ووصف العلاج',
  fertilizer: 'خطة التغذية النباتية والتسميد الأمثل',
  climate: 'تقييم المخاطر المناخية وخطط الوقاية',
  market: 'استراتيجيات التسويق وتحسين الربحية',
};

export default function AnalysisTypeScreen({ onSelect, onBack }) {
  return (
    <div className="screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack} aria-label="رجوع">
          <ArrowRight size={20} />
        </button>
        <div className="screen-header-text">
          <h2 className="screen-title">اختر نوع التحليل</h2>
          <p className="screen-subtitle">حدد التحليل المناسب لاحتياجات مزرعتك</p>
        </div>
      </div>

      <div className="analysis-cards">
        {ANALYSIS_TYPES.map((type) => {
          const IconComponent = ICONS[type.id] || Droplets;
          const colorClass = COLORS[type.id] || 'card-blue';
          return (
            <button
              key={type.id}
              className={`analysis-card ${colorClass}`}
              onClick={() => onSelect(type.id)}
            >
              <div className="analysis-card-icon-wrap">
                <IconComponent size={26} />
              </div>
              <div className="analysis-card-text">
                <span className="analysis-card-label">{type.label}</span>
                <span className="analysis-card-desc">{DESCRIPTIONS[type.id]}</span>
              </div>
              <div className="analysis-card-arrow">
                <ArrowRight size={16} className="flip-rtl" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
