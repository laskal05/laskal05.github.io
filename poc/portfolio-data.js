// 共通ポートフォリオリソース（本番サイトへそのまま流用可能な構造化データ）
window.PORTFOLIO_DATA = {
  brand: {
    name: 'L;IT',
    subtitle: 'System & Mobile App Studio',
    tagline: '課題に寄り添い、確かな技術で形にする。',
    description:
      'iOSアプリ開発（Flutter）、Webサービス・業務システム開発（Next.js / TypeScript）、クラウドインフラ構築まで。設計から開発・公開後のデータ分析・運用改善まで一貫して丁寧に対応いたします。',
    stats: [
      { value: '4+', label: 'iOSアプリ開発・運用' },
      { value: '8+', label: 'Web・業務システム実績' },
      { value: '100%', label: 'テスト・CI/CD自動化' },
    ],
  },
  projects: [
    {
      id: 'daytrack',
      category: 'app',
      categoryLabel: 'iOS App',
      status: 'App Store 公開中',
      title: 'でいとらっく（DayTrack）',
      summary: 'AI入力支援とグラフで日々の収支を10秒記録・振り返るiPhoneアプリ。',
      detail:
        '日々の収支をカレンダーとグラフでわかりやすく記録・振り返りできるiPhoneアプリ。オンデバイスAIによる分析支援、Xシェアカード自動生成、アプリ内課金（RevenueCat）、GA4テレメトリまで一貫して開発・運用しています。',
      tags: ['Flutter', 'iOS', 'On-Device AI', 'RevenueCat'],
      logo: '../public/img/logo_daytrack.png',
      video: './assets/daytrack_demo.mp4',
      featured: true,
    },
    {
      id: 'naiyooo',
      category: 'web',
      categoryLabel: 'Web Service',
      status: '公開中・継続運用',
      title: '内容証明オンライン',
      summary: '内容証明郵便の作成をオンラインで完結できるWebサービス。',
      detail:
        '内容証明郵便の作成をオンラインで分かりやすく完結できるWebサービス。UI/UX改善、自動テスト整備、Cloud BuildによるCI/CD高速化、セキュリティ強化など品質と安定運用を支えています。',
      tags: ['Next.js', 'TypeScript', 'Cloud Run', 'CI/CD'],
      logo: '../public/img/logo_naiyoo.webp',
      featured: true,
    },
    {
      id: 'fsk',
      category: 'web',
      categoryLabel: 'Corporate Site',
      status: '刷新開発中',
      title: '有限会社FSK ホームページ',
      summary: '精密板金メーカー様のコーポレートサイト刷新プロジェクト。',
      detail:
        '精密板金から板金加工・組み立てまで社内一貫生産を行う製造業様のホームページ。加工スペックや強みが取引先に一目で伝わる4ページ構成・最新Next.js基盤への刷新を進めています。',
      tags: ['Next.js', 'SEO', 'Responsive'],
      logo: '../public/img/logo_fsk0303.png',
      featured: false,
    },
    {
      id: 'sio-pepper',
      category: 'web',
      categoryLabel: 'Enterprise Web',
      status: '本番稼働中',
      title: '製造業向け 業務Webアプリ開発',
      summary: '図面・製品マスタ・在庫を一元管理する社内向けWebアプリ。',
      detail:
        '製品マスタ・図面管理・在庫管理を一元化する業務Webアプリケーションの機能追加とUI改善を担当。現場の入力負担を減らす項目見直しや検索・並び替え改善を本番環境へ継続反映しています。',
      tags: ['Next.js', '業務効率化', 'DB設計'],
      icon: '🗂️',
      featured: false,
    },
    {
      id: 'sio-hubspot',
      category: 'web',
      categoryLabel: 'Data Migration',
      status: '進行中',
      title: 'CRMデータ移行・統合支援',
      summary: '業務を止めずに進める顧客データの安全なシステム移行。',
      detail:
        '既存顧客管理システムから新しいCRM（HubSpot）へのデータ移行・整合性検証を担当。不整合データの抽出と段階的な移行手順の設計により、業務を止めない安全な切り替えを推進しています。',
      tags: ['HubSpot', 'データ整合性', '移行設計'],
      icon: '🔄',
      featured: false,
    },
    {
      id: 'tsuminaoshi',
      category: 'app',
      categoryLabel: 'iOS App',
      status: 'App Store 公開中',
      title: 'つみなおし',
      summary: '固定費と積立投資の流れを見える化する家計管理アプリ。',
      detail:
        '毎月の収入から固定費・クレジットカード・積立投資への資金の流れをツリー図で見える化し、家計の見直しと将来の資産形成をサポートするiPhoneアプリです。',
      tags: ['Flutter', 'iOS', '資産可視化'],
      logo: '../public/img/logo_tsuminaoshi.png',
      featured: false,
    },
    {
      id: 'lipid-balancer',
      category: 'app',
      categoryLabel: 'iOS App',
      status: '公開準備中',
      title: '脂質バランサー',
      summary: '外食にも対応した、端末完結型の脂質・健康管理アプリ。',
      detail:
        '外食チェーンのメニューにも対応し、日々の脂質量を手軽に記録・管理できる端末完結型の健康サポートアプリ。個人情報が外部に送信されない安心設計でリリース準備を進めています。',
      tags: ['Flutter', 'SQLite', 'Privacy-First'],
      logo: '../public/img/logo_lipid_balancer.png',
      featured: false,
    },
    {
      id: 'any-roulette',
      category: 'app',
      categoryLabel: 'iOS App',
      status: 'App Store 公開中',
      title: 'Any Roulette',
      summary: '迷いを楽しく決めるルーレット＆食品ストック管理アプリ。',
      detail:
        '食事や予定などの迷いを楽しく決められるカスタムルーレットアプリ。一括登録・共有機能に加え、食品のバーコード読み取りによるストック管理機能も備えています。',
      tags: ['Flutter', 'Barcode', 'iOS'],
      logo: '../public/img/logo_any_roulette.png',
      featured: false,
    },
  ],
  process: [
    {
      step: '01',
      title: '課題の整理とご提案',
      desc: '現場の業務フローやユーザー課題をヒアリングし、最小コストで最大効果が出る設計をご提案します。',
    },
    {
      step: '02',
      title: '堅実な実装と自動テスト',
      desc: '単体テスト・E2Eテスト・CI/CDを前提に組み込み、後から壊れにくい保守性の高いコードで形にします。',
    },
    {
      step: '03',
      title: '公開後の実測と継続改善',
      desc: 'GA4や検索データの実測値をもとにボトルネックを特定し、リリース後も成果が伸びるよう伴走します。',
    },
  ],
};
