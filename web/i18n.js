export const LOCALES = [
  ['zh-CN','简体中文'],['zh-TW','繁體中文'],['en','English'],['ja','日本語'],['ko','한국어']
];
export const MESSAGES = {
  'zh-CN': {
    title:'SMC 存档中转站 · 卟啉君工具箱',description:'在本机浏览器转换 SMC Crows 的 PC、安卓和 iOS 账号备份。',
    brand:'卟啉君',brandSub:'工具箱 / SMC',navGuides:'导入教程',navPrivacy:'隐私声明',language:'语言',
    hero1:'换个设备，',hero2:'继续你的',hero3:'机甲之旅。',heroText:'把 PC、安卓和 iOS 的账号备份接起来。选择文件，转换格式，再带回你的游戏。',
    localBadge:'文件只在当前浏览器处理，不上传',sourceTitle:'选择你的备份',demo:'试用示例',clear:'清空',
    localNotice:'本地读取、本地转换。文件和账号凭据不会上传到服务器。',viewStatement:'查看声明',
    chooseDrop:'选择文件，或拖到这里',acceptedFiles:'账号 JSON / Nightfall 备份 ZIP · 最大 8 MB',chooseFile:'选择备份文件',
    pasteSummary:'我想粘贴 JSON 内容',jsonLabel:'账号 JSON',jsonPlaceholder:'在这里粘贴账号备份 JSON',readContent:'读取内容',
    chooseSnapshot:'选择要转换的快照',targetTitle:'带到哪个设备？',sameAccount:'同一账号',android:'安卓',ios:'iPhone / iPad',pc:'Windows PC',
    outputLabel:'生成文件',keepIdentity:'保留原账号的 username、token 和 udid。',nativeKeep:'保留原 PC 配套配置，账号凭据不变。',
    nativeGenerate:'按 Nightfall 原始规则生成 PC 本地配置，账号凭据不变。',nativeOption:'Nightfall 原生 ZIP（取消勾选导出通用 JSON）',
    convert:'本地转换并下载',downloadLocal:'结果由本机浏览器生成，不经过服务器。下载后按下方教程导入。',
    privacyHeading:'账号留在你手里。',privacyLead:'本工具不收集、上传或在服务器保存你的游戏账号凭据和存档内容。',privacyTitle:'隐私声明',
    privacyData:'你选择的文件、粘贴的 JSON、账号凭据（username、token、udid 及旧版 password）、身份指纹和转换结果，均在当前设备的浏览器内处理，不发送到服务器。',
    privacyRetention:'转换器没有账号上传接口，不把账号内容写入数据库、浏览器持久存储、统计或错误日志。点击“清空”或离开页面会清除显示内容、解除内存引用并撤销下载链接；已保存到设备的文件由你自行保管。',
    privacyPreference:'“不再显示”仅在本设备保存一个社区提示开关，不保存账号内容。',
    networkSummary:'联网范围与自行验证',networkText:'公开网页版无需注册或登录。打开网页会产生正常的网页加载与托管访问记录；账号转换在本机完成。点击教程、B 站或频道链接会访问相应外部网站。',
    verifyText:'页面加载完成后可以断网再转换，也可以下载离线版。离线文件内含全部转换代码与样式，不需要从服务器加载转换组件。',
    offlineDownload:'下载离线版',offlineNote:'保存后用浏览器打开，断网也能转换。',offlineReady:'离线版 · 已包含全部转换代码',offlineLocalNote:'文件在本机处理，转换过程不需要联网。',
    nextEyebrow:'下一步',guideTitle:'下载完成，接着这样做',step:'步骤 {count}',
    steamHeading:'你用的是 Steam 登录？',steamText:'Steam 凭据不能转换成手机账号文件。先在安卓或 iOS 创建可登录的 Crows 账号，再通过官网账号合并功能迁移游戏进度。',steamLink:'打开官网账号入口',
    aboutHeading:'这里转换什么？',aboutText:'转换的是 Crows 在线账号的登录备份，角色进度由服务器保存。离线版角色存档、原官服存档和两个账号的进度合并，需要使用对应工具或官网功能。',
    formatSummary:'PC Nightfall 的格式说明',formatText:'支持安卓、iOS 账号 JSON 与 Nightfall 原生备份 ZIP 双向转换。手机转 PC 时按原始脚本生成两份一致的本地配置；已有 PC 备份保留原配置。username、token 和 udid 不变。启动器及服务器的登录兼容性由对应版本决定。',
    footerName:'卟啉君工具箱 · SMC 存档中转站',footerCompatibility:'兼容依据：Crows 账号文件 / Nightfall 1.8.1 · 2026.11.29',
    communityOpen:'关注卟啉君 / 加入频道',promoTitle:'和卟啉君一起玩',promoText:'关注新教程、直播和工具更新，也欢迎加入「卟啉君的修饰基团」粉丝频道。',
    bilibili:'关注 B 站卟啉君',channel:'加入粉丝频道',dontShow:'不再显示此提示',continueConvert:'继续转换',close:'关闭',
    empty:'还没有选择文件',reading:'正在读取并校验备份…',ready:'备份校验完成，可以转换。',multipleStatus:'找到 {count} 个快照，请选择后转换。',
    snapshotCount:'找到 {count} 个账号快照',selectAccount:'请选择需要的账号',selectNote:'选择后再转换，避免选错账号。',
    savedTime:'快照保存时间：{time}',knownCredentials:'已识别完整账号凭据。不会在页面展示 token。',identityLabel:'身份指纹',
    kindGeneric:'通用账号 JSON',kindLegacy:'旧版账号 JSON',kindNightfall:'Nightfall 账号快照',kindZip:'ZIP 内账号 JSON',
    demoKind:'演示数据 · 请换入自己的备份',demoStatus:'当前是示例数据，换入自己的备份后才能迁移账号。',
    oneFile:'请一次选择一个账号备份。',fileTooLarge:'文件超过 8 MB，请选择账号备份，不要选择游戏安装包。',
    readFailed:'无法读取备份，请重新选择原始文件。',convertFailed:'转换结果未通过校验，请重新读取原始备份后再试。',
    converting:'正在本地转换…',convertedStatus:'转换完成。如未自动下载，点击保存链接。',saveFile:'保存 {filename}',
    resultNote:'转换前后身份指纹一致。接着按下方 {platform} 教程导入。',
    jsonTooLarge:'JSON 超过 64 KB，请选择单个账号备份。',invalidJson:'JSON 格式无效或有重复字段，请重新导出账号备份。',
    invalidLogin:'需要完整的 username、64 位十六进制 token 和 udid。仅有玩家编号或 Steam ID 无法转换。',
    credentialConflict:'备份中的 token 与旧版 password 不一致，未生成文件。',invalidZip:'ZIP 损坏或格式不支持，请重新导出账号备份 ZIP，不要选择游戏资源包。',
    unsupportedZip:'此浏览器不能解压该 ZIP。请先在设备上解压，再选择 login.json。',
    invalidNightfall:'Nightfall 快照不完整或校验失败，请从启动器重新导出。',largeBackup:'备份内容过大或快照过多，请单独导出需要的账号。',
    guideLinkAndroid:'安卓安装与账号教程',guideLinkIOS:'iOS 安装入口',guideLinkPC:'PC 账号备份与恢复教程'
  },
  'zh-TW': {
    title:'SMC 存檔中轉站 · 卟啉君工具箱',description:'在本機瀏覽器轉換 SMC Crows 的 PC、Android 和 iOS 帳號備份。',
    brand:'卟啉君',brandSub:'工具箱 / SMC',navGuides:'匯入教學',navPrivacy:'隱私聲明',language:'語言',
    hero1:'換個裝置，',hero2:'繼續你的',hero3:'機甲之旅。',heroText:'把 PC、Android 和 iOS 的帳號備份接起來。選擇檔案、轉換格式，再帶回遊戲。',
    localBadge:'檔案只在目前瀏覽器處理，不上傳',sourceTitle:'選擇你的備份',demo:'試用範例',clear:'清空',
    localNotice:'本機讀取、本機轉換。檔案與帳號憑證不會上傳至伺服器。',viewStatement:'查看聲明',
    chooseDrop:'選擇檔案，或拖曳到這裡',acceptedFiles:'帳號 JSON / Nightfall 備份 ZIP · 最大 8 MB',chooseFile:'選擇備份檔案',
    pasteSummary:'我要貼上 JSON 內容',jsonLabel:'帳號 JSON',jsonPlaceholder:'在這裡貼上帳號備份 JSON',readContent:'讀取內容',
    chooseSnapshot:'選擇要轉換的快照',targetTitle:'要帶到哪個裝置？',sameAccount:'同一帳號',android:'Android',ios:'iPhone / iPad',pc:'Windows PC',
    outputLabel:'產生檔案',keepIdentity:'保留原帳號的 username、token 和 udid。',nativeKeep:'保留原 PC 配套設定，帳號憑證不變。',
    nativeGenerate:'依 Nightfall 原始規則產生 PC 本機設定，帳號憑證不變。',nativeOption:'Nightfall 原生 ZIP（取消勾選可匯出通用 JSON）',
    convert:'本機轉換並下載',downloadLocal:'結果由本機瀏覽器產生，不經過伺服器。下載後依下方教學匯入。',
    privacyHeading:'帳號留在你手裡。',privacyLead:'本工具不收集、上傳或在伺服器儲存你的遊戲帳號憑證與存檔內容。',privacyTitle:'隱私聲明',
    privacyData:'你選擇的檔案、貼上的 JSON、帳號憑證（username、token、udid 與舊版 password）、身分指紋及轉換結果，都在目前裝置的瀏覽器處理，不傳送到伺服器。',
    privacyRetention:'轉換器沒有帳號上傳介面，不會將帳號內容寫入資料庫、瀏覽器持久儲存、統計或錯誤記錄。點選「清空」或離開頁面會清除顯示內容、解除記憶體參照並撤銷下載連結；已儲存的檔案由你自行保管。',
    privacyPreference:'「不再顯示」僅在本裝置儲存一個社群提示開關，不儲存帳號內容。',
    networkSummary:'連線範圍與自行驗證',networkText:'公開網頁版無需註冊或登入。開啟網頁會產生一般網頁載入與託管存取記錄；帳號轉換在本機完成。點選教學、B 站或頻道連結會開啟對應的外部網站。',
    verifyText:'頁面載入完成後可以斷線再轉換，也可以下載離線版。離線檔案內含全部轉換程式與樣式，不需要從伺服器載入轉換元件。',
    offlineDownload:'下載離線版',offlineNote:'儲存後以瀏覽器開啟，斷線也能轉換。',offlineReady:'離線版 · 已包含全部轉換程式',offlineLocalNote:'檔案在本機處理，轉換過程不需要連線。',
    nextEyebrow:'下一步',guideTitle:'下載完成，接著這樣做',step:'步驟 {count}',
    steamHeading:'你使用 Steam 登入嗎？',steamText:'Steam 憑證無法轉換成手機帳號檔案。先在 Android 或 iOS 建立可登入的 Crows 帳號，再透過官網的帳號合併功能遷移遊戲進度。',steamLink:'開啟官網帳號入口',
    aboutHeading:'這裡轉換什麼？',aboutText:'轉換的是 Crows 線上帳號的登入備份，角色進度由伺服器儲存。離線角色存檔、原官方伺服器存檔與兩個帳號的進度合併，需要使用對應工具或官網功能。',
    formatSummary:'PC Nightfall 格式說明',formatText:'支援 Android、iOS 帳號 JSON 與 Nightfall 原生備份 ZIP 雙向轉換。手機轉 PC 時依原始指令碼產生兩份相同的本機設定；既有 PC 備份會保留原設定。username、token 與 udid 不變。登入相容性取決於啟動器與伺服器版本。',
    footerName:'卟啉君工具箱 · SMC 存檔中轉站',footerCompatibility:'相容依據：Crows 帳號檔案 / Nightfall 1.8.1 · 2026.11.29',
    communityOpen:'關注卟啉君 / 加入頻道',promoTitle:'和卟啉君一起玩',promoText:'關注新教學、直播與工具更新，也歡迎加入「卟啉君的修饰基团」粉絲頻道。',
    bilibili:'關注 B 站卟啉君',channel:'加入粉絲頻道',dontShow:'不再顯示此提示',continueConvert:'繼續轉換',close:'關閉',
    empty:'尚未選擇檔案',reading:'正在讀取並驗證備份…',ready:'備份驗證完成，可以轉換。',multipleStatus:'找到 {count} 個快照，請選擇後轉換。',
    snapshotCount:'找到 {count} 個帳號快照',selectAccount:'請選擇需要的帳號',selectNote:'選擇後再轉換，避免選錯帳號。',
    savedTime:'快照儲存時間：{time}',knownCredentials:'已辨識完整帳號憑證。頁面不會顯示 token。',identityLabel:'身分指紋',
    kindGeneric:'通用帳號 JSON',kindLegacy:'舊版帳號 JSON',kindNightfall:'Nightfall 帳號快照',kindZip:'ZIP 內帳號 JSON',
    demoKind:'示範資料 · 請換入自己的備份',demoStatus:'目前為示範資料，請換入自己的備份以遷移帳號。',
    oneFile:'請一次選擇一個帳號備份。',fileTooLarge:'檔案超過 8 MB，請選擇帳號備份，不要選擇遊戲安裝包。',
    readFailed:'無法讀取備份，請重新選擇原始檔案。',convertFailed:'轉換結果未通過驗證，請重新讀取原始備份後再試。',
    converting:'正在本機轉換…',convertedStatus:'轉換完成。若未自動下載，請點選儲存連結。',saveFile:'儲存 {filename}',
    resultNote:'轉換前後身分指紋一致。請依下方 {platform} 教學匯入。',
    jsonTooLarge:'JSON 超過 64 KB，請選擇單一帳號備份。',invalidJson:'JSON 格式無效或含有重複欄位，請重新匯出帳號備份。',
    invalidLogin:'需要完整的 username、64 位十六進位 token 與 udid。僅有玩家編號或 Steam ID 無法轉換。',
    credentialConflict:'備份中的 token 與舊版 password 不一致，未產生檔案。',invalidZip:'ZIP 損壞或格式不支援，請重新匯出帳號備份 ZIP，不要選擇遊戲資源包。',
    unsupportedZip:'此瀏覽器無法解壓縮該 ZIP。請先在裝置上解壓縮，再選擇 login.json。',
    invalidNightfall:'Nightfall 快照不完整或驗證失敗，請從啟動器重新匯出。',largeBackup:'備份過大或快照過多，請單獨匯出需要的帳號。',
    guideLinkAndroid:'Android 安裝與帳號教學',guideLinkIOS:'iOS 安裝入口',guideLinkPC:'PC 帳號備份與還原教學'
  },
  en: {
    title:"SMC Save Bridge · Porphyrin's Toolbox",description:'Convert SMC Crows account backups for PC, Android and iOS in your browser.',
    brand:'卟啉君',brandSub:'TOOLBOX / SMC',navGuides:'Import guides',navPrivacy:'Privacy',language:'Language',
    hero1:'New device.',hero2:'Same ',hero3:'mecha journey.',heroText:'Bring your SMC Crows account between PC, Android and iOS. Choose a backup, convert its format, and take it back into the game.',
    localBadge:'Processed in your browser. No account uploads.',sourceTitle:'Choose your backup',demo:'Try a demo',clear:'Clear',
    localNotice:'Files are read and converted on your device. Files and account credentials are not uploaded.',viewStatement:'Privacy details',
    chooseDrop:'Choose a file, or drop it here',acceptedFiles:'Account JSON / Nightfall backup ZIP · up to 8 MB',chooseFile:'Choose backup',
    pasteSummary:'Paste JSON instead',jsonLabel:'Account JSON',jsonPlaceholder:'Paste your account backup JSON here',readContent:'Read JSON',
    chooseSnapshot:'Choose a snapshot to convert',targetTitle:'Where are you taking it?',sameAccount:'Same account',android:'Android',ios:'iPhone / iPad',pc:'Windows PC',
    outputLabel:'Output file',keepIdentity:'Keeps the original username, token and udid.',nativeKeep:'Keeps the original PC profiles and account credentials.',
    nativeGenerate:"Creates local PC profiles using Nightfall's original rules. Your account credentials stay unchanged.",nativeOption:'Native Nightfall ZIP (uncheck for generic JSON)',
    convert:'Convert locally & download',downloadLocal:'Your browser creates the output on your device. Follow the import guide below.',
    privacyHeading:'Your account stays with you.',privacyLead:'This tool does not collect, upload or store your game credentials or save contents on a server.',privacyTitle:'Privacy statement',
    privacyData:'Selected files, pasted JSON, account credentials (username, token, udid and legacy password), identity fingerprints and conversion results are processed in your current browser on your device. They are not sent to a server.',
    privacyRetention:'There is no account-upload endpoint. Account contents are not written to databases, persistent browser storage, analytics or error logs. Clear or leaving the page removes displayed account data, releases references and revokes download links. Files you have saved remain yours to manage.',
    privacyPreference:'“Do not show again” stores only a community-prompt preference on this device, never account contents.',
    networkSummary:'Network access and checking for yourself',networkText:'The public website needs no registration or sign-in. Opening it produces normal page-load and hosting access records; account conversion runs locally. Tutorial, Bilibili and community links open their respective external websites.',
    verifyText:'After the page has loaded, you can disconnect and convert, or download the offline edition. The offline file includes all conversion code and styles, with no conversion components to load from a server.',
    offlineDownload:'Download offline edition',offlineNote:'Save it, open it in a browser, and convert without a connection.',offlineReady:'Offline edition · all conversion code included',offlineLocalNote:'Files stay on your device. Conversion needs no connection.',
    nextEyebrow:'NEXT STOP',guideTitle:'Downloaded? Here is the next step.',step:'STEP {count}',
    steamHeading:'Signing in through Steam?',steamText:'Steam credentials cannot be converted into a mobile account file. Create a working Crows account on Android or iOS, then use the official account-merge feature to move game progress.',steamLink:'Open the official account page',
    aboutHeading:'What does this convert?',aboutText:'It converts login backups for Crows online accounts. Character progress lives on the game server. Offline character saves, old official-server saves and merging two accounts need the relevant tools or official website features.',
    formatSummary:'About the Nightfall PC format',formatText:'Convert Android or iOS account JSON to and from native Nightfall backup ZIPs. Mobile-to-PC conversion creates two matching local profiles using the original script rules; existing PC backups retain their profiles. username, token and udid stay unchanged. Login compatibility depends on launcher and server versions.',
    footerName:"Porphyrin's Toolbox · SMC Save Bridge",footerCompatibility:'Format reference: Crows accounts / Nightfall 1.8.1 · 2026-11-29',
    communityOpen:'Follow 卟啉君 / Join the community',promoTitle:'Come play with 卟啉君',promoText:'Follow for tutorials, streams and tool updates, and join the “卟啉君的修饰基团” fan community.',
    bilibili:'Follow 卟啉君 on Bilibili',channel:'Join the fan channel',dontShow:'Do not show this again',continueConvert:'Continue conversion',close:'Close',
    empty:'No file selected yet',reading:'Reading and checking your backup…',ready:'Backup checked. Ready to convert.',multipleStatus:'Found {count} snapshots. Choose one to convert.',
    snapshotCount:'Found {count} account snapshots',selectAccount:'Choose the account you need',selectNote:'Select the correct account before converting.',
    savedTime:'Snapshot saved: {time}',knownCredentials:'Complete account credentials recognized. The token is not displayed.',identityLabel:'Identity fingerprint',
    kindGeneric:'Generic account JSON',kindLegacy:'Legacy account JSON',kindNightfall:'Nightfall account snapshot',kindZip:'Account JSON inside ZIP',
    demoKind:'Demo data · use your own backup',demoStatus:'This is demo data. Load your own backup to move your account.',
    oneFile:'Choose one account backup at a time.',fileTooLarge:'This file exceeds 8 MB. Choose an account backup, not the game installer.',
    readFailed:'Could not read this backup. Choose the original file again.',convertFailed:'The output could not be validated. Reload the original backup and try again.',
    converting:'Converting on your device…',convertedStatus:'Conversion complete. Use the save link if the download did not start.',saveFile:'Save {filename}',
    resultNote:'The identity fingerprint is unchanged. Follow the {platform} guide below to import.',
    jsonTooLarge:'JSON exceeds 64 KB. Choose a single account backup.',invalidJson:'Invalid JSON or duplicate fields. Export a fresh account backup.',
    invalidLogin:'A complete username, 64-character hexadecimal token and udid are required. A player number or Steam ID alone cannot be converted.',
    credentialConflict:'The token and legacy password do not match. No output was created.',invalidZip:'The ZIP is damaged or unsupported. Export an account backup ZIP rather than choosing game resources.',
    unsupportedZip:'This browser cannot decompress the ZIP. Unzip it on your device and choose login.json instead.',
    invalidNightfall:'The Nightfall snapshot is incomplete or failed validation. Export it again from the launcher.',largeBackup:'The backup is too large or has too many snapshots. Export the account you need separately.',
    guideLinkAndroid:'Android setup and account guide',guideLinkIOS:'iOS setup page',guideLinkPC:'PC account backup and restore guide'
  },
  ja: {
    title:'SMC セーブ中継所 · 卟啉君のツール箱',description:'SMC Crows の PC・Android・iOS アカウントバックアップをブラウザー内で変換。',
    brand:'卟啉君',brandSub:'ツール箱 / SMC',navGuides:'インポート手順',navPrivacy:'プライバシー',language:'言語',
    hero1:'デバイスを変えても、',hero2:'メカの旅は',hero3:'続く。',heroText:'PC・Android・iOS の間で SMC Crows のアカウントを持ち運べます。バックアップを選び、形式を変換してゲームに戻しましょう。',
    localBadge:'ブラウザー内で処理。アカウントのアップロードなし',sourceTitle:'バックアップを選択',demo:'デモを試す',clear:'クリア',
    localNotice:'読み込みと変換は端末内で行います。ファイルやアカウント認証情報はアップロードしません。',viewStatement:'詳しく見る',
    chooseDrop:'ファイルを選択、またはここにドロップ',acceptedFiles:'アカウント JSON / Nightfall バックアップ ZIP · 最大 8 MB',chooseFile:'バックアップを選択',
    pasteSummary:'JSON を貼り付ける',jsonLabel:'アカウント JSON',jsonPlaceholder:'アカウントバックアップの JSON を貼り付けてください',readContent:'JSON を読み込む',
    chooseSnapshot:'変換するスナップショットを選択',targetTitle:'どのデバイスで使いますか？',sameAccount:'同じアカウント',android:'Android',ios:'iPhone / iPad',pc:'Windows PC',
    outputLabel:'出力ファイル',keepIdentity:'元の username・token・udid を保持します。',nativeKeep:'元の PC 設定とアカウント認証情報を保持します。',
    nativeGenerate:'Nightfall の元の規則で PC のローカル設定を生成します。アカウント認証情報は変更しません。',nativeOption:'Nightfall 標準 ZIP（オフで汎用 JSON を出力）',
    convert:'端末内で変換してダウンロード',downloadLocal:'出力はこの端末のブラウザーで生成されます。ダウンロード後、下の手順でインポートしてください。',
    privacyHeading:'アカウントはあなたの手元に。',privacyLead:'ゲームの認証情報やセーブ内容を収集・アップロードしたり、サーバーに保存したりしません。',privacyTitle:'プライバシーについて',
    privacyData:'選択したファイル、貼り付けた JSON、認証情報（username・token・udid・旧形式の password）、識別用フィンガープリントと変換結果は、この端末のブラウザー内で処理し、サーバーには送信しません。',
    privacyRetention:'アカウントをアップロードする機能はありません。内容をデータベース、ブラウザーの永続ストレージ、アクセス解析、エラーログに保存しません。「クリア」またはページを離れると表示内容と参照を削除し、ダウンロードリンクを無効にします。保存済みファイルはご自身で管理してください。',
    privacyPreference:'「次回から表示しない」は、この端末にコミュニティ案内の設定だけを保存します。アカウント内容は保存しません。',
    networkSummary:'通信の範囲と確認方法',networkText:'公開ウェブ版は登録・ログイン不要です。ページ表示には通常の読み込みやホスティングのアクセス記録が発生しますが、変換は端末内で行います。手順・Bilibili・コミュニティのリンクは外部サイトを開きます。',
    verifyText:'ページの読み込み後に通信を切って変換するか、オフライン版をご利用ください。オフラインファイルには変換コードとスタイルがすべて含まれ、変換用部品をサーバーから取得する必要はありません。',
    offlineDownload:'オフライン版をダウンロード',offlineNote:'保存後にブラウザーで開くと、通信なしで変換できます。',offlineReady:'オフライン版 · 変換コードをすべて同梱',offlineLocalNote:'ファイルは端末内で処理し、変換に通信は不要です。',
    nextEyebrow:'次のステップ',guideTitle:'ダウンロード後のインポート手順',step:'手順 {count}',
    steamHeading:'Steam ログインを使っていますか？',steamText:'Steam の認証情報をモバイル用ファイルには変換できません。Android または iOS でログイン可能な Crows アカウントを作り、公式サイトのアカウント統合機能で進行状況を移してください。',steamLink:'公式アカウントページを開く',
    aboutHeading:'何を変換するツールですか？',aboutText:'Crows オンラインアカウントのログインバックアップを変換します。キャラクターの進行状況はゲームサーバーに保存されています。オフライン版のキャラクター、旧公式サーバーのセーブ、2 アカウントの統合には対応するツールや公式機能が必要です。',
    formatSummary:'PC Nightfall 形式について',formatText:'Android・iOS のアカウント JSON と Nightfall 標準バックアップ ZIP を相互変換できます。モバイルから PC への変換では元のスクリプトの規則で同じローカル設定を 2 つ生成し、既存の PC バックアップは元の設定を保持します。username・token・udid は変わりません。ログイン互換性はランチャーとサーバーのバージョンに依存します。',
    footerName:'卟啉君のツール箱 · SMC セーブ中継所',footerCompatibility:'形式参照：Crows アカウント / Nightfall 1.8.1 · 2026-11-29',
    communityOpen:'卟啉君をフォロー / コミュニティ',promoTitle:'卟啉君と一緒に遊ぼう',promoText:'手順・配信・ツール更新をチェック。「卟啉君的修饰基团」ファンコミュニティにもぜひご参加ください。',
    bilibili:'Bilibili で卟啉君をフォロー',channel:'ファンチャンネルに参加',dontShow:'次回から表示しない',continueConvert:'変換を続ける',close:'閉じる',
    empty:'ファイルはまだ選択されていません',reading:'バックアップを読み込み・検証中…',ready:'バックアップを確認しました。変換できます。',multipleStatus:'{count} 個のスナップショットが見つかりました。選択してください。',
    snapshotCount:'{count} 個のアカウントスナップショット',selectAccount:'使用するアカウントを選択',selectNote:'変換前に正しいアカウントを選択してください。',
    savedTime:'保存日時：{time}',knownCredentials:'完全な認証情報を確認しました。token は表示しません。',identityLabel:'識別用フィンガープリント',
    kindGeneric:'汎用アカウント JSON',kindLegacy:'旧形式アカウント JSON',kindNightfall:'Nightfall スナップショット',kindZip:'ZIP 内のアカウント JSON',
    demoKind:'デモデータ · 自分のバックアップに変更してください',demoStatus:'これはデモデータです。アカウントを移すには自分のバックアップを読み込んでください。',
    oneFile:'一度に 1 つのバックアップを選択してください。',fileTooLarge:'8 MB を超えています。ゲームのインストーラーではなくアカウントバックアップを選択してください。',
    readFailed:'読み込めませんでした。元のバックアップを選び直してください。',convertFailed:'変換結果を検証できませんでした。元のバックアップを読み込み直してください。',
    converting:'端末内で変換中…',convertedStatus:'変換が完了しました。自動ダウンロードされない場合は保存リンクを使ってください。',saveFile:'{filename} を保存',
    resultNote:'識別用フィンガープリントは変わっていません。下の {platform} 手順でインポートしてください。',
    jsonTooLarge:'JSON が 64 KB を超えています。単一アカウントのバックアップを選んでください。',invalidJson:'JSON の形式が無効、または項目が重複しています。バックアップを再度エクスポートしてください。',
    invalidLogin:'username、64 桁の 16 進 token、udid が必要です。プレイヤー番号や Steam ID だけでは変換できません。',
    credentialConflict:'token と旧形式 password が一致しないため、出力を生成しませんでした。',invalidZip:'ZIP が破損しているか未対応形式です。ゲームリソースではなくアカウントのバックアップ ZIP を選んでください。',
    unsupportedZip:'このブラウザーでは ZIP を展開できません。端末で展開して login.json を選択してください。',
    invalidNightfall:'Nightfall スナップショットが不完全、または検証に失敗しました。ランチャーから再度エクスポートしてください。',largeBackup:'バックアップが大きすぎるかスナップショットが多すぎます。必要なアカウントを個別にエクスポートしてください。',
    guideLinkAndroid:'Android のインストール・アカウント手順',guideLinkIOS:'iOS インストールページ',guideLinkPC:'PC のバックアップ・復元手順'
  },
  ko: {
    title:'SMC 세이브 브리지 · 卟啉君 도구함',description:'브라우저에서 SMC Crows의 PC, Android, iOS 계정 백업을 로컬로 변환합니다.',
    brand:'卟啉君',brandSub:'도구함 / SMC',navGuides:'가져오기 안내',navPrivacy:'개인정보 안내',language:'언어',
    hero1:'기기를 바꿔도,',hero2:'메카와의 여정은',hero3:'계속됩니다.',heroText:'PC, Android, iOS 사이에서 SMC Crows 계정을 옮겨 보세요. 백업을 선택하고 형식을 변환한 뒤 게임으로 가져오면 됩니다.',
    localBadge:'브라우저 안에서 처리하며 계정을 업로드하지 않습니다',sourceTitle:'백업 선택',demo:'예제 사용',clear:'비우기',
    localNotice:'파일 읽기와 변환은 이 기기에서 이루어집니다. 파일과 계정 인증 정보를 서버에 업로드하지 않습니다.',viewStatement:'안내 보기',
    chooseDrop:'파일을 선택하거나 여기에 놓으세요',acceptedFiles:'계정 JSON / Nightfall 백업 ZIP · 최대 8 MB',chooseFile:'백업 파일 선택',
    pasteSummary:'JSON 내용 붙여넣기',jsonLabel:'계정 JSON',jsonPlaceholder:'계정 백업 JSON을 여기에 붙여 넣으세요',readContent:'JSON 읽기',
    chooseSnapshot:'변환할 스냅샷 선택',targetTitle:'어느 기기에서 사용할까요?',sameAccount:'같은 계정',android:'Android',ios:'iPhone / iPad',pc:'Windows PC',
    outputLabel:'출력 파일',keepIdentity:'원래 username, token, udid를 유지합니다.',nativeKeep:'기존 PC 설정과 계정 인증 정보를 유지합니다.',
    nativeGenerate:'Nightfall의 원래 규칙으로 PC 로컬 설정을 만듭니다. 계정 인증 정보는 바뀌지 않습니다.',nativeOption:'Nightfall 기본 ZIP (해제하면 일반 JSON 내보내기)',
    convert:'로컬 변환 및 다운로드',downloadLocal:'이 기기의 브라우저에서 결과를 생성합니다. 다운로드한 뒤 아래 안내에 따라 가져오세요.',
    privacyHeading:'계정은 여러분의 기기에 남습니다.',privacyLead:'이 도구는 게임 계정 인증 정보와 세이브 내용을 수집, 업로드하거나 서버에 저장하지 않습니다.',privacyTitle:'개인정보 처리 안내',
    privacyData:'선택한 파일, 붙여 넣은 JSON, 계정 인증 정보(username, token, udid 및 구형 password), 식별 지문과 변환 결과는 현재 기기의 브라우저에서만 처리하며 서버에 전송하지 않습니다.',
    privacyRetention:'계정 업로드 기능이 없습니다. 계정 내용을 데이터베이스, 브라우저 영구 저장소, 통계 또는 오류 로그에 저장하지 않습니다. 비우기를 누르거나 페이지를 떠나면 표시 내용과 메모리 참조를 지우고 다운로드 링크를 해제합니다. 이미 저장한 파일은 직접 관리해 주세요.',
    privacyPreference:'“다시 표시하지 않기”는 이 기기에 커뮤니티 안내 설정 하나만 저장하며 계정 내용은 저장하지 않습니다.',
    networkSummary:'네트워크 사용 범위와 확인 방법',networkText:'공개 웹 버전은 가입이나 로그인이 필요 없습니다. 페이지를 열면 일반적인 웹 로딩 및 호스팅 접속 기록이 발생하지만 계정 변환은 로컬에서 이루어집니다. 안내, Bilibili, 채널 링크는 해당 외부 웹사이트를 엽니다.',
    verifyText:'페이지 로딩 후 네트워크를 끊고 변환하거나 오프라인 버전을 다운로드할 수 있습니다. 오프라인 파일에는 모든 변환 코드와 스타일이 포함되어 서버에서 변환 구성 요소를 불러올 필요가 없습니다.',
    offlineDownload:'오프라인 버전 다운로드',offlineNote:'저장한 파일을 브라우저로 열면 인터넷 없이 변환할 수 있습니다.',offlineReady:'오프라인 버전 · 모든 변환 코드 포함',offlineLocalNote:'파일은 기기에서 처리하며 변환에 인터넷이 필요 없습니다.',
    nextEyebrow:'다음 단계',guideTitle:'다운로드 후에는 이렇게 하세요',step:'단계 {count}',
    steamHeading:'Steam으로 로그인하나요?',steamText:'Steam 인증 정보는 모바일 계정 파일로 변환할 수 없습니다. Android 또는 iOS에서 로그인 가능한 Crows 계정을 만든 뒤 공식 사이트의 계정 병합 기능으로 게임 진행 상황을 옮겨 주세요.',steamLink:'공식 계정 페이지 열기',
    aboutHeading:'무엇을 변환하나요?',aboutText:'Crows 온라인 계정의 로그인 백업을 변환합니다. 캐릭터 진행 상황은 게임 서버에 저장됩니다. 오프라인 캐릭터 세이브, 과거 공식 서버 세이브, 두 계정의 진행 상황 병합에는 해당 도구나 공식 사이트 기능이 필요합니다.',
    formatSummary:'PC Nightfall 형식 안내',formatText:'Android 및 iOS 계정 JSON과 Nightfall 기본 백업 ZIP을 양방향으로 변환합니다. 모바일에서 PC로 변환할 때는 원래 스크립트 규칙으로 동일한 로컬 설정 두 개를 만들며, 기존 PC 백업의 설정은 유지합니다. username, token, udid는 바뀌지 않습니다. 로그인 호환성은 런처와 서버 버전에 따라 달라집니다.',
    footerName:'卟啉君 도구함 · SMC 세이브 브리지',footerCompatibility:'형식 기준: Crows 계정 / Nightfall 1.8.1 · 2026-11-29',
    communityOpen:'卟啉君 팔로우 / 채널 참여',promoTitle:'卟啉君과 함께 즐겨요',promoText:'새 안내, 방송, 도구 업데이트를 확인하고 “卟啉君的修饰基团” 팬 채널에도 참여해 주세요.',
    bilibili:'Bilibili에서 卟啉君 팔로우',channel:'팬 채널 참여',dontShow:'이 안내 다시 표시하지 않기',continueConvert:'변환 계속하기',close:'닫기',
    empty:'아직 파일을 선택하지 않았습니다',reading:'백업을 읽고 확인하는 중…',ready:'백업 확인 완료. 변환할 수 있습니다.',multipleStatus:'스냅샷 {count}개를 찾았습니다. 변환할 항목을 선택하세요.',
    snapshotCount:'계정 스냅샷 {count}개',selectAccount:'필요한 계정 선택',selectNote:'변환하기 전에 올바른 계정을 선택하세요.',
    savedTime:'스냅샷 저장 시각: {time}',knownCredentials:'전체 계정 인증 정보를 확인했습니다. token은 표시하지 않습니다.',identityLabel:'계정 식별 지문',
    kindGeneric:'일반 계정 JSON',kindLegacy:'구형 계정 JSON',kindNightfall:'Nightfall 계정 스냅샷',kindZip:'ZIP 안의 계정 JSON',
    demoKind:'예제 데이터 · 본인 백업을 사용하세요',demoStatus:'현재 예제 데이터입니다. 계정을 옮기려면 본인의 백업을 불러오세요.',
    oneFile:'계정 백업은 한 번에 하나씩 선택하세요.',fileTooLarge:'파일이 8 MB를 초과합니다. 게임 설치 파일이 아닌 계정 백업을 선택하세요.',
    readFailed:'백업을 읽지 못했습니다. 원본 파일을 다시 선택하세요.',convertFailed:'변환 결과를 확인하지 못했습니다. 원본 백업을 다시 불러와 시도하세요.',
    converting:'기기에서 변환하는 중…',convertedStatus:'변환 완료. 자동 다운로드가 시작되지 않으면 저장 링크를 누르세요.',saveFile:'{filename} 저장',
    resultNote:'변환 전후 계정 식별 지문이 같습니다. 아래 {platform} 안내에 따라 가져오세요.',
    jsonTooLarge:'JSON이 64 KB를 초과합니다. 단일 계정 백업을 선택하세요.',invalidJson:'JSON 형식이 잘못되었거나 중복 필드가 있습니다. 계정 백업을 다시 내보내세요.',
    invalidLogin:'username, 64자리 16진수 token, udid가 필요합니다. 플레이어 번호나 Steam ID만으로는 변환할 수 없습니다.',
    credentialConflict:'token과 구형 password가 일치하지 않아 파일을 생성하지 않았습니다.',invalidZip:'ZIP이 손상되었거나 지원하지 않는 형식입니다. 게임 리소스가 아닌 계정 백업 ZIP을 선택하세요.',
    unsupportedZip:'이 브라우저는 해당 ZIP을 풀 수 없습니다. 기기에서 압축을 푼 뒤 login.json을 선택하세요.',
    invalidNightfall:'Nightfall 스냅샷이 불완전하거나 검증에 실패했습니다. 런처에서 다시 내보내세요.',largeBackup:'백업이 너무 크거나 스냅샷이 너무 많습니다. 필요한 계정만 따로 내보내세요.',
    guideLinkAndroid:'Android 설치 및 계정 안내',guideLinkIOS:'iOS 설치 페이지',guideLinkPC:'PC 계정 백업 및 복원 안내'
  }
};

export const GUIDES = {
  'zh-CN': {
    android:[['先备份当前账号','关闭游戏，在 Crows Setup 中使用 Back up my account 保存当前账号。'],['导入转换后的文件','打开 Setup 的 Import account backup，选择下载的 smc_login.json。手动安装包的路径为 Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json。'],['进游戏核对角色','重新打开 Crows，确认玩家昵称与编号，再继续游戏。']],
    ios:[['关闭游戏并保留旧备份','从多任务界面退出游戏，在“文件”App 中把现有 smc_login.json 另存一份。'],['放入游戏文稿目录','在“文件”App 打开“我的 iPhone / iPad”中的 Super Mecha Champions 文件夹，用下载的 smc_login.json 替换同名文件，不要放进子文件夹。'],['重新启动游戏','核对玩家昵称与编号。如果“文件”中没有游戏文件夹，先启动一次对应安装包。']],
    pc:[['先保存电脑上的账号','关闭游戏，使用 Nightfall 的账号备份功能保存当前账号 ZIP。'],['导入 Nightfall 备份','在账号恢复窗口点击 Import backup ZIP，选择下载的 smc-nightfall-account.zip。'],['选择账号并恢复','选中导入的账号，点击 Restore selected，再进游戏核对昵称与编号。通用 JSON 用于 package/Documents/smc_login.json，不能直接用于 ZIP 导入。']]
  },
  'zh-TW': {
    android:[['先備份目前帳號','關閉遊戲，在 Crows Setup 使用 Back up my account 儲存目前帳號。'],['匯入轉換後的檔案','開啟 Setup 的 Import account backup，選擇下載的 smc_login.json。手動安裝包的路徑為 Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json。'],['進遊戲核對角色','重新開啟 Crows，確認玩家暱稱與編號後再繼續遊戲。']],
    ios:[['關閉遊戲並保留舊備份','從多工畫面退出遊戲，在「檔案」App 將現有 smc_login.json 另存一份。'],['放入遊戲文件目錄','在「檔案」App 開啟「我的 iPhone / iPad」中的 Super Mecha Champions 資料夾，以下載的 smc_login.json 取代同名檔案，不要放入子資料夾。'],['重新啟動遊戲','核對玩家暱稱與編號。若「檔案」中沒有遊戲資料夾，請先啟動一次對應安裝包。']],
    pc:[['先儲存電腦上的帳號','關閉遊戲，使用 Nightfall 的帳號備份功能儲存目前帳號 ZIP。'],['匯入 Nightfall 備份','在帳號還原視窗點選 Import backup ZIP，選擇下載的 smc-nightfall-account.zip。'],['選擇帳號並還原','選取匯入的帳號，點選 Restore selected，再進遊戲核對暱稱與編號。通用 JSON 用於 package/Documents/smc_login.json，不能直接用於 ZIP 匯入。']]
  },
  en: {
    android:[['Back up the current account','Close the game. In Crows Setup, use Back up my account to save the account currently on this device.'],['Import the converted file','Open Import account backup in Setup and choose the downloaded smc_login.json. Manual installs use Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json.'],['Check your character in game','Reopen Crows and confirm the player name and number before continuing.']],
    ios:[['Close the game and keep a backup','Quit the game from the app switcher. In Files, save a separate copy of the existing smc_login.json.'],['Place it in the game documents folder','In Files, open On My iPhone / iPad, then Super Mecha Champions. Replace smc_login.json with the downloaded file; do not put it in a subfolder.'],['Reopen the game','Check the player name and number. If the game folder is missing from Files, launch the installed game once first.']],
    pc:[['Back up the account on this PC','Close the game and use Nightfall to save the current account as a backup ZIP.'],['Import the Nightfall backup','In the account restore window, choose Import backup ZIP and select the downloaded smc-nightfall-account.zip.'],['Select the account and restore','Choose the imported account and select Restore selected. Check the player name and number in game. Generic JSON is for package/Documents/smc_login.json and cannot be used with ZIP import.']]
  },
  ja: {
    android:[['現在のアカウントをバックアップ','ゲームを閉じ、Crows Setup の Back up my account で現在のアカウントを保存します。'],['変換したファイルをインポート','Setup の Import account backup を開き、ダウンロードした smc_login.json を選びます。手動インストール版の保存先は Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json です。'],['ゲームでキャラクターを確認','Crows を開き直し、プレイヤー名と番号を確認してから続けてください。']],
    ios:[['ゲームを閉じて元のバックアップを保存','アプリ切り替え画面からゲームを終了し、「ファイル」で既存の smc_login.json を別名保存します。'],['ゲームの書類フォルダーに配置','「ファイル」の「この iPhone / iPad 内」から Super Mecha Champions を開き、smc_login.json をダウンロードしたファイルに置き換えます。サブフォルダーには入れないでください。'],['ゲームを再起動','プレイヤー名と番号を確認します。「ファイル」にフォルダーがなければ、先にゲームを一度起動してください。']],
    pc:[['PC のアカウントをバックアップ','ゲームを閉じ、Nightfall で現在のアカウントを ZIP に保存します。'],['Nightfall バックアップをインポート','アカウント復元画面で Import backup ZIP を選び、smc-nightfall-account.zip を開きます。'],['アカウントを選択して復元','インポートしたアカウントを選び Restore selected を押します。ゲーム内で名前と番号を確認してください。汎用 JSON は package/Documents/smc_login.json 用で、ZIP インポートには使えません。']]
  },
  ko: {
    android:[['현재 계정 먼저 백업','게임을 닫고 Crows Setup의 Back up my account로 현재 기기의 계정을 저장하세요.'],['변환한 파일 가져오기','Setup의 Import account backup에서 다운로드한 smc_login.json을 선택하세요. 수동 설치 경로는 Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json입니다.'],['게임에서 캐릭터 확인','Crows를 다시 열고 플레이어 이름과 번호를 확인한 뒤 계속하세요.']],
    ios:[['게임 종료 및 기존 백업 보관','앱 전환 화면에서 게임을 종료한 뒤 파일 앱에서 기존 smc_login.json의 사본을 따로 저장하세요.'],['게임 문서 폴더에 넣기','파일 앱의 나의 iPhone / iPad에서 Super Mecha Champions 폴더를 열고 다운로드한 smc_login.json으로 같은 이름의 파일을 교체하세요. 하위 폴더에는 넣지 마세요.'],['게임 다시 실행','플레이어 이름과 번호를 확인하세요. 파일 앱에 게임 폴더가 없다면 설치한 게임을 먼저 한 번 실행하세요.']],
    pc:[['PC의 현재 계정 백업','게임을 닫고 Nightfall 계정 백업 기능으로 현재 계정을 ZIP으로 저장하세요.'],['Nightfall 백업 가져오기','계정 복원 창에서 Import backup ZIP을 누르고 smc-nightfall-account.zip을 선택하세요.'],['계정 선택 및 복원','가져온 계정을 선택하고 Restore selected를 누른 뒤 게임에서 이름과 번호를 확인하세요. 일반 JSON은 package/Documents/smc_login.json용이며 ZIP 가져오기에 사용할 수 없습니다.']]
  }
};

export function detectLocale(languages, requested) {
  if (LOCALES.some(item=>item[0]===requested)) return requested;
  for (const language of languages || []) {
    const value=language.toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(value)) return 'zh-TW';
    if (value.startsWith('zh')) return 'zh-CN';
    if (value.startsWith('ja')) return 'ja';
    if (value.startsWith('ko')) return 'ko';
    if (value.startsWith('en')) return 'en';
  }
  return 'en';
}
export function translate(locale,key,values={}) {
  const template=MESSAGES[locale]?.[key] ?? MESSAGES.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g,(_,name)=>String(values[name] ?? ''));
}
export function errorKey(error) {
  const message=error?.name==='SaveError'?error.message:'';
  if (/JSON 文件超过/.test(message)) return 'jsonTooLarge';
  if (/超过 8 MB/.test(message)) return 'fileTooLarge';
  if (/过大|过多|太多/.test(message)) return 'largeBackup';
  if (/不能解压/.test(message)) return 'unsupportedZip';
  if (/token 与 password/.test(message)) return 'credentialConflict';
  if (/username|token|udid|密码字段|账号备份应/.test(message)) return 'invalidLogin';
  if (/Nightfall/.test(message)) return 'invalidNightfall';
  if (/ZIP/.test(message)) return 'invalidZip';
  if (/JSON|UTF-8/.test(message)) return 'invalidJson';
  return 'convertFailed';
}
