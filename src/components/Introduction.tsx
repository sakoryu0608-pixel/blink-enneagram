import React, { useState } from 'react';

interface IntroductionProps {
  onStart: () => void;
}

const guides = [
  {
    number: 1,
    title: "エニアグラムとは？",
    content: (
      <>
        <p style={{ lineHeight: 1.8, color: '#475569' }}>
          人間の性格を「動機」に基づいて9つのタイプに分類し、自己理解や他者との良好な関係構築、そして人格的な成長を促すことを目的とした性格類型論です。9つの点で構成される幾何学図形をシンボルとして用いるのが特徴で、ビジネスでは人材育成やチームマネジメント、個人の適性分析などに広く活用されています。
        </p>
        <div style={{ marginTop: 16, padding: 16, background: '#eef2ff', borderLeft: '4px solid #6366f1', borderRadius: '0 8px 8px 0' }}>
          <p style={{ fontWeight: 'bold', color: '#4338ca', marginBottom: 8 }}>主な特徴</p>
          <ul style={{ paddingLeft: 20, color: '#4338ca', lineHeight: 2 }}>
            <li><strong>9つのタイプ：</strong>性格を9つの主要なパターンに分類します。</li>
            <li><strong>根源的な動機：</strong>表面的な行動だけでなく、その背景にある無意識的な動機や恐れに焦点を当てます。</li>
            <li><strong>成長とストレスの方向：</strong>診断したタイプは固定されたものではなく、ダイナミックな性格の変化を捉えることができます。</li>
            <li><strong>古代の叡智と現代心理学：</strong>起源は古代にさかのぼり、20世紀に現代的な心理学的アプローチが取り入れられ発展しました。</li>
          </ul>
        </div>
      </>
    ),
  },
  {
    number: 2,
    title: "診断の前に（必ずお読みください）",
    content: (
      <>
        <p style={{ lineHeight: 1.8, color: '#475569' }}>
          質問に回答する際はプライベートでの自然体の状態での場合を考えて回答をしてください。より正確な診断のために、以下の点にご注意ください。
        </p>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
          {[
            { label: '願望で選ばない：', text: '「理想だから／そうなりたいから」ではなく、これまで実際どれくらい起きたかで選んでください。' },
            { label: '役割で選ばない：', text: '役割上の"ねばならない"は外し、普段の自分で答えてください。' },
            { label: '善悪で選ばない：', text: '世間的な基準ではなく、自分の実際のパターンを優先してください。タイプに優劣はありません。' },
            { label: '答える"時期"は直近3〜5年に固定：', text: '過去と現在を混ぜず、最近のあなたで答えてください。' },
            { label: '迷ったら「より多かったほう」：', text: '回答は"頻度"で選びます。悩んだら、過去に多かったほうを選んでください。' },
          ].map((item, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 10 }}>
              <span style={{ color: '#7c3aed', fontWeight: 'bold', marginRight: 8, flexShrink: 0 }}>✓</span>
              <div style={{ color: '#475569', fontSize: 14, lineHeight: 1.7 }}>
                <strong style={{ color: '#6d28d9' }}>{item.label}</strong>{item.text}
              </div>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    number: 3,
    title: "回答の選択肢について",
    content: (
      <>
        <p style={{ lineHeight: 1.8, color: '#475569' }}>
          各質問に対して、以下の4つの選択肢から最も当てはまるものを選んでください。
        </p>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
          {[
            'ほぼいつもそうだった（10回中8〜10回）',
            'わりとそうだった（10回中5〜7回）',
            'たまにはそうだった（10回中2〜4回）',
            'ほとんどなかった（10回中0〜1回）',
          ].map((opt, i) => (
            <li key={i} style={{ padding: '8px 12px', marginBottom: 8, background: '#f1f5f9', borderRadius: 8, color: '#334155' }}>
              {opt}
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16, fontWeight: 600, color: '#64748b', fontSize: 14 }}>
          エニアグラムは"当てはめ"ではなく自己理解と成長のための地図です。落ち着いて、リアルな自分でお答えください。
        </p>
      </>
    ),
  },
];

const Introduction: React.FC<IntroductionProps> = ({ onStart }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < guides.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      onStart();
    }
  };

  const guide = guides[currentStep];
  const isLast = currentStep === guides.length - 1;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 'bold', background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>
          BLINK式エニアグラム診断
        </h1>
        <p style={{ color: '#64748b', fontSize: 14 }}>あなたの本質的な性格タイプを発見しましょう</p>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
        {guides.map((_, i) => (
          <div key={i} style={{
            width: i === currentStep ? 24 : 8,
            height: 8,
            borderRadius: 4,
            background: i === currentStep ? '#6366f1' : i < currentStep ? '#a5b4fc' : '#e2e8f0',
            transition: 'all 0.3s',
          }} />
        ))}
      </div>

      {/* Card */}
      <div style={{ background: 'white', borderRadius: 16, padding: 32, boxShadow: '0 4px 24px rgba(99,102,241,0.1)', border: '1px solid #e2e8f0', marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 'bold', color: '#4338ca', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{
            background: '#6366f1',
            color: 'white',
            borderRadius: '50%',
            width: 32,
            height: 32,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            flexShrink: 0,
          }}>
            {guide.number}
          </span>
          {guide.title}
        </h2>
        {guide.content}
      </div>

      {/* Button */}
      <div style={{ textAlign: 'center' }}>
        <button
          onClick={handleNext}
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            color: 'white',
            border: 'none',
            borderRadius: 50,
            padding: '16px 48px',
            fontSize: 18,
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.transform = 'scale(1.05)';
            (e.target as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(99,102,241,0.5)';
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.transform = 'scale(1)';
            (e.target as HTMLButtonElement).style.boxShadow = '0 4px 16px rgba(99,102,241,0.4)';
          }}
        >
          {isLast ? '診断をスタートする' : '次へ →'}
        </button>
      </div>
    </div>
  );
};

export default Introduction;
