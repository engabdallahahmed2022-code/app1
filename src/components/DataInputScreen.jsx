import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ANALYSIS_TYPES, FIELD_CONFIGS } from '../promptEngine';
const currencyMap = {
  مصر: "جنيه",
  السعودية: "ريال",
  الإمارات: "درهم",
  المغرب: "درهم"
};
export default function DataInputScreen({ analysisTypeId, onGenerate, onBack }) {
  const fields = FIELD_CONFIGS[analysisTypeId] || [];
  const analysisType = ANALYSIS_TYPES.find((t) => t.id === analysisTypeId);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (id, value) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    fields.forEach((f) => {
      if (!values[f.id] || values[f.id].trim() === '') {
        newErrors[f.id] = true;
      }
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onGenerate(values);
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack} aria-label="رجوع">
          <ArrowRight size={20} />
        </button>
        <div className="screen-header-text">
          <h2 className="screen-title">بيانات المزرعة</h2>
          <p className="screen-subtitle">{analysisType ? analysisType.label : ''}</p>
        </div>
      </div>

      <form className="data-form" onSubmit={handleSubmit} noValidate>
        <div className="form-card">
          <p className="form-card-hint">أدخل بيانات مزرعتك للحصول على برومبت دقيق ومخصص</p>

          {fields.map((field, index) => (
            <div className="form-group" key={field.id}>
              <label className="form-label" htmlFor={field.id}>
                <span className="form-label-num">{index + 1}</span>
                {field.label}
              </label>
              {field.type === "select" ? (
                  <select
                    id={field.id}
                    className={`form-input${errors[field.id] ? ' form-input-error' : ''}`}
                    value={values[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    dir="rtl"
                  >
                    <option value="">اختر...</option>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={field.id}
                    type="text"
                    className={`form-input${errors[field.id] ? ' form-input-error' : ''}`}
                    placeholder={
                            field.id === "price" || field.id === "costs"
                              ? `مثال: 500 ${currencyMap[values.country] || ""}/طن`
                              : field.placeholder}
                    value={values[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    dir="rtl"
                  />
                )}
              {errors[field.id] && (
                <span className="form-error-msg">هذا الحقل مطلوب</span>
              )}
            </div>
          ))}
        </div>

        <button type="submit" className="btn-primary btn-large btn-generate">
          <Sparkles size={20} />
          <span>توليد البرومبت الزراعي</span>
        </button>
      </form>
    </div>
  );
}
