const MOODS = {
  happy:   { emoji: '😊', label: 'Happy',   color: '#f9c74f' },
  sad:     { emoji: '😢', label: 'Sad',     color: '#577590' },
  anxious: { emoji: '😰', label: 'Anxious', color: '#f4845f' },
  angry:   { emoji: '😠', label: 'Angry',   color: '#e63946' },
  calm:    { emoji: '😌', label: 'Calm',    color: '#43aa8b' },
  excited: { emoji: '🤩', label: 'Excited', color: '#f77f00' },
  neutral: { emoji: '😐', label: 'Neutral', color: '#adb5bd' },
};

export const MOOD_OPTIONS = Object.entries(MOODS).map(([value, data]) => ({ value, ...data }));

export default function MoodBadge({ mood, size = 'sm' }) {
  const data = MOODS[mood] || MOODS.neutral;
  const padding = size === 'lg' ? '8px 16px' : '4px 10px';
  const fontSize = size === 'lg' ? '14px' : '12px';

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: `${data.color}22`,
      color: data.color,
      border: `1px solid ${data.color}44`,
      borderRadius: 100,
      padding, fontSize, fontWeight: 600,
    }}>
      {data.emoji} {data.label}
    </span>
  );
}
