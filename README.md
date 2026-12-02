# PANDA MODS 单机修改器库

[访问站点](https://nobs1.github.io/) · [修改器下载与版本记录](https://github.com/nOBS1/nOBS1.github.io/releases)

GitHub Pages 通过 GitHub Actions 发布 `main` 分支的静态页面。首页展示[《电商大亨》](https://store.steampowered.com/app/4249850/?l=schinese)的 26 项修改器。支持游戏 v1.1.3，理论支持后续更新。修改器文件版本为 `1.0.0.0`，搜索入口在 `library.html`。

[《电竞传奇》修改器](https://nobs1.github.io/esports-legend.html)适用于 [Steam 版](https://store.steampowered.com/app/907270/?l=schinese)。当玩家在[专属 GitHub 反馈帖](https://github.com/nOBS1/nOBS1.github.io/issues/1)新增、编辑或删除留言时，网站会重新发布，并在详情页下方显示最近 10 条留言。

## 更新下载

1. 在 GitHub Releases 创建新版本，上传要分发的 EXE。
2. 用 `Get-FileHash -Algorithm SHA256` 核对 EXE，并更新对应游戏详情页的下载地址、版本号、文件大小和校验值。热键列表与对应发行版保持一致。
3. 如果添加新游戏，将游戏详情页和封面加入站点，并在 `library.html` 添加入口。
4. 推送到 `main` 后 GitHub Pages 会自动更新。

《电商大亨》封面为原创 AI 生成的城市经营主题插画。《电竞传奇》使用 Steam 提供的游戏封面。网站使用的 Bootstrap Icons 按 MIT 许可分发，许可文件位于 `assets/bootstrap-icons-LICENSE.txt`。
