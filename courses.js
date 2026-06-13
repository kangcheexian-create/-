const CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "math", label: "数学" },
  { id: "science", label: "科学" },
  { id: "chinese", label: "语文" },
  { id: "english", label: "英语" },
  { id: "programming", label: "编程" },
  { id: "art", label: "艺术" },
];

const courses = [
  {
    id: "math-primary",
    title: "小学数学思维训练",
    description: "培养数感与逻辑思维，趣味题型激发数学兴趣。",
    icon: "🔢",
    category: "math",
    categoryLabel: "数学",
    level: "beginner",
    levelLabel: "入门",
    duration: "10 周",
    price: 199,
    tag: "热门",
  },
  {
    id: "math-algebra",
    title: "初中代数精讲",
    description: "方程、函数与不等式系统讲解，配套习题巩固。",
    icon: "📐",
    category: "math",
    categoryLabel: "数学",
    level: "intermediate",
    levelLabel: "进阶",
    duration: "12 周",
    price: 249,
    tag: "推荐",
  },
  {
    id: "science-physics",
    title: "物理启蒙课",
    description: "从生活现象入手，理解力、光、电的基本原理。",
    icon: "⚡",
    category: "science",
    categoryLabel: "科学",
    level: "beginner",
    levelLabel: "入门",
    duration: "8 周",
    price: 229,
    tag: "新课",
  },
  {
    id: "science-chemistry",
    title: "趣味化学实验",
    description: "安全有趣的居家实验，探索物质变化与化学反应。",
    icon: "🧪",
    category: "science",
    categoryLabel: "科学",
    level: "beginner",
    levelLabel: "入门",
    duration: "6 周",
    price: 189,
    tag: "实验",
  },
  {
    id: "chinese-reading",
    title: "阅读理解提升",
    description: "掌握主旨概括与答题技巧，稳步提高语文成绩。",
    icon: "📖",
    category: "chinese",
    categoryLabel: "语文",
    level: "intermediate",
    levelLabel: "进阶",
    duration: "8 周",
    price: 179,
    tag: "实用",
  },
  {
    id: "chinese-writing",
    title: "作文写作技巧",
    description: "从素材积累到结构布局，写出有深度的好文章。",
    icon: "✍️",
    category: "chinese",
    categoryLabel: "语文",
    level: "beginner",
    levelLabel: "入门",
    duration: "10 周",
    price: 199,
    tag: "热门",
  },
  {
    id: "english-tech",
    title: "科技英语读写",
    description: "提升技术文档阅读与英文邮件写作能力。",
    icon: "🌐",
    category: "english",
    categoryLabel: "英语",
    level: "beginner",
    levelLabel: "入门",
    duration: "4 周",
    price: 199,
    tag: "实用",
  },
  {
    id: "english-speaking",
    title: "英语口语入门",
    description: "日常对话与发音纠正，自信开口说英语。",
    icon: "🗣️",
    category: "english",
    categoryLabel: "英语",
    level: "beginner",
    levelLabel: "入门",
    duration: "6 周",
    price: 219,
    tag: "推荐",
  },
  {
    id: "python-data",
    title: "Python 数据分析入门",
    description: "掌握 Pandas、NumPy 与数据可视化，完成实战项目。",
    icon: "🐍",
    category: "programming",
    categoryLabel: "编程",
    level: "beginner",
    levelLabel: "入门",
    duration: "8 周",
    price: 299,
    tag: "热门",
  },
  {
    id: "react-fullstack",
    title: "React 全栈开发实战",
    description: "从 React 基础到 Node.js 后端，构建完整 Web 应用。",
    icon: "⚛️",
    category: "programming",
    categoryLabel: "编程",
    level: "intermediate",
    levelLabel: "进阶",
    duration: "12 周",
    price: 499,
    tag: "新课",
  },
  {
    id: "machine-learning",
    title: "机器学习实战",
    description: "Scikit-learn 与 TensorFlow 入门，完成分类与预测模型。",
    icon: "🤖",
    category: "programming",
    categoryLabel: "编程",
    level: "advanced",
    levelLabel: "高级",
    duration: "10 周",
    price: 599,
    tag: "进阶",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX 设计基础",
    description: "学习 Figma 与设计原则，产出可展示的个人作品集。",
    icon: "🎨",
    category: "art",
    categoryLabel: "艺术",
    level: "beginner",
    levelLabel: "入门",
    duration: "6 周",
    price: 249,
    tag: "推荐",
  },
];

function formatCoursePrice(course) {
  if (course.price === 0) {
    return { main: "免费", sub: "全部课时" };
  }
  return { main: "首节免费", sub: `后续 ¥${course.price}` };
}

function findCourse(id) {
  return courses.find((c) => c.id === id);
}

function filterCourses({ category = "all", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return courses.filter((course) => {
    const matchCategory = category === "all" || course.category === category;
    const matchQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q) ||
      course.categoryLabel.includes(q);
    return matchCategory && matchQuery;
  });
}

function renderCourseCard(course, { buttonLabel = "开始学习", buttonClass = "course-start-btn" } = {}) {
  const price = formatCoursePrice(course);
  return `
    <article class="course-card" data-id="${course.id}" data-category="${course.category}">
      <div class="course-cover">${course.icon}</div>
      <div class="course-body">
        <div class="course-meta">
          <span class="course-tag">${course.categoryLabel}</span>
          <span class="course-tag level-${course.level}">${course.levelLabel}</span>
        </div>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-footer">
          <div class="course-price">
            <span class="price-main">${price.main}</span>
            <span class="price-sub">${price.sub}</span>
          </div>
          <button type="button" class="${buttonClass}" data-course="${course.id}">${buttonLabel}</button>
        </div>
      </div>
    </article>
  `;
}
