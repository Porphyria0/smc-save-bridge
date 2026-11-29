# SMC账号三端转换｜安卓、iOS与PC Nightfall

换手机、换电脑，把自己的账号备份转换后带过去。这次把网页版、离线版和源码都整理在这里。

本项目由 ChatGPT 通过 Vibe Coding 制作。

## 一、工具入口

[在线转换器（扣子）](https://kt8dcpfvjk.coze.site/)

[离线HTML直接下载](https://kt8dcpfvjk.coze.site/smc-save-bridge-offline.html)

[原站备用入口](https://smc-save-bridge.prophyrin.chatgpt.site/)

[备用网页版（GitHub Pages）](https://porphyria0.github.io/smc-save-bridge/)

[离线版下载](https://github.com/Porphyria0/smc-save-bridge/releases/tag/v1.2.0)

[GitHub源码](https://github.com/Porphyria0/smc-save-bridge)

在线版用系统浏览器打开。离线版在发布页的Assets中下载HTML，或下载离线ZIP、解压后打开里面的HTML；转换组件都在文件内，断网也能用。支持简体中文、繁體中文、English、日本語、한국어，右上角可切换。

## 二、先准备源设备的账号备份

安卓：在Crows Setup里点Back up my account，保存导出的账号JSON。

iPhone／iPad：彻底退出游戏，在“文件”App→“我的iPhone／iPad”→Super Mecha Champions里复制`smc_login.json`。

PC Nightfall：关闭游戏，在启动器账号备份／恢复窗口导出当前账号ZIP。若ZIP里有多个快照，转换器会让你选择要用的账号。

源设备和目标设备原有的备份都先各存一份，留在游戏目录之外。

## 三、转换时怎么选

1．打开在线转换器或离线HTML，选择刚才的JSON／Nightfall备份ZIP，也可以粘贴JSON后点“读取内容”。每次一个文件，最大8MB。

2．有多个快照时选中自己的账号，再选择目标设备：安卓、iPhone／iPad或Windows PC。

3．转到PC Nightfall时保持“Nightfall原生ZIP”勾选，生成`smc-nightfall-account.zip`；转到安卓／iOS则生成`smc_login.json`。

4．点“本地转换并下载”。关注提示里可直接点“继续转换”，下方可勾选“不再显示”。若浏览器没自动保存，点转换结果中的保存链接。

5．把生成的文件通过数据线或你自己的文件传输方式送到目标设备，再按下一节导入。

## 四、三个目标平台怎么导入

安卓←iOS／PC

关闭游戏，打开Crows Setup→Import account backup，选择转换后的`smc_login.json`，再启动游戏核对昵称和玩家编号。

手动安装包使用的文件位置为：`Android/data/com.netease.g93na/files/netease/smc/Documents/smc_login.json`。安卓系统限制访问该目录时，优先用Setup导入入口。

iOS←安卓／PC

从多任务界面退出游戏。在“文件”App→“我的iPhone／iPad”→Super Mecha Champions中，用转换后的`smc_login.json`替换同名文件；直接放在该文件夹内，不要再套子文件夹。没有游戏文件夹时先启动一次对应安装包，再退出操作。重新打开游戏，核对昵称和玩家编号。

PC Nightfall←安卓／iOS

关闭游戏，在启动器账号恢复窗口点击Import backup ZIP，选择转换后的`smc-nightfall-account.zip`；选中导入的账号，再点Restore selected。恢复后进游戏核对昵称和玩家编号。

手机转PC时工具会生成Nightfall配套的两份本地INI；从已有Nightfall备份转换时保留原配置。通用JSON用于游戏目录`package/Documents/smc_login.json`，不能拿JSON直接点ZIP导入。

因此安卓↔iOS、安卓↔PC、iOS↔PC都按“源设备导出→选择目标转换→目标设备导入”来做。

## 五、本地处理，不上传账号

你选的文件、粘贴的JSON、账号凭据和转换结果都只在当前设备的浏览器内存中处理；转换器没有账号上传接口，不把账号内容写到服务器、数据库、浏览器持久存储、统计或错误日志。

网页加载完成后可以断网转换，离线HTML也可以直接断网使用。点击“清空”或离开页面会清除显示并释放内存引用；已下载的文件仍保存在你选择的位置。“不再显示”只记住弹窗开关，不保存账号。

打开在线网页会有正常的网页加载和托管访问记录；点击外部教程、B站或频道链接会访问对应网站。源码可在上面的GitHub仓库查看。账号备份里含登录凭据，文件留给自己，不要公开发到群里或评论区。

## 六、用途与版本

转换的是Crows在线账号的登录备份，角色进度仍由游戏服务器保存；换格式时保留同一账号的username、token和udid。离线角色存档、原官服存档和两个账号的进度合并不走这个转换流程。

Steam登录账号先在安卓或iOS建立可登录的Crows账号，再走官网账号合并入口：[官网账号合并](https://irfanfahmi.com/smc/accounts/)

版本：v1.2.0｜兼容依据：Nightfall 1.8.1及Crows账号JSON｜更新：2026-11-29
