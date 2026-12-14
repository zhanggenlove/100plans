# 100Plans 搜索选题与页面分工

先从 **Opus Scanner、UnzipGo Pro、Clipkey** 开始。三款产品都有能回答具体问题的图文教程，可以先改善现有内容。下表是根据[产品资料](../src/data/products.ts)和[现有文章](../src/data/posts/)整理的搜索假设，尚未用搜索量或排名数据验证。

产品页帮助访客判断工具是否适合自己，写清设备、功能、限制和获取方式。博客用一个真实例子演示步骤和结果，并在需要使用工具的地方链接到同语言产品页。相近问法合并到同一篇，避免为每个同义词另开页面。

## 已发布产品

| 产品页 | 访客可能会搜什么 | 可用文章或待补选题 |
| --- | --- | --- |
| [Opus Scanner](https://100plans.app/zh/app/opus-scanner) | iPhone 怎么把纸质合同扫成能搜索文字的 PDF？ | [扫描租约后搜索押金条款](https://100plans.app/zh/blog/scan-lease-searchable-pdf-iphone) |
| [UnzipGo Pro](https://100plans.app/zh/app/unzipgo-pro) | iPhone 怎么只解压 ZIP 里的一份文件？ | [从压缩包里单独取出行程单](https://100plans.app/zh/blog/extract-one-file-from-zip-iphone) |
| [贴心键盘 Clipkey](https://100plans.app/zh/app/clipkey) | iPhone 填表怎么按顺序粘贴多段文字？ | [用粘贴堆栈填写报名表](https://100plans.app/zh/blog/clipkey-paste-stack-iphone-forms) |
| [一期一记 Ichigo Notes](https://100plans.app/zh/app/ichigo-notes) | iPad 上怎么从 Markdown 会议笔记里找出未完成的待办？ | [用双链和搜索回看会议决定](https://100plans.app/zh/blog/ichigo-notes-markdown-meeting-notes) |
| [Zzzappy](https://100plans.app/zh/app/zzzappy) | Mac 上有没有开视频会议时会自动暂停的休息提醒？ | [休息提醒的设计思路](https://100plans.app/zh/blog/building-zzzappy)，可补会议前后的设置示例 |
| [极简汇率 WhatsRate](https://100plans.app/zh/app/whatsrate) | 出国购物时怎么用 iPhone 拍价签换算成人民币？ | [从外币价签到实际扣款](https://100plans.app/zh/blog/whatsrate-travel-budget-card-charges) |
| [Coin Focus](https://100plans.app/zh/app/coin-focus) | iPhone 上有没有能把账本存在本机的预算管理应用？ | [为什么选择本地记账](https://100plans.app/zh/blog/coin-focus-story)，可补不启用 iCloud 时的使用说明 |
| [Music Switch](https://100plans.app/zh/app/music-switch) | Apple Music 歌单转到 YouTube Music 后怎么核对现场版？ | [迁移后区分现场版和录音室版](https://100plans.app/zh/blog/playlist-transfer-live-studio-versions) |
| [桜語](https://100plans.app/zh/app/sakurago) | 日语「開く」的两种读音怎么用间隔重复来记？ | [用例句区分「あく」和「ひらく」](https://100plans.app/zh/blog/japanese-vocabulary-fsrs-aku-hiraku) |
| [禅扉](https://100plans.app/zh/app/chanfei) | Mac 怎么把一个网页设成动态桌面壁纸？ | **待补**　用一个公开网页演示设置、切换和恢复原壁纸 |
| [Moocat 输入法](https://100plans.app/zh/app/moocat) | iPhone 写英文邮件时怎么在键盘里检查语法？ | **待补**　用一封虚构的改期邮件对照原文、语法建议和最终回复 |
| [Solux Pass](https://100plans.app/zh/app/solux-pass) | iPhone 如何自动填充密码和动态验证码？ | **待补**　用示例账号演示自动填充与验证码刷新 |
| [InvoiceOpus](https://100plans.app/zh/app/invoice-opus) | 自由职业者给海外客户开商业发票时怎么扣除预付款？ | [从报价到收尾款](https://100plans.app/zh/blog/freelance-estimate-to-invoice) |
| [小期待 Soonie Days](https://100plans.app/zh/app/soonie-days) | iPhone 怎么把生日倒数和订阅续费提醒放进同一张月历？ | [生日和试用到期撞在同一天](https://100plans.app/zh/blog/soonie-days-countdowns-and-renewal-reminders) |
| [Seamroll](https://100plans.app/zh/app/seamroll) | iPhone 聊天截图怎么拼成长图才不会漏行？ | [多张截图的重叠与接缝](https://100plans.app/zh/blog/seamroll-stitch-iphone-screenshots) |
| [BLEChat](https://100plans.app/zh/app/blechat) | 音乐节没信号时 iPhone 能用蓝牙和附近朋友发消息吗？ | [蓝牙聊天能做什么、有哪些限制](https://100plans.app/zh/blog/offline-bluetooth-chat-at-festivals) |

InvoiceOpus 只演示商业单据，不能开具增值税发票。

## 多语言选题与复查

官网有中、英、日三种页面。发布前另核对应用界面语言、当地商店和第三方服务可用性。桜語目前列出简体中文界面，Moocat 列出中文和英文。Music Switch 的界面语言在产品资料和介绍页中记载不一致，核实前先用中文介绍迁移流程。

- 英语用户搜 “How do I extract one file from a ZIP on my iPhone?” 时，可用[英文教程](https://100plans.app/en/blog/extract-one-file-from-zip-iphone)演示先预览目录再取出文件。
- 日语用户搜「iPhoneで賃貸契約書を検索できるPDFにするには？」时，可用[日文教程](https://100plans.app/ja/blog/scan-lease-searchable-pdf-iphone)说明如何验证文字识别结果。

每次更新后，用 [Google Search Console](https://search.google.com/search-console) 的「网址检查」查看正式网址是否收录。积累数据后，在「效果」中按网页和国家或地区筛选，对比最近 28 天与上一个 28 天的查询、展示次数、点击次数和点击率。

- 已收录且有展示、点击偏少时，先核对搜索结果标题是否写清设备和结果，再改首段或示例。
- 多篇文章反复出现在同一个问题下时，选出回答最完整的一篇，其余页面提供相关链接。只有内容确实重复时才合并。
- 新问题持续出现时，先在原文补上能复现的步骤和截图。只有操作流程或目标明显不同，才单独写新文章。
