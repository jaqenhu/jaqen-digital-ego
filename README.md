<p align="center">
  <img src="docs/readme-assets/hero-wilson-torch.png" alt="Jaqen Hu’s engineering portfolio pixel-art banner" width="100%">
</p>

# Jaqen Hu / Portfolio

**English** · [简体中文](README.zh-CN.md)

**AI Engineering · Workflow Automation · Digital Twin & VR**

My personal portfolio features projects in AI applications, business process automation, and immersive training. I connect language models, enterprise data, and business tools to build systems that retrieve knowledge and execute multi-step workflows. I also design digital twins and interactive VR training scenarios.

## <img src="docs/readme-assets/portal.png" width="26" height="26" alt=""> Live Portfolio

[Cloudflare Pages](https://jaqenhu-portfolio.pages.dev/) · [Vercel](https://jaqenhu-portfolio.vercel.app/)

Choose the link that loads best on your network.

## <img src="docs/readme-assets/code.png" width="26" height="26" alt=""> Selected Projects

### <img src="docs/readme-assets/robot.png" width="24" height="24" alt=""> Enterprise AI Agents & Workflow Automation

Connects language models, APIs, and business tools to automate customer inquiries, ticket summarization, document processing, and reporting.

`FastGPT` · `n8n` · `FastAPI` · `Docker`

### <img src="docs/readme-assets/book.png" width="24" height="24" alt=""> Enterprise RAG Knowledge Base

Uses semantic retrieval and reranking to answer questions about enterprise documents and cite the source passages.

`RAGFlow` · `Embeddings` · `Reranking`

### <img src="docs/readme-assets/vr.png" width="24" height="24" alt=""> Digital Twin & VR Training

Combines building information modeling (BIM) with real-time 3D interaction to create training scenarios for equipment operation, inspection, and emergency response.

`Unreal Engine 5` · `BIM` · `OpenXR` · `C++`

## <img src="docs/readme-assets/code.png" width="26" height="26" alt=""> About the Site

The portfolio covers my background, technical skills, and feedback from collaborators. Select **View Case Study** to see how a project was built and what it delivered. The Skills section groups related capabilities and projects, and shows my delivery process from scoping through deployment.

The responsive site uses React 19 and Vite 6, with GSAP, Canvas, and CSS for its interactive effects.

## <img src="docs/readme-assets/code.png" width="26" height="26" alt=""> Run Locally

Install Node.js, clone the repository, and run these commands from the project root.

```bash
npm ci
npm run dev
```

Open the local URL printed in your terminal. Run `npm run build` to generate the production build in `dist/`, then `npm run preview` to check it locally.

### Windows shortcut

With Node.js and PM2 installed (`npm install -g pm2`), double-click `一键启动.cmd` to build the site, start it in the background, and open [the local preview](http://127.0.0.1:5173). Run it again after editing to rebuild the preview. Double-click `停止服务.cmd` to stop the background service.

### Project structure

| Path | Contents |
| --- | --- |
| `src/data.js` | Profile, projects, and skills |
| `src/components/` | Page components |
| `src/index.css` | Global styles and animations |
| `public/` | Images and locally hosted fonts |

## <img src="docs/readme-assets/coffee.png" width="26" height="26" alt=""> Contact

For project inquiries, technical discussions, or open-source collaboration, email [jaqenhu.work@gmail.com via Gmail](https://mail.google.com/mail/?view=cm&fs=1&to=jaqenhu.work%40gmail.com) or reach me on [GitHub](https://github.com/jaqenhu).

---

<p align="center"><strong>Build. Evaluate. Iterate.</strong></p>
