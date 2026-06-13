let activeCategory = "all";
let searchQuery = "";

const courseList = document.getElementById("courseList");
const categoryTabs = document.getElementById("categoryTabs");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

function renderCategoryTabs() {
  categoryTabs.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="category-tab${cat.id === activeCategory ? " active" : ""}"
        data-category="${cat.id}"
        role="tab"
        aria-selected="${cat.id === activeCategory}"
      >${cat.label}</button>
    `
  ).join("");

  categoryTabs.querySelectorAll(".category-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category;
      renderCategoryTabs();
      renderCourseList();
    });
  });
}

function renderCourseList() {
  const filtered = filterCourses({ category: activeCategory, query: searchQuery });

  courseList.innerHTML = filtered
    .map((course) => renderCourseCard(course, { buttonLabel: "开始学习" }))
    .join("");

  const total = courses.length;
  resultCount.textContent =
    searchQuery || activeCategory !== "all"
      ? `找到 ${filtered.length} 门课程（共 ${total} 门）`
      : `共 ${total} 门课程`;

  emptyState.hidden = filtered.length > 0;
  courseList.hidden = filtered.length === 0;

  courseList.querySelectorAll(".course-start-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const course = findCourse(btn.dataset.course);
      if (!course) return;

      sessionStorage.setItem("selectedCourse", course.id);
      showToast(`即将开始学习「${course.title}」— 首节免费！`);

      setTimeout(() => {
        window.location.href = "index.html#enroll";
      }, 700);
    });
  });
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCourseList();
});

document.getElementById("resetFilters")?.addEventListener("click", () => {
  activeCategory = "all";
  searchQuery = "";
  searchInput.value = "";
  renderCategoryTabs();
  renderCourseList();
});

initAuthNav();
renderCategoryTabs();
renderCourseList();
