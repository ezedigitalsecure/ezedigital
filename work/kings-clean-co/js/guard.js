// Stops other websites loading this one inside a hidden frame to trick visitors (clickjacking).
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) {}
}
