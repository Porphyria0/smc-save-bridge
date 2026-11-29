# SMC Save Bridge / SMC 存档中转站

Browser-local account backup conversion for Android, iOS and PC Nightfall.

**This project was created with ChatGPT through Vibe Coding.**

**本项目由 ChatGPT 通过 Vibe Coding 制作。**

[Open the converter (Coze)](https://kt8dcpfvjk.coze.site/) · [Mirror](https://porphyria0.github.io/smc-save-bridge/) · [Offline HTML](https://kt8dcpfvjk.coze.site/smc-save-bridge-offline.html) · [卟啉君 on Bilibili](https://space.bilibili.com/226055035) · [Join 卟啉君的修饰基团](https://pd.qq.com/s/e3dvw5jey0)

## Languages

简体中文 · 繁體中文 · English · 日本語 · 한국어. The interface detects your browser language; use the selector to change it.

## Use

1. Open the website, or download the standalone HTML from Releases and open it locally.
2. Select an account JSON or Nightfall backup ZIP, then choose the destination platform.
3. Click Convert. The community prompt includes links to follow 卟啉君 and join the fan channel. Choose Continue conversion; following or joining is optional. Check Do not show again to remember this preference.
4. Import the generated file using the guide shown for your destination.

Android and iOS use `smc_login.json`. PC Nightfall can export a native account ZIP with its two local profile INI files. Existing Nightfall profiles are preserved. Steam sign-in accounts use the upstream account-merge process; this tool does not generate Steam credentials. This converts account backup formats, not offline character saves or official-server progress.

## Privacy

Account data is processed in browser memory. No account upload, analytics, external scripts or account storage is used. The single localStorage key `smc-save-bridge:hide-community-prompt` stores only the boolean community-prompt preference. Clearing the page releases loaded accounts and generated download URLs. Hosting may produce normal page access logs. Your downloaded backup still contains login credentials; keep it private.

The offline HTML contains all conversion code and styles. Conversion does not need internet access; opening community and upstream guide links does.

## 开始使用

选择账号备份，选好目标平台，点击转换。弹窗提供关注 B 站卟啉君、加入「卟啉君的修饰基团」的入口；点击“继续转换”即可，也可以勾选“不再显示”。网页和离线版均在本机处理，不上传账号内容。

## Development

Node.js 20 or newer:

```sh
npm install
npm run build
npm run dev
```

Open `http://127.0.0.1:4173`. The build checks all five translation dictionaries, interpolation placeholders and platform guides, bundles `web/app.js`, and generates `dist/smc-save-bridge-offline.html` with an inline CSP. `dist/index.html` and `dist/style.css` are source templates. `docs/` contains the published static build for GitHub Pages.

Core regression checks for developers: `npm test`. The multilingual release was built and statically checked; cross-device acceptance is performed separately.

## Format references

- [Android setup](https://smc.horsecock.art/android)
- [Nightfall accounts](https://irfanfahmi.com/smc/accounts/)
- [Nightfall 1.8.1 release](https://github.com/l3al3y/smc-crows-downloads/releases/tag/smc-windows-nightfall-1.8.1-20261018)

ZIP encoding uses fflate 0.8.2; its MIT license is included in `THIRD_PARTY_NOTICES.txt` and the standalone HTML. This repository contains only converter source, synthetic regression tests and public build output. No game resources, installation directories or personal account backups are included.
