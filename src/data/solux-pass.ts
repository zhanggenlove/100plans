import type { Locale, Product, ProductScreenshot } from '../types/product'

export const soluxImages = '/images/screenshots/solux-pass/'

export function soluxScreenshots(locale: Locale): ProductScreenshot[] {
  const screens = {
    home: { en: 'Home with a vault, quick access and favorites', zh: '首页的保险库、快捷入口与收藏', ja: '保管庫、クイックアクセス、お気に入りのあるホーム画面' },
    detail: { en: 'Login details with a password, timed code and passkey', zh: '登录详情中的密码、动态验证码和通行密钥', ja: 'パスワード、確認コード、パスキーを含むログインの詳細' },
    generator: { en: 'Password generator with adjustable length and character sets', zh: '可调整长度与字符组合的密码生成器', ja: '長さと文字の種類を選べるパスワード生成画面' },
    codes: { en: 'Verification codes and refresh timers', zh: '动态验证码与刷新倒计时', ja: '確認コードと更新までの残り時間' },
    security: { en: 'Security check showing weak and reused passwords', zh: '提示弱密码和重复密码的安全检查', ja: '弱いパスワードや使い回しを知らせるセキュリティチェック' },
    search: { en: 'Search and filter the vault', zh: '搜索与筛选保险库项目', ja: '保管庫の検索と絞り込み' },
    items: { en: 'All items with category filters', zh: '按类别筛选全部项目', ja: 'カテゴリーで絞り込める項目一覧' },
    lock: { en: 'Locked vault waiting for manual unlock', zh: '等待手动解锁的保险库', ja: '手動でロックを解除する画面' },
  }
  return Object.entries(screens).map(([screen, label]) => ({
    type: 'iphone',
    url: soluxImages + locale + '-iphone-' + screen + '.webp',
    alt: 'Solux Pass · ' + label[locale],
  }))
}

export function soluxMacScreenshots(locale: Locale): ProductScreenshot[] {
  const screens = {
    vault: { en: 'Vault sidebar, login list and selected account details', zh: '三栏视图中的保险库、登录列表与账号详情', ja: '保管庫、ログイン一覧、選択したアカウントの詳細を並べた画面' },
    generator: { en: 'Generate a password with a custom length and character set', zh: '在密码生成器中自定义长度和字符组合', ja: '長さと文字の種類を選べるパスワード生成画面' },
    security: { en: 'Security check for weak and reused passwords', zh: '检查弱密码和重复密码', ja: '弱いパスワードや使い回しのチェック' },
  }
  return Object.entries(screens).map(([screen, label]) => ({
    type: 'mac',
    url: soluxImages + locale + '-mac-' + screen + '.webp',
    alt: 'Solux Pass · Mac · ' + label[locale],
  }))
}

export const soluxPass: Product = {
  id: 'solux-pass',
  slug: 'solux-pass',
  name: 'Solux Pass',
  subtitle: {
    en: 'Passwords, passkeys and verification codes',
    zh: '密码、通行密钥与动态验证码',
    ja: 'パスワード、パスキーと確認コード',
  },
  description: {
    en: 'Keep passwords, passkeys and verification codes together on your iPhone or iPad. Open your encrypted vault offline, or sync it across your devices with iCloud.',
    zh: '把密码、通行密钥和动态验证码放进同一个加密保险库。离线也能用，需要时再开启 iCloud 同步，让 iPhone 和 iPad 共享同一份记录。',
    ja: 'パスワード、パスキー、確認コードを一つの保管庫で暗号化。オフラインでも使えます。必要に応じて iCloud を使い、iPhone と iPad の間で同期できます。',
  },
  icon: '/images/apps/solux-pass.png',
  platforms: ['iOS', 'iPadOS'],
  category: { en: 'Utilities', zh: '工具', ja: 'ユーティリティ' },
  status: 'released',
  appStoreUrl: 'https://apps.apple.com/app/id6846628987',
  screenshots: soluxScreenshots('en'),
  features: [
    {
      icon: 'Lock',
      title: { en: 'Sign in without typing', zh: '登录时，少打几个字', ja: '入力せずにログイン' },
      description: {
        en: 'Choose Solux Pass for AutoFill. Pick a login or use a passkey in supported apps and websites. Time-based codes refresh in the vault.',
        zh: '将 Solux Pass 设为自动填充来源，在支持的应用和网站选择账号或使用通行密钥。动态验证码会在库中自动刷新。',
        ja: '自動入力で Solux Pass を選ぶと、対応するアプリやサイトでアカウントやパスキーを選んでサインインできます。確認コードは保管庫で自動更新されます。',
      },
    },
    {
      icon: 'Eye',
      title: { en: 'Retire a reused password', zh: '把重复密码逐个换掉', ja: '使い回しを一つずつ解消' },
      description: {
        en: 'See which logins share a password. Generate a unique replacement, change it on the site and save it back to the right entry.',
        zh: '找出共用同一密码的账号，用生成器创建独立的新密码。在网站改好后，直接更新对应的记录。',
        ja: '同じパスワードを使っているアカウントを確認。新しいパスワードを作り、サイトで変更したら該当の項目に保存できます。',
      },
    },
    {
      icon: 'Cloud',
      title: { en: 'Choose where it lives', zh: '由你决定是否同步', ja: '同期するかは自分で選択' },
      description: {
        en: 'Start with a local vault, no separate account required. If you enable iCloud, Solux Pass encrypts the snapshot on your device before it leaves.',
        zh: '无需另行注册，默认仅在本机使用。选择 iCloud 后，Solux Pass 会先在设备上加密保险库快照，再上传到你的私有数据库。',
        ja: '専用アカウントは不要。初期設定では端末内で使えます。iCloud をオンにすると、保管庫のスナップショットを端末で暗号化してから送信します。',
      },
    },
  ],
  pricing: {
    type: 'freemium',
    items: [{ name: { en: 'Solux Pro', zh: 'Solux Pro', ja: 'Solux Pro' }, price: '$3.99' }],
  },
  meta: {
    requirements: 'iOS 18+ · iPadOS 18+',
    languages: ['English', '简体中文', '日本語', '한국어', 'Deutsch', 'Español', 'Français', 'Italiano', 'हिन्दी', 'Português (Brasil)', 'Русский', 'Tiếng Việt'],
  },
}
