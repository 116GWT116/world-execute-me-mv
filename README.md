# world.execute(me);

高炜彤的个人二创歌词 MV。玩家说「また明日」，准备存档离开。对游戏里的她来说，这句话却可能意味着永别。作品把两个人对同一次退出操作的理解，放进恋爱游戏的选项、存档与循环画面里。

[全片创作提示词 · 15 幕 / 86 镜](PROMPTS.md) ｜ [完整工程包](https://github.com/116GWT116/world-execute-me-mv/releases/download/v1.0/world-execute-me-mv.zip)

**[观看最终成品](https://github.com/116GWT116/world-execute-me-mv/releases/download/v1.0/final.mp4)** · 第 14–15 幕高潮强化版 · 34.40 秒 · 1920 × 1080 · 60 fps · H.264 / AAC

## 画面与制作

人物以版画剪影呈现，歌词和游戏窗口一起参与叙事。结尾重现初见时的游戏画面，让开场的问候在最后一次点击时有了另一层意思。

[制作源码及分镜说明](production/README.md) 收录云端归档的第 14–15 幕基础工程。强化版以 media/final.mp4 为准。现存源码与最终强化画面尚未逐帧核对。

## 运行基础工程

在 Linux 安装 Node.js、Python 3、FFmpeg 和制作说明列出的字体。先解压完整工程包，再在 production 目录执行以下命令。合成音轨需要自行提供原工程使用的 44.1 kHz 音频，命名为 music.mp3。

```sh
npm install --no-save @napi-rs/canvas
bash render.sh
```

输出在 production/out。仅观看作品可直接打开成片。根目录 SHA256SUMS 记录最终视频的校验值。

## 作品署名

原曲为 Mili 的《world.execute(me);》。本项目为课程二次创作，MV 的故事与画面设计署名高炜彤。音乐与引用素材的权利归各自权利人。
