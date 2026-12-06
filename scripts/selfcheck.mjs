import fs from 'fs'

const html = fs.readFileSync('index.html', 'utf8')
const app = fs.readFileSync('src/App.jsx', 'utf8')
const css = fs.readFileSync('src/index.css', 'utf8')
const checks = [
  ['html lang', /lang="vi"/.test(html)],
  ['meta description', /meta name="description"/.test(html)],
  ['hero title', /Kiến tạo không gian/.test(app)],
  ['featured projects', /Dự án tiêu biểu/.test(app)],
  ['services', /Thi công trọn gói/.test(app)],
  ['process 5 steps', /Bàn giao/.test(app) && /Khảo sát & Brief/.test(app)],
  ['portfolio filters', /Residential/.test(app) && /Renovation/.test(app)],
  ['project metadata', /Kiến trúc sư chủ trì/.test(app) && /Phạm vi công việc/.test(app)],
  ['contact form fields', /Ngân sách ước tính/.test(app) && /Mô tả nhu cầu/.test(app)],
  ['map embed', /openstreetmap/.test(app)],
  ['responsive css', /@media \(max-width: 720px\)/.test(css)],
  ['reduced motion', /prefers-reduced-motion/.test(css)],
  ['lazy images', /loading="lazy"/.test(app)],
  ['dark mode toggle', /toggleTheme/.test(app) && /data-theme/.test(app)],
  ['dark theme css', /data-theme="dark"/.test(css) && /--nav-solid/.test(css)],
]
let failed = 0
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`)
  if (!ok) failed++
}
if (failed) process.exit(1)
console.log(`ok ${checks.length} checks`)
