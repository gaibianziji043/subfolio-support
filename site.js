const APP = "Subfolio";
const EMAIL = "wwt990831@gmail.com";

const EFFECTIVE = {
  en: "December 2, 2026",
  "zh-Hans": "2026 年 12 月 2 日",
  "zh-Hant": "2026 年 12 月 2 日",
  ja: "2026年12月2日"
};

const LANGS = ["en", "zh-Hans", "zh-Hant", "ja"];
const LANG_NAMES = {
  en: "English",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  ja: "日本語"
};

const TEXT = {
  en: {
    lang: "en",
    privacyTitle: "Privacy Policy",
    supportTitle: "Support",
    termsTitle: "Terms of Use",
    effective: "Effective",
    intro: `${APP} is a subscription tracker made by an independent developer. This policy explains what information the app handles and why. The app has no accounts, no ads and no tracking.`,
    sections: [
      ["Your subscription data", "Subscription names, amounts, dates and notes are stored on your device. When you're signed in to iCloud, Apple CloudKit syncs them to the private database of your own iCloud account. The developer cannot read your private iCloud data."],
      ["Network requests", "The app downloads exchange-rate tables; your subscription list is not sent. When a service has no built-in icon, the app may send the service name, its website domain and your region to our icon service, which looks the icon up through Apple's public search API and caches results (found icons up to 30 days, misses up to 1 day). Network providers also process technical information such as IP addresses to serve requests. The app does not use advertising tracking."],
      ["Purchases and reminders", "Purchases are processed by Apple. The app only reads your transaction records to know what you've unlocked; it never receives payment-card details. Reminders are scheduled on your device. Widgets read a local summary of your subscriptions through an App Group."],
      ["Your choices", "You can edit or delete any subscription in the app; deletions sync to your other devices on the same iCloud account. Uninstalling the app does not delete iCloud data. To delete it, go to iOS Settings → your name → iCloud → Manage Account Storage. You can turn notifications and iCloud on or off in iOS Settings at any time."],
      ["Support emails", "If you contact us by email, your message and any diagnostic details you choose to include are handled by the email providers involved and used only to resolve your issue and reply to you."],
      ["Children", "The app is not directed to children under 13 and does not knowingly collect personal information from them."],
      ["Changes", "If this policy changes, this page will be updated and the effective date above will change."]
    ],
    contactTitle: "Contact",
    contactBody: "Questions about privacy or the app:",
    supportIntro: `Need help with ${APP}? Email us and include your iOS version and what happened.`,
    faq: [
      ["Restore a purchase", "Open Settings in the app and tap Restore Purchase, using the same Apple Account you bought with."],
      ["Reminders don't arrive", "Check iOS Settings → Notifications → Subfolio: allow notifications and sounds, and allow Time Sensitive notifications if you use Focus."],
      ["Data on another device", "Make sure both devices are signed in to the same iCloud account with iCloud Drive turned on, then open the app on both."],
      ["Cancelling a subscription", "Subfolio tracks your subscriptions and renewal dates, but cannot cancel third-party services on your behalf. Please cancel directly with your service provider or in iOS Settings → Apple Account → Subscriptions."]
    ],
    termsIntro: `These terms apply to your use of ${APP}. By using the app you agree to them. They add to Apple's Licensed Application End User License Agreement, which also applies.`,
    terms: [
      ["Using the app", "You may use the app for your own personal, non-commercial purposes. Don't misuse it, interfere with its services, or try to access them other than through the app."],
      ["Free version and purchases", "The free version tracks up to 6 renewing subscriptions. \"12 months\" unlocks unlimited subscriptions for 12 months from purchase and does not renew automatically; buying it again before it ends extends it. \"Forever\" is a one-time purchase. Purchases are processed by Apple and are subject to Apple's terms; refunds are handled by Apple. When a 12-month period ends, your existing data stays; you just can't add more than the free limit."],
      ["Reminders and amounts", "Reminders, exchange-rate conversions and totals are provided for convenience and may be wrong or late (for example, if notifications are turned off or the details you entered are inaccurate). Always check your provider's own records before relying on them. The app can't cancel subscriptions for you."],
      ["Your data", "Your data stays on your device and in your own iCloud account, as described in the Privacy Policy. You are responsible for the information you enter."],
      ["Disclaimer", "The app is provided \"as is\" without warranties of any kind, to the extent permitted by law. The developer is not liable for charges, missed cancellations or other losses arising from using the app, except where such liability cannot be excluded by law."],
      ["Changes", "These terms may be updated. Continued use after an update means you accept the new terms; the effective date above will change."]
    ],
    privacyLink: "Privacy Policy",
    termsLink: "Terms of Use",
    supportLink: "Support"
  },
  "zh-Hans": {
    lang: "zh-Hans",
    privacyTitle: "隐私政策",
    supportTitle: "技术支持",
    termsTitle: "使用条款",
    effective: "生效日期",
    intro: `${APP}（订阅册）是一款由独立开发者制作的订阅管理应用。本政策说明应用会处理哪些信息以及原因。应用没有账号系统，没有广告，也不做追踪。`,
    sections: [
      ["订阅数据", "订阅名称、金额、日期和备注保存在你的设备上。登录 iCloud 时，Apple CloudKit 会把它们同步到你自己 iCloud 账户的私有数据库。开发者无法读取你的 iCloud 私有数据。"],
      ["网络请求", "应用会下载汇率表，不发送你的订阅清单。服务没有内置图标时，应用可能向我们的图标服务发送服务名称、官网域名和你所在的地区；图标服务通过 Apple 的公开搜索接口查找图标并缓存结果（找到的最多 30 天，没找到的最多 1 天）。网络服务商也会为处理请求而处理 IP 地址等技术信息。本应用不做广告追踪。"],
      ["购买与提醒", "购买由 Apple 处理。应用只读取交易记录来判断你解锁了什么，不会获得银行卡信息。提醒在设备上排程。小组件通过 App Group 读取本机的订阅摘要。"],
      ["你的选择", "你可以在应用中修改或删除任何订阅，删除会同步到同一 iCloud 账户的其他设备。卸载应用不会删除 iCloud 数据；如需删除，请前往 iOS 设置 → 你的名字 → iCloud → 管理账户储存空间。你可以随时在 iOS 设置中开关通知和 iCloud。"],
      ["邮件联系", "通过邮件联系我们时，你的邮件内容及你自行附带的诊断信息由相关邮件服务商处理，仅用于排查问题和回复你。"],
      ["儿童", "本应用不面向 13 岁以下儿童，也不会有意收集儿童的个人信息。"],
      ["政策变更", "本政策如有变更，会更新本页面并修改上方的生效日期。"]
    ],
    contactTitle: "联系我们",
    contactBody: "关于隐私或应用的任何问题：",
    supportIntro: `使用 ${APP} 遇到问题？请发邮件给我们，并附上 iOS 版本和具体情况。`,
    faq: [
      ["恢复购买", "打开应用的设置，点「恢复购买」；请使用当初购买时的 Apple 账号。"],
      ["收不到提醒", "检查 iOS 设置 → 通知 → Subfolio：允许通知和声音；如果使用专注模式，请允许「时效性通知」。"],
      ["另一台设备上没有数据", "确认两台设备登录同一个 iCloud 账户并打开了 iCloud 云盘，然后在两台设备上都打开应用。"],
      ["如何取消第三方订阅", "Subfolio 仅用于记录订阅与扣费提醒，无法替你取消第三方服务。请前往对应服务商官网，或在 iOS 设置 → Apple 账户 → 订阅 中取消。"]
    ],
    termsIntro: `本条款适用于你对 ${APP} 的使用。使用本应用即表示你同意本条款。本条款是对 Apple《许可应用程序最终用户许可协议》的补充，该协议同样适用。`,
    terms: [
      ["使用本应用", "你可以出于个人、非商业目的使用本应用。请勿滥用应用、干扰其服务，或通过应用以外的方式访问其服务。"],
      ["免费版与购买", "免费版最多管理 6 个在续费的订阅。「12 个月」自购买起 12 个月内不限数量，到期不自动续费；未到期再次购买会顺延。「永久」为一次性购买。购买由 Apple 处理并受 Apple 条款约束，退款由 Apple 处理。12 个月到期后，已有数据都会保留，只是不能超过免费数量继续添加。"],
      ["提醒与金额", "提醒、汇率换算和汇总金额仅为方便使用而提供，可能不准确或延迟（例如关闭了通知，或填写的信息有误）。请以服务商的实际记录为准。本应用无法替你取消订阅。"],
      ["你的数据", "你的数据保存在你的设备和你自己的 iCloud 账户中，详见隐私政策。你对自己填写的信息负责。"],
      ["免责声明", "在法律允许的范围内，本应用按「现状」提供，不作任何明示或默示的保证。因使用本应用产生的扣费、未能及时取消或其他损失，开发者不承担责任，法律规定不能免除的责任除外。"],
      ["条款变更", "本条款可能会更新。更新后继续使用即表示你接受新的条款，上方的生效日期会随之修改。"]
    ],
    privacyLink: "隐私政策",
    termsLink: "使用条款",
    supportLink: "技术支持"
  },
  "zh-Hant": {
    lang: "zh-Hant",
    privacyTitle: "隱私權政策",
    supportTitle: "技術支援",
    termsTitle: "使用條款",
    effective: "生效日期",
    intro: `${APP}（訂閱冊）是一款由獨立開發者製作的訂閱管理 App。本政策說明 App 會處理哪些資訊以及原因。App 沒有帳號系統，沒有廣告，也不做追蹤。`,
    sections: [
      ["訂閱資料", "訂閱名稱、金額、日期和備註儲存在你的裝置上。登入 iCloud 時，Apple CloudKit 會把它們同步到你自己 iCloud 帳號的私有資料庫。開發者無法讀取你的 iCloud 私有資料。"],
      ["網路請求", "App 會下載匯率表，不傳送你的訂閱清單。服務沒有內建圖示時，App 可能向我們的圖示服務傳送服務名稱、官網網域和你所在的地區；圖示服務透過 Apple 的公開搜尋介面查找圖示並快取結果（找到的最多 30 天，沒找到的最多 1 天）。網路服務商也會為處理請求而處理 IP 位址等技術資訊。本 App 不做廣告追蹤。"],
      ["購買與提醒", "購買由 Apple 處理。App 只讀取交易紀錄來判斷你解鎖了什麼，不會取得信用卡資訊。提醒在裝置上排程。小工具透過 App Group 讀取本機的訂閱摘要。"],
      ["你的選擇", "你可以在 App 中修改或刪除任何訂閱，刪除會同步到同一 iCloud 帳號的其他裝置。解除安裝 App 不會刪除 iCloud 資料；如需刪除，請前往 iOS 設定 → 你的名字 → iCloud → 管理帳號儲存空間。你可以隨時在 iOS 設定中開關通知和 iCloud。"],
      ["電子郵件聯絡", "透過電子郵件聯絡我們時，你的信件內容及你自行附帶的診斷資訊由相關郵件服務商處理，僅用於排查問題和回覆你。"],
      ["兒童", "本 App 不以 13 歲以下兒童為對象，也不會有意蒐集兒童的個人資訊。"],
      ["政策變更", "本政策如有變更，會更新本頁面並修改上方的生效日期。"]
    ],
    contactTitle: "聯絡我們",
    contactBody: "關於隱私或 App 的任何問題：",
    supportIntro: `使用 ${APP} 遇到問題？請寄信給我們，並附上 iOS 版本和具體情況。`,
    faq: [
      ["回復購買", "打開 App 的設定，點「恢復購買」；請使用當初購買時的 Apple 帳號。"],
      ["收不到提醒", "檢查 iOS 設定 → 通知 → Subfolio：允許通知和聲音；如果使用專注模式，請允許「時效性通知」。"],
      ["另一台裝置上沒有資料", "確認兩台裝置登入同一個 iCloud 帳號並開啟了 iCloud 雲碟，然後在兩台裝置上都打開 App。"],
      ["如何取消第三方訂閱", "Subfolio 僅用於記錄訂閱與扣款提醒，無法替你取消第三方服務。請前往對應服務商官網，或在 iOS 設定 → Apple 帳號 → 訂閱項目 中取消。"]
    ],
    termsIntro: `本條款適用於你對 ${APP} 的使用。使用本 App 即表示你同意本條款。本條款是對 Apple《授權應用程式終端使用者授權協議》的補充，該協議同樣適用。`,
    terms: [
      ["使用本 App", "你可以基於個人、非商業目的使用本 App。請勿濫用 App、干擾其服務，或透過 App 以外的方式存取其服務。"],
      ["免費版與購買", "免費版最多管理 6 個續訂中的訂閱。「12 個月」自購買起 12 個月內不限數量，到期不自動續訂；未到期再次購買會順延。「永久」為一次性購買。購買由 Apple 處理並受 Apple 條款約束，退款由 Apple 處理。12 個月到期後，已有資料都會保留，只是不能超過免費數量繼續新增。"],
      ["提醒與金額", "提醒、匯率換算和合計金額僅為方便使用而提供，可能不準確或延遲（例如關閉了通知，或填寫的資訊有誤）。請以服務商的實際紀錄為準。本 App 無法替你取消訂閱。"],
      ["你的資料", "你的資料儲存在你的裝置和你自己的 iCloud 帳號中，詳見隱私權政策。你對自己填寫的資訊負責。"],
      ["免責聲明", "在法律允許的範圍內，本 App 依「現況」提供，不作任何明示或默示的保證。因使用本 App 產生的扣款、未能及時取消或其他損失，開發者不承擔責任，法律規定不能免除的責任除外。"],
      ["條款變更", "本條款可能會更新。更新後繼續使用即表示你接受新的條款，上方的生效日期會隨之修改。"]
    ],
    privacyLink: "隱私權政策",
    termsLink: "使用條款",
    supportLink: "技術支援"
  },
  ja: {
    lang: "ja",
    privacyTitle: "プライバシーポリシー",
    supportTitle: "サポート",
    termsTitle: "利用規約",
    effective: "発効日",
    intro: `${APP}は個人開発者が制作したサブスクリプション管理アプリです。本ポリシーでは、アプリが扱う情報とその理由について説明します。アカウント登録、広告、トラッキングはありません。`,
    sections: [
      ["サブスクリプションのデータ", "名前、金額、日付、メモはデバイスに保存されます。iCloudにサインインしている場合、Apple CloudKitによりお客様のアカウントの非公開データベースに同期されます。開発者はお客様の非公開iCloudデータを閲覧できません。"],
      ["ネットワーク通信", "為替レート取得ではレート表のみをダウンロードし、登録一覧は送信しません。アイコンがない場合、サービス名、ドメイン、地域をアイコンサービスに送信することがあります。このサービスはAppleの公開検索APIで検索し、成功結果を最大30日、見つからなかった結果を最大1日保存します。通信事業者はリクエスト処理のためIPアドレスなどの技術情報も処理します。広告トラッキングは行いません。"],
      ["購入とリマインダー", "購入はAppleが処理します。アプリは取引記録で利用権限を確認し、カード情報は受け取りません。通知はデバイス上で予約されます。ウィジェットはApp Groupを通じてローカルの概要を読み取ります。"],
      ["データの管理", "アプリで項目を編集・削除でき、削除は同期成功後、同じiCloudアカウントの他のデバイスにも反映されます。アプリの削除だけではiCloudデータは削除されません。削除するには、iOSの「設定」→ 自分の名前 →「iCloud」→「アカウントのストレージを管理」から行ってください。通知やiCloudの設定はいつでも変更できます。"],
      ["お問い合わせメール", "メールでお問い合わせいただいた場合、メッセージや任意で添付された診断情報はメールサービス経由で処理され、問題解決と返信のみに使用します。"],
      ["お子様について", "本アプリは13歳未満のお子様を対象としておらず、意図的に個人情報を収集することはありません。"],
      ["変更", "本ポリシーが変更された場合、このページを更新し、上記の発効日を変更します。"]
    ],
    contactTitle: "お問い合わせ",
    contactBody: "プライバシーやアプリに関するご質問：",
    supportIntro: `${APP}でお困りですか？iOSのバージョンと状況を添えてメールでご連絡ください。`,
    faq: [
      ["購入の復元", "アプリ内の「設定」を開き、購入時と同じApple Accountで「購入を復元」をタップしてください。"],
      ["通知が届かない", "iOSの「設定」→「通知」→「Subfolio」で通知とサウンドを許可し、集中モードをお使いの場合は「即時通知」を許可してください。"],
      ["別のデバイスにデータが表示されない", "両方のデバイスで同じiCloudアカウントにサインインし、iCloud Driveがオンになっていることを確認したうえでアプリを開いてください。"],
      ["サブスクリプションの解約について", "Subfolioはサブスクリプションの記録とリマインダーを行うアプリであり、他社サービスの解約手続きを代行することはできません。各サービス提供元、またはiOSの「設定」→「Apple Account」→「サブスクリプション」から解約してください。"]
    ],
    termsIntro: `本規約は${APP}の利用に適用されます。本アプリの利用により、本規約に同意したものとします。Appleの使用許諾契約も適用され、本規約はそれを補足します。`,
    terms: [
      ["アプリの利用", "個人的かつ非営利の目的で利用できます。不正利用、サービスの妨害、アプリ以外の方法による不正なアクセスを行わないでください。"],
      ["無料版と購入", "無料版では更新されるサブスクリプションを6件まで管理できます。「12か月」は購入から12か月間、件数制限を解除し、自動更新はしません。期限前に再購入すると期間が延長されます。「永久」は買い切りです。購入はAppleが処理し、Appleの規約が適用されます。返金もAppleが対応します。12か月の期間終了後もデータは残りますが、無料枠を超えた追加はできません。"],
      ["リマインダーと金額", "リマインダー、為替換算、合計は利便性のために提供されます。通知がオフの場合や入力情報が不正確な場合など、誤りや遅延が生じることがあります。提供元の記録を必ず確認してください。本アプリから解約することはできません。"],
      ["お客様のデータ", "プライバシーポリシーのとおり、データはデバイスとお客様のiCloudアカウントに保存されます。入力内容はお客様の責任で管理してください。"],
      ["免責事項", "法律で認められる範囲で、本アプリは保証なく現状のまま提供されます。法律で責任の免除が認められない場合を除き、開発者は利用に伴う請求、解約忘れ、その他の損失について責任を負いません。"],
      ["変更", "本規約は更新される場合があります。更新後も利用を継続した場合、新しい規約に同意したものとします。"]
    ],
    privacyLink: "プライバシーポリシー",
    termsLink: "利用規約",
    supportLink: "サポート"
  }
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function pickLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (LANGS.includes(q)) return q;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) {
    return /hant|tw|hk|mo/.test(nav) ? "zh-Hant" : "zh-Hans";
  }
  if (nav.startsWith("ja")) return "ja";
  return "en";
}

function renderPage(kind) {
  const lang = pickLang();
  const t = TEXT[lang];
  document.documentElement.lang = t.lang;

  const pageFile = kind === "privacy" ? "privacy.html" : kind === "terms" ? "terms.html" : "support.html";
  const switcher = LANGS.map(l =>
    l === lang
      ? `<strong>${LANG_NAMES[l]}</strong>`
      : `<a href="${pageFile}?lang=${l}" hreflang="${l}">${LANG_NAMES[l]}</a>`
  ).join(" · ");

  const footerLinks = [
    ["privacy.html", t.privacyLink],
    ["terms.html", t.termsLink],
    ["support.html", t.supportLink]
  ]
    .filter(([file]) => file !== pageFile)
    .map(([file, label]) => `<a href="${file}?lang=${lang}">${esc(label)}</a>`)
    .join(" · ");

  const mail = `<a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>`;
  let title = "";
  let body = "";

  if (kind === "privacy") {
    title = `${APP} ${t.privacyTitle}`;
    body = `<p class="meta">${esc(t.effective)}: ${esc(EFFECTIVE[lang])}</p>
      <p>${esc(t.intro)}</p>
      ${t.sections.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join("\n")}
      <h2>${esc(t.contactTitle)}</h2><p>${esc(t.contactBody)} ${mail}</p>`;
  } else if (kind === "terms") {
    title = `${APP} ${t.termsTitle}`;
    body = `<p class="meta">${esc(t.effective)}: ${esc(EFFECTIVE[lang])}</p>
      <p>${esc(t.termsIntro)}</p>
      ${t.terms.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join("\n")}
      <h2>${esc(t.contactTitle)}</h2><p>${esc(t.contactBody)} ${mail}</p>`;
  } else {
    title = `${APP} ${t.supportTitle}`;
    body = `<p>${esc(t.supportIntro)}</p>
      <p class="mail">${mail}</p>
      ${t.faq.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join("\n")}`;
  }

  document.title = `${APP} · ${title}`;
  document.getElementById("nav").innerHTML = switcher;
  document.getElementById("title").textContent = title;
  document.getElementById("content").innerHTML = body;
  document.getElementById("footer").innerHTML = footerLinks;
}
