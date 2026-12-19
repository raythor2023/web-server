import { SITE, withBase } from './site';

export type PinchpicLocale = 'zh-Hans' | 'en';
export type PinchpicSection = 'privacy' | 'support';

export function pinchpicPath(section: PinchpicSection, locale: PinchpicLocale): string {
  const prefix = locale === 'en' ? '/en' : '';
  return withBase(`${prefix}/${section}/pinchpic/`);
}

const shared = {
  email: SITE.supportEmail,
  adDisclosureUrl: 'https://developers.google.com/admob/ios/privacy/data-disclosure',
};

export const pinchpicContent = {
  'zh-Hans': {
    lang: 'zh-Hans',
    language: '简体中文',
    alternateLanguage: 'English',
    skip: '跳到正文',
    nav: { privacy: '隐私政策', support: '支持', language: '语言' },
    privacy: {
      title: '隐私政策',
      summary: '本政策说明 捏个图 Pinchpic 在提供图片变形、液化精修、光影色调与动效视频创作功能时如何处理信息，以及你可以如何管理相关数据与隐私偏好。',
      effective: '生效日期：2026 年 12 月 19 日',
      contents: '本页内容',
      sections: [
        {
          id: 'operator',
          title: '运营者及适用范围',
          body: '捏个图 Pinchpic（以下简称“本应用”）由独立开发者 Raythor 提供。本政策适用于 Pinchpic iOS 应用及本网站的 Pinchpic 官方页面，说明我们处理信息的方式。如你对隐私有任何疑问，可通过本页末尾列出的邮箱联系我们。',
        },
        {
          id: 'information',
          title: '本地创作素材处理',
          body: '当你导入照片、使用相机拍摄、进行 Metal GPU 变形与液化、启用 Apple Vision 智能防歪锁景或导出 PNG、JPEG、GIF 与 MP4 作品时，所有图像解码、人像分割、渲染与视频编码均 100% 在你的 iPhone 设备本地完成。本应用不设任何云端图床或开发者自建服务器，不会上传、备份或访问你的照片、草稿或导出作品，也无需注册账号。',
        },
        {
          id: 'permissions',
          title: '设备权限说明',
          body: '通过系统“照片”选择器导入图片时，应用仅获取你主动选取的单张图片，无需读取你的整个相册；将作品保存到相册时，应用会请求“仅添加照片”权限。相机权限仅在你主动点击拍照导入时使用。剪贴板读取仅在你点击粘贴按钮时触发。你可以在 iOS“设置 → 捏个图 Pinchpic”中随时管理或撤销权限；拒绝某项权限仅影响对应功能，不影响其他创作体验。',
        },
        {
          id: 'storage',
          title: '本地草稿与保留期限',
          body: '你在应用内保存的编辑草稿、缩略图、语言/主题偏好与每日免费 Pro 体验次数记录均保存在你的设备本地应用沙盒中。你可以在草稿列表中删除单条草稿，或通过卸载应用移除全部本地数据。“设置 → 清理临时导出缓存”仅清理导出过程产生的临时文件，不会删除你的草稿，也不会重置今日的 Pro 体验记录。开发者无法直接查看或访问保存在你设备上的任何本地内容。',
        },
        {
          id: 'purchases',
          title: '应用内购买与订阅结算',
          body: '捏个图 Pinchpic Pro 提供月度订阅与终身买断两种方案，所有购买、续订、恢复购买及退款均通过 Apple App Store（StoreKit 2）安全处理。开发者不会获取或存储你的银行卡号、支付密码或账单地址，仅接收 Apple 提供的匿名交易验证状态以解锁 Pro 权益。如你已开通月度订阅并升级终身买断，购买终身版不会自动取消原有月度订阅，请前往 Apple 订阅设置关闭自动续费，取消月卡不影响终身权益。',
        },
        {
          id: 'ads',
          title: '广告及第三方处理（仅免费版）',
          body: '中国大陆用户每天可直接免费体验指定 Pro 功能 3 次，不展示开屏广告或激励广告。地区以 App Store 店面为准，无法获取时使用设备地区。其他地区的免费版在首次启动、后续冷启动或从后台返回前台时可能会展示 Google AdMob 开屏广告；此外，免费用户每天（按设备本地日期重置）最多可主动选择并完整观看 3 次激励广告来免费体验指定 Pro 功能，仅在收到奖励回调后解锁并扣除 1 次，若无可用广告、加载失败或提前关闭则不解锁且不扣次数。月度订阅在有效期内免广告，终身买断永久免广告。展示广告时，Google Mobile Ads SDK 可能依据设备设置与适用地区处理 IP 地址、设备标识符（如 IDFA，仅在你允许 App 追踪后）、粗略位置、广告展示与互动信息，以及诊断和性能数据。广告服务绝不会接收你导入的照片、相机画面、草稿或编辑内容。如遇到不当广告，可随时在应用内“设置 → 举报不当广告”向我们反馈。有关 Google 的数据处理详情，请参阅下方链接。',
        },
        {
          id: 'sharing',
          title: '主动导出与第三方分享',
          body: '只有当你主动保存至“照片”或通过 iOS 系统分享面板发送到微信、小红书、抖音、Instagram 等外部应用时，导出的图片或视频才会交给你选择的目标应用处理。第三方应用依据其各自隐私政策处理内容。删除应用内草稿不会删除你已导出到系统相册的副本。',
        },
        {
          id: 'security',
          title: '数据安全',
          body: '本应用依托 iOS 系统权限隔离、应用沙盒机制以及纯本地 GPU 运算管线保护你的创作隐私。请妥善保管你的设备及系统备份。任何存储或网络传输方式均无法保证绝对安全。',
        },
        {
          id: 'children',
          title: '未成年人保护',
          body: '本应用不以主动收集未成年人个人信息为目的，不要求注册账号。未满法定年龄的未成年人应在监护人指导下使用本应用及进行应用内购买。',
        },
        {
          id: 'choices',
          title: '你的权利与选择',
          body: '你可以随时在 iOS“设置 → 隐私与安全性 → 跟踪”中管理 App 追踪授权，并在系统“设置”中管理照片与相机权限。在欧洲经济区、英国等适用地区，当需要提供广告隐私选项时，应用“设置”中会显示“广告隐私选择”入口，方便你随时调整广告同意偏好。你也可以在应用内删除单条草稿、清理临时导出缓存、举报不当广告、在 Apple 订阅设置中管理或取消订阅，或卸载应用。针对你主动发送的支持邮件，可通过下方邮箱请求查阅或删除。',
        },
        {
          id: 'changes',
          title: '政策更新',
          body: '如果应用功能、订阅方式或第三方服务发生变更，我们会更新本隐私政策并标注新的生效日期。重大变更将通过应用内提示、版本更新说明或本页面告知。',
        },
        {
          id: 'website',
          title: '网站托管与联系方式',
          body: '本官方页面托管于 GitHub Pages。GitHub 可能为网页传输、安全防护和防滥用处理访问者的 IP 地址与必要技术日志；本页面不含第三方广告或跟踪脚本。如对隐私政策或个人权利有任何疑问，请通过下方邮箱联系我们，我们仅将你的邮件内容用于回复和处理你的请求。',
        },
      ],
      adLink: '查看 Google Mobile Ads SDK 的数据披露',
      contactAction: '发送隐私问题邮件',
    },
    support: {
      title: '捏个图 Pinchpic 支持',
      summary: '使用指南、会员订阅说明、常见问题与开发者反馈渠道。',
      contactTitle: '需要帮助？写邮件给我们',
      contactBody: '如遇闪退、导出异常、恢复购买问题或功能建议，请注明 Pinchpic 版本、iPhone 型号与 iOS 版本并附简要复现步骤，我们会尽快回复。',
      faqTitle: '常见问题',
      faqs: [
        {
          id: 'privacy-local',
          question: '我的照片会上传到服务器吗？',
          answer: '不会。所有照片变形、液化笔刷、Apple Vision 防歪锁景与 GIF/MP4 编码均在你的 iPhone 本地 Metal GPU 完成，无需注册账号，照片不会离开你的设备。',
        },
        {
          id: 'daily-free-pro',
          question: '免费版可以体验 Pro 功能吗？',
          answer: '可以。免费用户每天（按设备本地日期重置）最多可免费体验 3 次指定 Pro 功能（包含 AI 智能防歪锁景、MP4 动效视频导出、Pro 创意模板、Pro 液化笔刷与高级动效模式）。在中国大陆，点“免费体验”即可使用，无需观看广告。其他地区每次体验需主动选择并完整观看 1 条激励广告，收到奖励后解锁；若无可用广告、加载失败或未看完即关闭，不会解锁也不会扣除次数。升级 Pinchpic Pro 后可无限次使用全部功能并免广告。',
        },
        {
          id: 'pricing-restore',
          question: '月订阅和终身买断有什么区别？如何恢复购买或取消订阅？',
          answer: '月订阅按月灵活解锁全部 Pro 权益、有效期内免广告，可随时在 iPhone「设置 → Apple ID → 订阅」中取消；终身买断为一次性付费，永久拥有全部 Pro 功能与永久免广告、无任何自动续费，支持同 Apple ID 恢复购买。注意：若你已开通月卡再购买终身买断，购买终身版不会自动取消原有月卡，请前往 Apple 订阅设置关闭月卡自动续费（不影响终身权益）。更换手机或重装后，点击应用内「设置 → 恢复购买」即可找回已购权益。',
        },
        {
          id: 'ads-removal',
          question: '免费版的广告机制是什么？如何关闭或举报不当广告？',
          answer: '中国大陆用户每天可直接免费体验指定 Pro 功能 3 次，不展示开屏广告或激励广告。地区以 App Store 店面为准，无法获取时使用设备地区。其他地区的免费版在首次启动、后续启动或从后台返回前台时可能展示开屏广告，并在你主动选择体验 Pro 功能时展示激励广告；不会在修图过程中突然打断。月度订阅在有效期内免广告，终身买断永久免广告。如遇到不当、不适龄或异常广告，可随时在应用内「设置 → 举报不当广告」中提交反馈，我们会尽快屏蔽处理。',
        },
        {
          id: 'vision-lock',
          question: '“防歪锁景”怎么用？为什么修脸时背景不会变歪？',
          answer: '在编辑器顶部点击「防歪锁景」，应用会调用 Apple Vision 本地人像分割自动冻结背景区域（显示蓝色保护蒙版），此时你推拉脸型或身材，身后的栏杆、门框与墙面都将保持笔直不变形。',
        },
        {
          id: 'export-photos',
          question: '导出的照片或视频没有出现在相册怎么办？',
          answer: '请检查 iPhone「设置 → 捏个图 → 照片」是否已允许“仅添加照片”。你也可以直接在导出完成页点击「系统分享」按钮一键保存到相册或发送到微信、小红书等平台。',
        },
      ],
      privacyTitle: '隐私与数据保护',
      privacyBody: '了解本地 GPU 图像处理、设备权限、StoreKit 2 支付与广告服务的详细说明。',
      privacyAction: '阅读官方隐私政策',
    },
    footer: '捏个图 Pinchpic · 本地 GPU 创意变形与动效工作室',
    ...shared,
  },
  en: {
    lang: 'en',
    language: 'English',
    alternateLanguage: '简体中文',
    skip: 'Skip to content',
    nav: { privacy: 'Privacy Policy', support: 'Support', language: 'Language' },
    privacy: {
      title: 'Privacy Policy',
      summary: 'This policy explains how Pinchpic handles information when providing photo warping, liquify sculpting, optical FX, and motion video export features, and how you can control your privacy choices.',
      effective: 'Effective December 19, 2026',
      contents: 'On this page',
      sections: [
        {
          id: 'operator',
          title: 'Operator and scope',
          body: 'Pinchpic is provided by independent developer Raythor. This policy applies to the Pinchpic iOS app and the official Pinchpic pages on this website. If you have questions about privacy, you can reach us using the email address listed at the end of this policy.',
        },
        {
          id: 'information',
          title: 'On-device creative media processing',
          body: 'When you import photos, capture with the camera, apply Metal GPU warping or liquify brushes, run Apple Vision background protection, or export PNG, JPEG, GIF, or MP4 creations, all decoding, segmentation, rendering, and video encoding happen 100% locally on your iPhone. Pinchpic operates no cloud image server, requires no account registration, and never uploads or accesses your photos, drafts, or exported media.',
        },
        {
          id: 'permissions',
          title: 'Device permissions',
          body: 'When importing via the system Photos picker, Pinchpic receives only the specific photo you select without reading your entire library. Saving exports to Photos requests add-only photo library permission. Camera access is used only when you choose to take a photo inside the app, and clipboard reading occurs only when you tap the paste action. You can manage or revoke permissions at any time in iOS Settings.',
        },
        {
          id: 'storage',
          title: 'Local storage and retention',
          body: 'Saved drafts, thumbnails, language and theme preferences, and daily free Pro trial counters are stored locally inside the app sandbox on your device. You can delete individual drafts from the drafts list or uninstall the app to remove local data. Tapping Settings → Clear Temporary Export Cache removes temporary export files only and keeps your drafts and daily trial count intact. The developer cannot remotely view or access content stored on your device.',
        },
        {
          id: 'purchases',
          title: 'In-App Purchases and subscriptions',
          body: 'Pinchpic Pro is offered as a Monthly Subscription and a Lifetime One-Time Purchase, both processed securely through Apple App Store (StoreKit 2). We never receive or store your payment card details or billing address; the app only verifies anonymous entitlement status from Apple to unlock Pro features. Buying Lifetime access does not automatically cancel an active monthly subscription—please turn off renewal in Apple Subscription Settings (canceling monthly will not affect Lifetime access).',
        },
        {
          id: 'ads',
          title: 'Advertising and third-party processing (Free tier only)',
          body: 'In China mainland, you can try selected Pro features three times a day without app open or rewarded ads. We use the App Store storefront, falling back to the device region when unavailable. In other regions, free-tier users may see Google AdMob App Open ads on first launch, subsequent launches, or when returning from the background. In those regions, free users may also opt in to watch up to 3 rewarded ads per local calendar day to unlock selected Pro features; access is granted and counted only after earning the reward, and load failures or early dismissals never deduct your quota. Monthly subscriptions remove ads while active; Lifetime purchase removes ads permanently. When ads are shown on the free tier, Google Mobile Ads SDK may process IP addresses, device identifiers (such as IDFA only if you grant App Tracking permission), coarse location, ad impressions and interactions, and diagnostic data depending on device settings and region. Ad services never receive your photos, camera frames, drafts, or edits. You can report inappropriate or broken ads anytime via Settings → Report an Ad. See Google’s official disclosure below.',
        },
        {
          id: 'sharing',
          title: 'Exports and sharing you initiate',
          body: 'Exported photos, GIFs, or videos leave Pinchpic only when you explicitly save them to Photos or share them via the iOS Share Sheet to external apps. External apps handle shared files under their own privacy policies. Deleting an in-app draft does not remove copies already saved to your Photo Library.',
        },
        {
          id: 'security',
          title: 'Data security',
          body: 'Pinchpic relies on iOS system permission controls, app sandboxing, and an on-device Metal GPU pipeline to safeguard your media. Please keep your device and backups secure. No method of storage or transmission can be guaranteed completely infallible.',
        },
        {
          id: 'children',
          title: 'Children',
          body: 'Pinchpic does not require accounts and does not knowingly collect personal information from children. Minors should use the app and make any in-app purchases with guidance from a parent or guardian.',
        },
        {
          id: 'choices',
          title: 'Your rights and choices',
          body: 'You can manage Photos, Camera, and App Tracking Transparency permissions in iOS Settings at any time. In applicable regions such as the EEA and UK, when ad privacy options are required, Pinchpic displays an “Ad Privacy Choices” entry in Settings so you can update your consent preferences at any time. You can also delete individual drafts, clear temporary export files, report inappropriate ads in Settings, manage or cancel subscriptions in Apple ID Settings, or uninstall the app. For support emails you send us, you may request access or deletion via the email address below.',
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: 'If app features, billing options, or third-party integrations change, we will update this policy and revise the effective date above. Material updates will be communicated via the app, release notes, or this page.',
        },
        {
          id: 'website',
          title: 'Website hosting and contact',
          body: 'This official website is hosted on GitHub Pages. GitHub may process IP addresses and essential technical logs to deliver and protect the site. These pages contain no separate ad or tracking scripts. For privacy inquiries, contact us using the email link below; we use your email only to respond to and resolve your request.',
        },
      ],
      adLink: 'Read Google Mobile Ads SDK data disclosure',
      contactAction: 'Email us about privacy',
    },
    support: {
      title: 'Pinchpic Support',
      summary: 'User guide, Pro membership details, FAQs, and direct developer support.',
      contactTitle: 'Need help? Email us',
      contactBody: 'For crash reports, export questions, purchase restoration, or feature requests, please include your Pinchpic version, iPhone model, iOS version, and reproduction steps.',
      faqTitle: 'Frequently asked questions',
      faqs: [
        {
          id: 'privacy-local',
          question: 'Are my photos uploaded to any server?',
          answer: 'No. All photo warping, liquify brushes, Apple Vision background lock, and GIF/MP4 rendering happen 100% locally on your iPhone’s Metal GPU. No account is required and your photos never leave your device.',
        },
        {
          id: 'daily-free-pro',
          question: 'Can I try Pro features before purchasing?',
          answer: 'Yes. Free users can try selected Pro features up to 3 times per local calendar day (across Vision BG Lock, MP4 Video Export, Pro templates, Pro brushes, and Pro motion modes). In China mainland, choose “Try for free” to use a trial without an ad. In other regions, each use requires opting in to watch one rewarded ad and earning its reward. If no ad is available, loading fails, or you close early, the feature stays locked and no quota is used. Upgrading to Pinchpic Pro unlocks unlimited ad-free access.',
        },
        {
          id: 'pricing-restore',
          question: 'What is the difference between Monthly Pro and Lifetime Pro? How do I restore or cancel?',
          answer: 'Monthly Pro is a flexible auto-renewing subscription (ad-free while active) that you can cancel anytime in iPhone Settings → Apple ID → Subscriptions. Lifetime Pro is a one-time non-consumable purchase with permanent access, permanently ad-free, zero recurring fees, and Restore Purchases across your Apple ID devices. Note: buying Lifetime does not automatically cancel an existing monthly subscription—please turn off renewal in Apple Subscription Settings (canceling monthly will not affect your Lifetime access). To restore purchases on a new device, open Pinchpic → Settings → Restore Purchases.',
        },
        {
          id: 'ads-removal',
          question: 'How do ads work on the free tier, and how can I remove or report an ad?',
          answer: 'In China mainland, you can try selected Pro features three times a day without app open or rewarded ads. We use the App Store storefront, falling back to the device region when unavailable. In other regions, free users may see Google AdMob App Open ads on first launch, later launches, or when returning from the background, plus opt-in Rewarded ads when choosing to unlock a daily Pro trial. Ads never interrupt active editing. Monthly subscriptions remove ads while active; Lifetime purchase removes ads permanently. To report an inappropriate or broken ad, go to Settings → Report an Ad.',
        },
        {
          id: 'vision-lock',
          question: 'How does Vision Background Lock prevent warped walls?',
          answer: 'Tap “BG Lock” at the top of the Editor. Pinchpic runs on-device Apple Vision person segmentation to freeze the background in blue, allowing you to sculpt portraits freely while keeping railings, doorframes, and walls completely straight.',
        },
        {
          id: 'export-photos',
          question: 'What if an exported photo or video does not appear in my Photo Library?',
          answer: 'Check iPhone Settings → Pinchpic → Photos and allow “Add Photos Only”. You can also tap the Share button directly on the export confirmation screen to save or share immediately.',
        },
      ],
      privacyTitle: 'Privacy and data protection',
      privacyBody: 'Learn about on-device GPU rendering, permissions, StoreKit 2 billing, and ad disclosures.',
      privacyAction: 'Read the official privacy policy',
    },
    footer: 'Pinchpic · On-Device Metal GPU Warp & Motion Studio',
    ...shared,
  },
} as const;
