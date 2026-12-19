# WorldMV · 云端完整构建验证

验证日期：北京时间 2026-12-20。母版文件保持原样；main 分支保持原样。

## 已验证

- [源码抽样测试](https://github.com/116GWT116/world-execute-me-mv/actions/runs/50506791770)：39 个开场代表帧与 45 个后段代表帧，Linux 软件 WebGL 与 Canvas 执行成功。
- [并行渲染](https://github.com/116GWT116/world-execute-me-mv/actions/runs/50507120549)：19 个分段作业全部成功。该运行的旧末段合成入口失败，原因是将帧范围当作抽帧参数。已在后续提交修复。
- [最终修正版验证](https://github.com/116GWT116/world-execute-me-mv/actions/runs/50508617765)：提交 `9410ddf575cc954195f98a88c14f49b62abb1454`。无五官修正版合并第十一幕共 1772 帧，末段原始画面 1496 帧。重新使用通过的 16 个开场分段和两个中段产物，全部来源为实际程序渲染。
- 最终合成任务全部成功，包括 `build.cjs --synthetic --assemble` 的帧数、尺寸、帧率、音轨时长检查和 `ffmpeg -v error -xerror -i build/WorldMV.mp4 -f null -` 的全片解码。12,718 帧、1920×1080、60 fps，目标画面时长 211.966667 秒，音频目标 9,347,730 个 44.1 kHz 采样点。
- [测试产物](https://github.com/116GWT116/world-execute-me-mv/actions/runs/50508617765/artifacts/17317164399) 包含 WorldMV.mp4、verification.json、SHA256SUMS.txt。压缩包 264,790,313 字节，ZIP SHA-256 `4a502aa006bda1da0aadf7c160424fb3f089364b181bf2f3b400c22758321b6a`，GitHub Actions 保留期 3 天。视频文件自身的摘要在压缩包内，ZIP 摘要不可用于校验裸 MP4。

## 重复构建

根目录 `npm run render` 为正常本地构建入口。先按 README 准备用户合法持有的音轨、歌词和字体。测试所用 Node.js 22、@napi-rs/canvas 0.1.80、FFmpeg、Linux SwiftShader 具体环境如工作流日志所示。原无五官包建议 Canvas 0.1.100，画面环境差异仍需对照。

[工作流](../.github/workflows/worldmv.yml) 现已改为单次运行并行生成 16+4 段，合成时仅下载同次运行的分段产物，无需依赖上述历史运行。推送该代码到 `dev/render-validation` 分支会触发完整合成输入验证。与正常构建不同，测试在干净检出中生成静音与占位歌词；不要在含有自备音频或歌词的工作目录运行 `ci/synthetic.cjs`。

## 仍需验收

- 真实音乐和歌词未传入云端，不能根据静音测试宣称与正式母版完全一致。
- Windows 原片的前 6224 帧与旧归档连播视频确认完全一致。真实输入重新渲染与母版的 86 镜逐帧比对、字幕/字形/白底/音画同步听审需要在持有母版和真实输入的设备上完成。
- 复现代码采用实际渲染的开场重新取样结尾 200 帧，并恢复原十张记忆静帧。待对照母版确认取帧画面与最终版一致。
- 发布权限及正式 Release 仍待验收。原歌曲、完整歌词、原始母版未提交至公开仓库。
