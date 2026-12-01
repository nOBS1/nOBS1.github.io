# PANDA MODS 单机修改器库

[访问站点](https://nobs1.github.io/) · [修改器下载与版本记录](https://github.com/nOBS1/nOBS1.github.io/releases)

GitHub Pages 从 `main` 分支根目录直接发布。首页展示[《电商大亨》](https://store.steampowered.com/app/4249850/?l=schinese)的 26 项修改器。支持游戏 v1.1.3，理论支持后续更新。修改器文件版本为 `1.0.0.0`，搜索入口在 `library.html`。

## 更新下载

1. 在 GitHub Releases 创建新版本，上传要分发的 EXE。
2. 用 `Get-FileHash -Algorithm SHA256` 核对 EXE，并更新 `index.html` 的下载地址、版本号、文件大小和校验值。热键列表与对应发行版保持一致。
3. 如果添加新游戏，将游戏详情页和封面加入站点，并在 `library.html` 添加入口。
4. 推送到 `main` 后 GitHub Pages 会自动更新。

封面为原创 AI 生成的城市经营主题插画。网站使用的 Bootstrap Icons 按 MIT 许可分发，许可文件位于 `assets/bootstrap-icons-LICENSE.txt`。
