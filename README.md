# world.execute(me);

**把一首歌做成一场无法退出的 Galgame。**

![成片开场：橙发角色剪影与 Galgame 游戏主菜单](images/cover.jpg)

《world.execute(me);》是高炜彤的个人课程二创 MV。玩家存档时说「また明日」，以为明天还能见面。游戏里的她却把这次离开理解成永别，开始用程序留住今天。

**15 幕 · 86 镜 · 03:31.967 · 1080p60**

> 播放提示：约 02:42 有快速明暗闪烁。

[全片创作与分镜](PROMPTS.md) · [角色剪影参考](PROMPTS.md#角色剪影参考) · [制作与复现](production/README.md)

## 从「明天见」到 NEW GAME

| 时间 | 画面 | 故事线索 |
|---|---|---|
| 00:00 | 开机，进入标题界面 | 玩家第一次按下 NEW GAME。 |
| 01:51 | 玩家关闭窗口 | 一句「また明日」留下了两种理解。 |
| 01:59 | 系统读取第四格存档 | 玩家已经离开，程序却开始回放两人的操作。 |
| 03:16 | 桌面再次出现 | 窗口关了，橙色光点还亮着。 |
| 03:26 | 标题界面重现 | 熟悉的光标再次移向 NEW GAME。这次是谁在点击？ |

## 这个版本怎么讲故事

- **把歌词变成交互。** 歌词不只出现在字幕里，也成为对话选项、存档名称和系统提示。玩家每点一次，故事就往前走一步。
- **让界面本身表达情绪。** 前半段的窗口可以对话、存档；到了 `YOU HAVE LEFT`，同一个界面却向内收窄，像是把角色困住。
- **用版画画出程序世界。** 黑、白、橙三色套印配合工程制图和复古窗口；主要用镜头、光标和排版带出动作，不靠夸张的角色表情。

## 仓库内容

- [PROMPTS.md](PROMPTS.md) 按时间顺序收录 01–86 镜，包含角色设定、构图、运镜与跨幕衔接。
- [renderer/](renderer/) 包含 WebGL2 引擎、场景、角色与版画素材、音频特征、预览及导出工具。原工程署名和授权见 [CREDITS](renderer/CREDITS.md)。
- [production/](production/) 收录独立渲染脚本、重制方案与母版校验信息。各阶段源码按同一条时间轴组织，部分为制作过程中的预览版。

## 全片构建 · 开发分支

准备 Node.js 22+、FFmpeg / ffprobe、Chrome 或 Edge。按 [配置](renderer/config.json) 提供本地 WAV 和 LRC。安装制作说明中列出的字体，在仓库根目录运行

```bash
npm install
npm run check
npm run render
```

输出到 `build/WorldMV.mp4`，再次构建会更新该文件。Windows 下浏览器启动失败可尝试 `npm run render -- --edge-batch`。检查命令仅校验镜号与时间轴。**云端完整构建已通过。** [验证记录](ci/VERIFICATION.md) 包含实际运行、帧数和解码结果。合成音轨与占位文字仅用于构建测试，仍需使用真实输入对照母版。

- 前 6,224 帧由 WebGL2 导出。后段使用 Canvas，重制段覆盖帧 6224–7538。第 9547–10654 帧使用已找回的无五官修正版。回忆窗口使用从原始源码包恢复的十张静帧。
- 末尾复用本次开场的 200 帧，再接 368 帧黑场。全片只混入一次本地音轨。分段命令留作调试。
- 参考母版只用于验收。安装 `opencv-python` 后运行 `python compare.py reference.mp4 build/WorldMV.mp4 > shots.csv`。按 PROMPTS 的百分秒时间近似划分 86 镜，报告每镜平均像素绝对差、最大帧均差、峰值位置和完全相同的帧数。编码与字体差异也会影响结果，音轨另行验收。

## 本地预览

安装 Node.js 和 npm，按 [配置](renderer/config.json) 将自行准备的 WAV、LRC 放到 `renderer/音頻&歌詞/`。在仓库根目录运行

```bash
cd renderer
npm ci
npm run lyrics
npm run preview
```

[分段渲染与验收说明](production/README.md) 列出了各段的输入和帧范围。当前提交不含整首歌曲、完整歌词或全片 MP4。整片源码已在云端使用合成输入成功生成；与原成片的逐镜一致性尚未最终验收。

## 作品信息与版权

故事改编、分镜、视觉设计及节奏迭代：**高炜彤**。制作中使用 AI 辅助生成代码及部分画面。  
原曲：[Mili《world.execute(me);》](https://projectmili.com/copyright-guidelines)；创作启发：[Nyankomint 的代码 MV 与开源工程](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)。

非官方、非商业课程二创。音乐与引用素材的权利归各自权利人。复用前请分别核对代码、音乐、歌词和图像的授权范围。
