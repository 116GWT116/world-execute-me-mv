# world.execute(me);

**一部以 Galgame 界面与复古版画视觉讲述「明天再见」的音乐二创 MV。**

《world.execute(me);》是高炜彤的个人课程作品。故事围绕一次看似普通的存档与告别展开：玩家说「また明日」，游戏中的她却把离开理解成永别，并试图把今天无限延长。

**完整作品：15 幕 · 86 镜 · 03:31.967 · 1920×1080 · 60 fps**

**正式成片下载：** [GitHub Releases · v1.0 Complete Edition](https://github.com/116GWT116/world-execute-me-mv/releases/tag/v1.0)

> 观看提示：约 02:42 有快速明暗闪烁。

## 项目内容

本仓库按一个完整 MV 项目整理，**第 14–15 幕属于全片结尾，不作为独立作品或单独发布内容。**

- `PROMPTS.md`：完整分镜、镜头说明与创作设定。
- `renderer/`：WebGL2 渲染引擎、场景、角色素材、音频特征与预览工具。
- `production/`：后段制作源码、渲染脚本与工程复现说明。
- `images/`：项目展示图片。
- [PROJECT_STATUS.md](PROJECT_STATUS.md)：仓库内容、正式成片与发布状态。

## 视觉与叙事

- 歌词融入对话选项、存档名称与系统提示，让歌曲成为游戏叙事的一部分。
- 黑、白、橙三色套印结合工程制图、复古窗口与程序界面。
- 以光标、镜头运动、排版和界面变化表达角色的依赖与越界。

## 本地预览

需要 Node.js 与 npm。按 `renderer/config.json` 准备本地音频和歌词文件，再运行：

```bash
cd renderer
npm ci
npm run lyrics
npm run preview
```

全片复现涉及不同阶段的渲染脚本、字体和本地输入，具体说明见 [制作说明](production/README.md)。仓库源码不包含原曲及完整歌词。正式完整母版已作为 v1.0 Release 附件独立发布；开发构建候选版与正式母版存在部分视觉差异，请以 Release 中的正式成片为准。

## 作品与版权

- 创作、分镜与视觉设计：**高炜彤**。
- 原曲：Mili《world.execute(me);》。音乐及歌词版权归原权利人所有。
- 工程参考：[Nyankomint 的代码 MV 与开源工程](https://github.com/Nyankomintsu/world-execute-me-lyric-mv)。
- 本项目为非官方、非商业课程二创。代码、角色图像、字体、音乐和歌词分别适用各自的授权条件；复用或再发布前请先核对相关许可并保留必要署名。

---

本仓库的目标是保存**一套完整作品及其制作工程**，而不是拆分幕次发布。