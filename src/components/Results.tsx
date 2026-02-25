import React, { useMemo } from 'react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend
} from 'recharts';
import { Scores } from '../types';
import { ENNEAGRAM_TYPES } from '../constants';

const RESULT_URLS: { [key: number]: string } = {
  1: "https://enneagram9.my.canva.site/9sins/type1",
  2: "https://enneagram9.my.canva.site/9sins/type2",
  3: "https://enneagram9.my.canva.site/9sins/type3",
  4: "https://enneagram9.my.canva.site/9sins/type4",
  5: "https://enneagram9.my.canva.site/9sins/type5",
  6: "https://enneagram9.my.canva.site/9sins/type6",
  7: "https://enneagram9.my.canva.site/9sins/type7",
  8: "https://enneagram9.my.canva.site/9sins/type8",
  9: "https://enneagram9.my.canva.site/9sins/type9",
};

interface ResultsProps {
  scores: Scores;
  onRestart: () => void;
}

const CustomAngleAxisTick = (props: any) => {
  const { x, y, textAnchor, payload } = props;
  const [typeId, ...typeNameParts] = payload.value.split(' ');
  const typeName = typeNameParts.join(' ');
  return (
    <text x={x} y={y} textAnchor={textAnchor} dominantBaseline="central" fill="#475569" fontSize={12}>
      <tspan x={x} dy="-0.6em" fontWeight="bold">{typeId}</tspan>
      <tspan x={x} dy="1.2em">{typeName}</tspan>
    </text>
  );
};

const TYPE_COLORS: { [key: number]: string } = {
  1: '#6366f1', 2: '#ec4899', 3: '#f59e0b', 4: '#8b5cf6',
  5: '#06b6d4', 6: '#10b981', 7: '#f97316', 8: '#ef4444', 9: '#84cc16',
};

const TypeCharacter: React.FC<{ typeId: number }> = ({ typeId }) => {
  const color = TYPE_COLORS[typeId] || '#6366f1';
  const svgProps = {
    width: 120, height: 120, viewBox: "0 0 100 100",
    fill: color, style: { filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' }
  };
  const characters: { [key: number]: React.ReactNode } = {
    1: <svg {...svgProps}><rect x="25" y="20" width="50" height="60" rx="5" stroke="white" strokeWidth="2" fillOpacity="0.9" /><circle cx="38" cy="35" r="4" fill="white" /><circle cx="62" cy="35" r="4" fill="white" /><rect x="35" y="55" width="30" height="5" rx="2" fill="white" /><path d="M30 80 L35 90 M70 80 L65 90" stroke="white" strokeWidth="2" /><path d="M25 40 L15 50 M75 40 L85 50" stroke="white" strokeWidth="2" /></svg>,
    2: <svg {...svgProps}><circle cx="50" cy="50" r="30" fillOpacity="0.9" /><path d="M50 35 C 40 25, 25 35, 50 60 C 75 35, 60 25, 50 35 Z" fill="white" /><circle cx="42" cy="48" r="3" fill={color} /><circle cx="58" cy="48" r="3" fill={color} /></svg>,
    3: <svg {...svgProps}><path d="M50 10 L61 35 L88 35 L68 53 L76 78 L50 63 L24 78 L32 53 L12 35 L39 35 Z" stroke="white" strokeWidth="2" fillOpacity="0.9" /><circle cx="50" cy="50" r="10" fill="white" /></svg>,
    4: <svg {...svgProps}><path d="M50 10 C 90 10, 90 90, 50 90 C 10 90, 10 10, 50 10 Z" fillOpacity="0.9" /><circle cx="35" cy="35" r="8" fill="#FF6B6B" /><circle cx="65" cy="35" r="8" fill="#4ECDC4" /><circle cx="50" cy="65" r="8" fill="#FFE66D" /></svg>,
    5: <svg {...svgProps}><path d="M50 15 C 35 15, 25 30, 25 45 C 25 65, 45 70, 50 85 C 55 70, 75 65, 75 45 C 75 30, 65 15, 50 15 Z" fillOpacity="0.9" /><rect x="40" y="80" width="20" height="5" fill="white" /><path d="M45 50 L 55 50 M 50 45 L 50 55" stroke="white" strokeWidth="2.5" /></svg>,
    6: <svg {...svgProps}><path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fillOpacity="0.9" /><path d="M50 20 L80 40 L80 60 L50 80 L20 60 L20 40 Z" stroke="white" strokeWidth="2" fill="none" /></svg>,
    7: <svg {...svgProps}><circle cx="50" cy="60" r="25" fillOpacity="0.9" /><path d="M30 15 L 35 25 M 70 15 L 65 25 M 50 5 L 50 20" stroke={color} strokeWidth="2" /><circle cx="42" cy="58" r="3" fill="white" /><circle cx="58" cy="58" r="3" fill="white" /></svg>,
    8: <svg {...svgProps}><path d="M30 80 L 30 50 C 30 30, 50 30, 50 40 L 70 40 C 80 40, 80 50, 70 50 L 70 80 Z" stroke="white" strokeWidth="2" fillOpacity="0.9" /><rect x="30" y="20" width="10" height="20" rx="3" /><rect x="45" y="20" width="10" height="20" rx="3" /><rect x="60" y="20" width="10" height="20" rx="3" /></svg>,
    9: <svg {...svgProps}><path d="M20 70 C 5 70, 5 50, 25 50 C 30 30, 70 30, 75 50 C 95 50, 95 70, 80 70 Z" fillOpacity="0.9" /><circle cx="35" cy="60" r="3" fill="white" /><circle cx="65" cy="60" r="3" fill="white" /></svg>,
  };
  return <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>{characters[typeId] || null}</div>;
};

const Results: React.FC<ResultsProps> = ({ scores, onRestart }) => {
  const chartData = useMemo(() =>
    ENNEAGRAM_TYPES.map(type => ({
      subject: `T${type.id} ${type.name}`,
      score: scores[`type${type.id}`] || 0,
      fullMark: 28,
    })), [scores]);

  const primaryType = useMemo(() => {
    if (Object.keys(scores).length === 0) return null;
    const primaryKey = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    const typeIdNum = parseInt(primaryKey.replace('type', ''));
    return ENNEAGRAM_TYPES.find(t => t.id === typeIdNum);
  }, [scores]);

  if (!primaryType) {
    return (
      <div style={{ textAlign: 'center', padding: 32 }}>
        <p style={{ color: '#ef4444' }}>エラー: 診断結果を判定できませんでした。</p>
        <button onClick={onRestart} style={{ marginTop: 16, background: '#6366f1', color: 'white', border: 'none', borderRadius: 50, padding: '12px 32px', cursor: 'pointer', fontWeight: 'bold' }}>
          もう一度診断する
        </button>
      </div>
    );
  }

  const color = TYPE_COLORS[primaryType.id];

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      {/* Result header */}
      <div style={{
        background: `linear-gradient(135deg, ${color}, #4f46e5)`,
        borderRadius: 20,
        padding: 32,
        textAlign: 'center',
        color: 'white',
        marginBottom: 24,
        boxShadow: `0 8px 32px ${color}40`,
      }}>
        <h2 style={{ fontSize: 20, fontWeight: 'bold', opacity: 0.9 }}>あなたの診断結果</h2>
        <TypeCharacter typeId={primaryType.id} />
        <p style={{ fontSize: 32, fontWeight: 'bold', margin: '8px 0 4px' }}>
          タイプ {primaryType.id}: {primaryType.name}
        </p>
        <p style={{ opacity: 0.8, fontSize: 16 }}>（{primaryType.keywords}）</p>
      </div>

      {/* Radar chart */}
      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 24px rgba(99,102,241,0.1)', border: '1px solid #e2e8f0', marginBottom: 24 }}>
        <h3 style={{ fontSize: 20, fontWeight: 'bold', color: '#1e293b', textAlign: 'center', marginBottom: 16 }}>
          性格スコアバランス
        </h3>
        <div style={{ width: '100%', height: 420 }}>
          <ResponsiveContainer>
            <RadarChart cx="50%" cy="50%" outerRadius="48%" data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={<CustomAngleAxisTick />} />
              <PolarRadiusAxis angle={30} domain={[0, 28]} tick={{ fill: 'transparent' }} />
              <Radar name="あなたのスコア" dataKey="score" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.6} />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: 10 }} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
        <a
          href={RESULT_URLS[primaryType.id]}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            width: '100%',
            maxWidth: 360,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
            color: 'white',
            fontWeight: 'bold',
            fontSize: 18,
            padding: '16px 32px',
            borderRadius: 50,
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(236,72,153,0.4)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          詳しい診断結果を見る →
        </a>
        <button
          onClick={onRestart}
          style={{
            width: '100%',
            maxWidth: 360,
            background: '#f1f5f9',
            color: '#475569',
            border: 'none',
            fontWeight: 'bold',
            fontSize: 16,
            padding: '14px 32px',
            borderRadius: 50,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#e2e8f0')}
          onMouseLeave={e => (e.currentTarget.style.background = '#f1f5f9')}
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
};

export default Results;
