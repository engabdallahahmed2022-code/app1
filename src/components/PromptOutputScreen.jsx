import { useState } from 'react';
import { ArrowRight, Copy, Check, ExternalLink, Sparkles } from 'lucide-react';
import { ANALYSIS_TYPES } from '../promptEngine';

export default function PromptOutputScreen({ prompt, analysisTypeId, onBack, onRestart }) {
  const [copied, setCopied] = useState(false);
  const analysisType = ANALYSIS_TYPES.find((t) => t.id === analysisTypeId);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for environments where clipboard API is unavailable
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSendToAI = () => {
    const encoded = encodeURIComponent(prompt);
    window.open(`https://chat.openai.com/?q=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack} aria-label="رجوع">
          <ArrowRight size={20} />
        </button>
        <div className="screen-header-text">
          <h2 className="screen-title">البرومبت الزراعي</h2>
          <p className="screen-subtitle">{analysisType ? analysisType.label : ''}</p>
        </div>
      </div>

      <div className="output-section">
        <div className="output-badge-row">
          <div className="output-badge">
            <Sparkles size={14} />
            <span>جاهز للاستخدام</span>
          </div>
          <span className="output-char-count">{prompt.length} حرف</span>
        </div>

        <div className="prompt-card">
          <pre className="prompt-text" dir="rtl">{prompt}</pre>
        </div>

        <div className="output-actions">
          <button
            className={`btn-action${copied ? ' btn-action-success' : ''}`}
            onClick={handleCopy}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            <span>{copied ? 'تم النسخ!' : 'نسخ البرومبت'}</span>
          </button>

          <button className="btn-action btn-action-ai" onClick={handleSendToAI}>
            <ExternalLink size={18} />
            <span>إرسال إلى الذكاء الاصطناعي</span>
          </button>
        </div>

        <button className="btn-restart" onClick={onRestart}>
          بدء تحليل جديد
        </button>
      </div>
    </div>
  );
}
