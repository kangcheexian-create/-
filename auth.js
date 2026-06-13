const USERS_KEY = "zhixuetang_users";
const SESSION_KEY = "zhixuetang_session";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(email) {
  return getUsers().find((u) => u.email === email.toLowerCase());
}

function register(email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return { ok: false, message: "请填写邮箱和密码" };
  }

  if (password.length < 6) {
    return { ok: false, message: "密码至少需要 6 位" };
  }

  if (findUser(normalizedEmail)) {
    return { ok: false, message: "该邮箱已注册，请直接登录" };
  }

  const users = getUsers();
  users.push({ email: normalizedEmail, password });
  saveUsers(users);

  return { ok: true, message: "注册成功" };
}

function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = findUser(normalizedEmail);

  if (!user) {
    return { ok: false, message: "邮箱未注册，请先注册" };
  }

  if (user.password !== password) {
    return { ok: false, message: "密码错误，请重试" };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: normalizedEmail }));
  return { ok: true, message: "登录成功" };
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
}

function isLoggedIn() {
  return !!getSession();
}

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.toggle("toast-error", isError);
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

function initAuthNav() {
  const navLinks = document.querySelector(".nav-links");
  if (!navLinks) return;

  navLinks.querySelectorAll(".nav-auth-item").forEach((el) => el.remove());

  const session = getSession();

  if (session) {
    const userLi = document.createElement("li");
    userLi.className = "nav-auth-item nav-user";
    userLi.textContent = `你好，${session.email}`;

    const logoutLi = document.createElement("li");
    logoutLi.className = "nav-auth-item";
    logoutLi.innerHTML = `<button type="button" class="nav-logout" id="logoutBtn">退出</button>`;

    navLinks.append(userLi, logoutLi);

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      logout();
      window.location.href = "login.html";
    });
  } else {
    const loginLi = document.createElement("li");
    loginLi.className = "nav-auth-item";
    loginLi.innerHTML = `<a href="login.html">登录</a>`;

    const registerLi = document.createElement("li");
    registerLi.className = "nav-auth-item";
    registerLi.innerHTML = `<a href="register.html" class="nav-cta">注册</a>`;

    navLinks.append(loginLi, registerLi);
  }
}
