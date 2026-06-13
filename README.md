# 知学堂 — 学习平台首页

一个简单的在线学习平台首页，包含平台介绍、课程列表和报名表单。

## 功能

- **Hero 区域**：平台 slogan 与快速入口
- **平台介绍**：四大核心优势
- **课程列表**：6 门示例课程，支持一键跳转报名
- **报名表单**：姓名、邮箱、意向课程，提交后显示成功提示

## 本地预览

直接用浏览器打开 `index.html`，或使用本地服务器：

```bash
# Python
python -m http.server 8080

# Node.js (需安装 npx)
npx serve .
```

然后访问 http://localhost:8080

## 文件结构

```
learning-platform/
├── index.html   # 页面结构
├── styles.css   # 样式
├── app.js       # 课程数据与交互
└── README.md
```
