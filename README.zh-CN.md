<p align="center">
  <img src="docs/readme-assets/hero-wilson-torch.png" alt="Jaqen Hu / Portfolio — Wilson 手持火把的像素角色横幅" width="100%">
</p>

# Jaqen Hu / Portfolio

[English](README.md) · **简体中文**

**AI Engineering · Workflow Automation · Digital Twin & VR**

个人作品集，记录我在 AI 应用、自动化系统与虚拟交互方面的工程实践。

关注模型、数据与业务系统的连接：从知识检索、工具调用到多步骤任务执行，也包括数字孪生场景与沉浸式培训系统的设计和交付。

## <img src="docs/readme-assets/portal.png" width="26" height="26" alt="像素访问入口"> 在线访问

<p>
  <a href="https://jaqenhu-portfolio.pages.dev/"><img src="docs/readme-assets/cloudflare-entry.png" alt="国内网络入口 · Cloudflare Pages" width="290"></a>
  <a href="https://jaqenhu-portfolio.vercel.app/"><img src="docs/readme-assets/vercel-entry.png" alt="国外网络入口 · Vercel" width="290"></a>
</p>

可根据网络环境选择访问入口。

## <img src="docs/readme-assets/code.png" width="26" height="26" alt="像素终端"> 项目与实践

### <img src="docs/readme-assets/robot.png" width="24" height="24" alt=""> AI Agent 与工作流自动化

整合大模型与业务工具，构建面向企业场景的自动化工作流。

`FastGPT` · `n8n` · `FastAPI` · `Docker`

### <img src="docs/readme-assets/book.png" width="24" height="24" alt=""> RAG 知识库

结合语义检索与重排序，提供可追溯来源的企业文档问答。

`RAGFlow` · `Embedding` · `Reranker`

### <img src="docs/readme-assets/vr.png" width="24" height="24" alt=""> 数字孪生与 VR 培训

结合 BIM 与实时三维交互，构建设备操作、巡检和应急演练场景。

`Unreal Engine 5` · `BIM` · `OpenXR` · `C++`

## <img src="docs/readme-assets/code.png" width="26" height="26" alt="像素终端"> 关于这个网站

网站集中展示个人背景、项目方案、技术能力与协作反馈。点击项目卡片上的 **View Case Study** 可查看实现方式和交付结果。Skills 区按能力分类展示技能及关联项目，并呈现从需求梳理到部署的交付流程。

界面采用暗色视觉，结合粒子背景、打字效果、鼠标轨迹与滚动动效，适配桌面和移动设备。

**前端：** React 19 · Vite 6<br>
**交互：** GSAP · Canvas · CSS<br>
**部署：** Cloudflare Pages · Vercel

## <img src="docs/readme-assets/code.png" width="26" height="26" alt="像素终端"> 本地运行

Windows 下双击根目录中的 `一键启动.cmd`，即可构建最新页面、使用 PM2 启动后台服务并打开 [本地网站](http://127.0.0.1:5173)。关闭终端后仍可访问；修改页面后再次双击即可更新。

双击 `停止服务.cmd` 可停止网站。重启电脑后，再次双击启动脚本即可运行。需要安装 Node.js 和 PM2（`npm install -g pm2`）。

<details>
<summary>环境、启动命令与目录结构</summary>

安装 Node.js，下载仓库并进入项目目录：

```bash
npm ci
npm run dev
```

打开终端输出的本地地址即可查看。

生成生产版本：

```bash
npm run build
```

构建结果输出至 `dist/`，运行 `npm run preview` 可在本地检查生产版本。

```text
src/
├── data.js       个人资料、项目与技能数据
├── components/   页面组件
└── index.css     全局样式与动效

public/           图片与本地字体
```

</details>

## <img src="docs/readme-assets/coffee.png" width="26" height="26" alt="像素咖啡"> 联系

项目合作、技术交流与开源协作：

**Gmail → [jaqenhu.work@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=jaqenhu.work%40gmail.com)**<br>
**GitHub → [@jaqenhu](https://github.com/jaqenhu)**

---

<p align="center"><strong>Build. Evaluate. Iterate.</strong></p>
