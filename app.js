const courseGrid = document.getElementById("courseGrid");
const courseSelect = document.getElementById("course");
const enrollForm = document.getElementById("enrollForm");
const toast = document.getElementById("toast");

function renderCourses() {
  const preview = courses.slice(0, 6);

  courseGrid.innerHTML =
    preview.map((course) => renderCourseCard(course, { buttonLabel: "报名", buttonClass: "course-enroll-btn" })).join("") +
    `<div class="course-more">
      <a href="courses.html" class="btn btn-secondary">查看全部 ${courses.length} 门课程 →</a>
    </div>`;

  courseSelect.innerHTML =
    `<option value="">请选择课程</option>` +
    courses.map((c) => `<option value="${c.id}">${c.title}</option>`).join("");

  const savedCourse = sessionStorage.getItem("selectedCourse");
  if (savedCourse && findCourse(savedCourse)) {
    courseSelect.value = savedCourse;
    sessionStorage.removeItem("selectedCourse");
  }

  document.querySelectorAll(".course-enroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.course;
      courseSelect.value = id;
      document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

if (enrollForm) {
  enrollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const courseId = courseSelect.value;
    const course = findCourse(courseId);

    if (!name || !email || !courseId) return;

    showToast(`报名成功！${name}，我们已收到您对「${course.title}」的报名，请留意邮箱 ${email}。`);
    enrollForm.reset();
  });
}

initAuthNav();
renderCourses();
