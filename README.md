# 学术个人主页

基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)（上游提交 `2cc1577`）。使用 Jekyll 构建，主题许可见 [LICENSE](LICENSE)。

## 更新内容

- `_config.yml` 保存姓名、单位、邮箱与头像。创建 `images/` 目录并放入照片，把 `author.avatar` 改为照片路径，例如 `images/avatar.jpg`。Google Scholar 填完整个人资料 URL，GitHub 填用户名。
- `_pages/about.md` 保存两种语言的简介、动态、论文、学术活动和教育经历。将示例信息替换成正式内容后即可发布。
- `_data/navigation.yml` 保存中英文菜单和章节锚点。修改章节 ID 时同步修改菜单的 `id`。

## 本地预览

在有 Ruby 和 Bundler 的环境中运行。Windows 可使用带 DevKit 的 [RubyInstaller](https://rubyinstaller.org/downloads/)。

```powershell
bundle install
bundle exec jekyll serve
```

打开 [http://localhost:4000/](http://localhost:4000/)。修改 `_config.yml` 后重启 Jekyll。也可以用 `bundle exec jekyll build` 生成 `_site/`。

本地已有 `_site/` 时，可以运行 `python -m http.server 4000 --bind 127.0.0.1 --directory _site` 预览上一次的构建结果。

## 发布到 GitHub Pages

1. 创建名为 `你的用户名.github.io` 的公开仓库。
2. 在 `_config.yml` 将 `url` 改为 `https://你的用户名.github.io`，保留 `baseurl: ""`。如果用普通仓库名（如 `homepage`），将 `baseurl` 改为 `"/homepage"`。
3. 将本目录的源码提交并推送到 `main`。如果使用 GitHub 网页上传，请保留目录结构。
4. 在仓库 **Settings → Pages** 选择 **Deploy from a branch**，分支选 `main`，目录选 **/ (root)**。部署成功后，从 Pages 页面打开站点。

站点地址为 `https://你的用户名.github.io/`，普通仓库则为 `https://你的用户名.github.io/仓库名/`。
