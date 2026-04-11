import React, { useMemo } from 'react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList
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

// タイプの表示情報
const TYPE_DISPLAY: { [key: number]: { subtitle: string; roleName: string } } = {
  1: { subtitle: "理想の世界を追求する", roleName: "【高潔と憤怒】の リフォーマー" },
  2: { subtitle: "無償の愛で寄り添う", roleName: "【慈愛と傲慢】の ミニスター" },
  3: { subtitle: "成功で人々を魅了する", roleName: "【卓越と欺瞞】の アチーバー" },
  4: { subtitle: "唯一の個性から無二を創る", roleName: "【孤高と嫉妬】の クリエイター" },
  5: { subtitle: "世界の真理を解き明かす", roleName: "【明晰と強欲】の アナリスト" },
  6: { subtitle: "勇気と絆で危機を察知する", roleName: "【信頼と恐怖】の ガーディアン" },
  7: { subtitle: "自由な発想で可能性を創る", roleName: "【熱狂と暴食】の エンターテイナー" },
  8: { subtitle: "勇敢に挑戦し自立を果たす", roleName: "【不屈と欲望】の アントレプレナー" },
  9: { subtitle: "深い受容で調和を保つ", roleName: "【安息と怠惰】の ピースメーカー" },
};

interface ResultsProps {
  scores: Scores;
  onRestart: () => void;
  userName: string;
}

// レーダーチャートのカスタムラベル（T1 リフォーマー形式）
const CustomAngleAxisTick = (props: any) => {
  const { x, y, textAnchor, payload } = props;
  const [typeId, ...typeNameParts] = payload.value.split(' ');
  const typeName = typeNameParts.join(' ');
  return (
    <text x={x} y={y} textAnchor={textAnchor} dominantBaseline="central" fill="#475569" fontSize={11}>
      <tspan x={x} dy="-0.6em" fontWeight="bold">{typeId}</tspan>
      <tspan x={x} dy="1.2em">{typeName}</tspan>
    </text>
  );
};

// レーダーチャートのスコアラベル（常時表示）
const CustomRadarLabel = (props: any) => {
  const { x, y, value } = props;
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="#4f46e5" fontSize={13} fontWeight="bold">
      {value}
    </text>
  );
};

const TYPE_COLORS: { [key: number]: string } = {
  1: '#6366f1', 2: '#ec4899', 3: '#f59e0b', 4: '#8b5cf6',
  5: '#06b6d4', 6: '#10b981', 7: '#f97316', 8: '#ef4444', 9: '#84cc16',
};

const Results: React.FC<ResultsProps> = ({ scores, onRestart, userName }) => {
  // レーダーチャート用データ
  const chartData = useMemo(() =>
    ENNEAGRAM_TYPES.map(type => ({
      subject: `T${type.id} ${type.name}`,
      score: scores[`type${type.id}`] || 0,
      fullMark: 28,
    })), [scores]);

  // 棒グラフ用データ（スコア降順）
  const barData = useMemo(() =>
    ENNEAGRAM_TYPES.map(type => ({
      name: `T${type.id} ${type.name}`,
      score: scores[`type${type.id}`] || 0,
      typeId: type.id,
    })).sort((a, b) => b.score - a.score), [scores]);

  // 最高スコアのタイプ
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
  const display = TYPE_DISPLAY[primaryType.id];

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      {/* 結果ヘッダー */}
      <div style={{
        background: `linear-gradient(135deg, ${color}, #4f46e5)`,
        borderRadius: 20,
        padding: 32,
        textAlign: 'center',
        color: 'white',
        marginBottom: 24,
        boxShadow: `0 8px 32px ${color}40`,
      }}>
        <h2 style={{ fontSize: 20, fontWeight: 'bold', opacity: 0.9 }}>
          {userName}さんの診断結果
        </h2>
        <p style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>
          BLINK式エニアグラム診断（しっかりver）
        </p>
        <div style={{ marginTop: 20 }}>
          <p style={{ fontSize: 16, opacity: 0.85 }}>★タイプ{primaryType.id}★</p>
          <p style={{ fontSize: 15, opacity: 0.9, marginTop: 4 }}>{display.subtitle}</p>
          <p style={{ fontSize: 28, fontWeight: 'bold', margin: '8px 0' }}>
            {display.roleName}
          </p>
        </div>
      </div>

      {/* レーダーチャート */}
      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 24px rgba(99,102,241,0.1)', border: '1px solid #e2e8f0', marginBottom: 24 }}>
        <h3 style={{ fontSize: 20, fontWeight: 'bold', color: '#1e293b', textAlign: 'center', marginBottom: 16 }}>
          {userName}さんのスコアバランス
        </h3>
        <div style={{ width: '100%', height: 420 }}>
          <ResponsiveContainer>
            <RadarChart cx="50%" cy="50%" outerRadius="42%" data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={<CustomAngleAxisTick />} />
              <PolarRadiusAxis angle={30} domain={[0, 28]} tick={{ fill: 'transparent' }} />
              <Radar
                name={`${userName}さんのスコア`}
                dataKey="score"
                stroke="#4f46e5"
                fill="#6366f1"
                fillOpacity={0.6}
                label={<CustomRadarLabel />}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 棒グラフ */}
      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 24px rgba(99,102,241,0.1)', border: '1px solid #e2e8f0', marginBottom: 24 }}>
        <h3 style={{ fontSize: 20, fontWeight: 'bold', color: '#1e293b', textAlign: 'center', marginBottom: 16 }}>
          スコアランキング
        </h3>
        <div style={{ width: '100%', height: 380 }}>
          <ResponsiveContainer>
            <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 40, left: 80, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 28]} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0', borderRadius: 10 }} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {barData.map((entry) => (
                  <Cell key={entry.typeId} fill={TYPE_COLORS[entry.typeId]} />
                ))}
                <LabelList dataKey="score" position="right" style={{ fill: '#475569', fontWeight: 'bold', fontSize: 13 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ボタン */}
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
          TOPへ戻る（もう一度診断する）
        </button>
      </div>
    </div>
  );
};

export default Results;
