import React, { useState } from 'react';

interface IntroductionProps {
  onStart: (name: string) => void;
}

const guides = [
  {
    number: 1,
    title: "エニアグラムとは？",
    content: (
      <>
        <p style={{ lineHeight: 1.8, color: '#475569' }}>
          エニアグラムを最短で要約すると「9つの性格タイプ論」です。
        </p>
        <p style={{ lineHeight: 1.8, color: '#475569', marginTop: 12 }}>
          人間が生まれつき持っている気質を9つのタイプに分類し、それぞれのタイプがどのような無意識の「動機」や「恐れ」で動いているのか、そしてどうすれば限界を超えて本当の自分らしく成長できるのかを論理的に示した「こころの地図」です。
        </p>
        <p style={{ lineHeight: 1.8, color: '#475569', marginTop: 12 }}>
          近年、MBTIをはじめとする性格診断が大きなブームとなっていますが、その中でいま、心理学やビジネスの最前線で世界的に最も信頼され、深い変容をもたらすとして注目されているのが「エニアグラム」です。
        </p>
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <a
            href="https://enneagram9.my.canva.site/9sins/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
              color: 'white',
              fontWeight: 'bold',
              fontSize: 15,
              padding: '12px 32px',
              borderRadius: 50,
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(236,72,153,0.4)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            さらに詳しい説明はこちらから！
          </a>
        </div>
      </>
    ),
  },
  {
    number: 2,
    title: "診断前の注意事項",
    content: (
      <>
        <p style={{ lineHeight: 1.8, color: '#475569', fontWeight: 'bold', fontSize: 16 }}>
          エニアグラムしっかり性格診断（全63問）
        </p>
        <p style={{ lineHeight: 1.8, color: '#475569', marginTop: 8, fontWeight: 'bold' }}>
          【診断前の注意事項】
        </p>
        <p style={{ lineHeight: 1.8, color: '#475569', marginTop: 4, fontSize: 14 }}>
          本診断は、あなたの性格の基本タイプを正確に特定するための本格的な診断テストです。より精度の高い結果を得るために、以下の注意事項を確認してから答えてみてください。
        </p>

        {/* 1. 回答時の「視点」について */}
        <div style={{ marginTop: 20 }}>
          <p style={{ fontWeight: 'bold', color: '#4338ca', fontSize: 15, marginBottom: 8 }}>
            1. 回答時の「視点」について（ありのままの自分で答える）
          </p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              {
                label: '「過去の自分」として答えてください',
                text: '願望が含まれがちな現在ではなく、「これまでの人生の大半において、ほとんどの場合そうであった」という過去の視点（おおむね20代前半頃からこれまでの全体）で答えるのが最も正確です。時期によって性格が違うと感じる場合や、昔と大きく変わった自覚がある方のみ、変化する前の「ある一定の時期」に固定して答えてください。',
              },
              {
                label: '理想や願望で答えない',
                text: '「好きだから」「そうありたい」といった理想の姿ではなく、ありのままの事実で回答してください。',
              },
              {
                label: '役割や義務で答えない',
                text: '「こうでなければならない」「親や社会から期待されている」「社長だから」といった、役割としての自分と、本当の自分を混同しないようにしてください。',
              },
            ].map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ color: '#7c3aed', fontWeight: 'bold', marginRight: 8, flexShrink: 0 }}>•</span>
                <div style={{ color: '#475569', fontSize: 14, lineHeight: 1.7 }}>
                  <strong style={{ color: '#6d28d9' }}>{item.label}</strong>
                  <br />{item.text}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. 4択問題に答える際のコツと注意点 */}
        <div style={{ marginTop: 20 }}>
          <p style={{ fontWeight: 'bold', color: '#4338ca', fontSize: 15, marginBottom: 8 }}>
            2. 4択問題に答える際のコツと注意点
          </p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              {
                label: '直感と「一般的な傾向」を大切にする',
                text: '深く考えすぎたり、極端な例外状況を想像して理屈をこねたりしないでください。1問1問を厳密に答えるというよりも、全63問を通じて「全体的な自分の傾向」をつかむためのものです。もし数問の選択を間違えた（実際の自分とは異なる回答をしてしまった）としても、テストの全体的な結果が大きく損なわれることはありません。直感を信じて気楽に選んでください。',
              },
              {
                label: '選び方のコツ（迷ったときの進め方）',
                text: '今回は4択です。もし選択肢で迷ったり、答えにくいと感じたりしても、少しでも自分に近いと感じるものを1つ選んで進めてください。特定のキーワードだけに強く惹かれたり、拒否反応を起こしたりして振り回されないように注意してください。',
              },
              {
                label: '優劣や善悪はありません',
                text: 'どれが「正しいか・間違いか」「良いか・悪いか」を判断するテストではありません。エニアグラムのタイプに優劣は一切なく、どのタイプにも特有の素晴らしい長所と、陥りやすい短所があります。気にせずに気楽に答えてください。',
              },
            ].map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ color: '#7c3aed', fontWeight: 'bold', marginRight: 8, flexShrink: 0 }}>•</span>
                <div style={{ color: '#475569', fontSize: 14, lineHeight: 1.7 }}>
                  <strong style={{ color: '#6d28d9' }}>{item.label}</strong>
                  <br />{item.text}
                </div>
              </li>
            ))}
          </ul>
        </div>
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
  const [userName, setUserName] = useState('');

  const handleNext = () => {
    if (currentStep < guides.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      onStart(userName || '名無し');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
    }
  };

  const guide = guides[currentStep];
  const isLast = currentStep === guides.length - 1;
  const isFirst = currentStep === 0;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      {/* ロゴ（ステップ1のみ表示） */}
      {isFirst && (
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt="BLINK式エニアグラム診断（しっかりver）"
            style={{ maxWidth: 640, width: '100%', height: 'auto' }}
          />
        </div>
      )}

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

      {/* 名前入力（最後のステップのみ） */}
      {isLast && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 4px 24px rgba(99,102,241,0.1)', border: '1px solid #e2e8f0', marginBottom: 24, textAlign: 'center' }}>
          <label style={{ fontWeight: 'bold', color: '#4338ca', fontSize: 16, display: 'block', marginBottom: 12 }}>
            お名前を入力してください
          </label>
          <input
            type="text"
            value={userName}
            onChange={e => setUserName(e.target.value)}
            placeholder="例：田中太郎"
            style={{
              width: '100%',
              maxWidth: 300,
              padding: '12px 16px',
              fontSize: 16,
              border: '2px solid #e2e8f0',
              borderRadius: 10,
              outline: 'none',
              textAlign: 'center',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => (e.currentTarget.style.borderColor = '#6366f1')}
            onBlur={e => (e.currentTarget.style.borderColor = '#e2e8f0')}
          />
          <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>
            ※ 結果画面のスクリーンショットに表示されます
          </p>
        </div>
      )}

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        {!isFirst && (
          <button
            onClick={handleBack}
            style={{
              background: '#f1f5f9',
              color: '#475569',
              border: 'none',
              borderRadius: 50,
              padding: '14px 32px',
              fontSize: 16,
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#e2e8f0')}
            onMouseLeave={e => (e.currentTarget.style.background = '#f1f5f9')}
          >
            ← 1つ前に戻る
          </button>
        )}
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
