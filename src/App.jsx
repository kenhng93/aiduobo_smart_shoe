
import React from 'react';

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial', padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h1>爱多步智能科技鞋</h1>
      <p>爱多步智能按摩鞋，在鞋底涌泉穴和足跟底部位放置了生物波芯片，生物波利用频率共振原理，与人体生物电发生和谐共振，平衡人体的生物磁场，生物磁场修复后，人体恢复正负电荷平衡状态，从而提高人体的运动机能、爆发力和平衡力。</p>
      <h2>价格</h2>
      <p>￥398</p>
      <h2>用户评价</h2>
      <ul>
        <li>王先生：穿了一个月，走路轻松多了！</li>
        <li>李女士：按摩效果不错，尤其适合久坐族。</li>
        <li>陈医生：有一定保健作用，推荐给老年人。</li>
      </ul>
      <button style={{ padding: '1rem 2rem', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
        立即购买
      </button>
    </div>
  );
}
