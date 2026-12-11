// Export the Markdown reports without network or third-party packages.
// Run: node tools/export-reports.cjs
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const tmp = path.join(root, 'tmp', 'pdfs');
fs.mkdirSync(tmp, { recursive: true });
const chrome = process.env.STUDYMATE_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const names = ['01-stakeholder', '02-pitch-raci', '03-ai-team', '04-team-health-growth'];
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function inline(s) {
  return escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="reference">$1</span>');
}
const diagram = `<div class="diagram"><div class="flow"><div><b>Minh · có</b><br>Yêu cầu, stakeholder</div><span>→</span><div><b>Hiếu · có</b><br>Trưởng nhóm, kỹ thuật,<br>kiểm thử, vận hành</div><span>→</span><div><b>MVP Day 25</b><br>Trả lời có nguồn / chuyển TA</div></div><div class="support">Cố vấn nội dung / TA · thiếu &nbsp; | &nbsp; QA độc lập · thiếu &nbsp; | &nbsp; DevOps / bảo mật · thiếu<br>⇢ Hỗ trợ Hiếu kiểm chứng nội dung, chất lượng và vận hành</div></div>`;
function markdown(src) {
  const lines = src.split(/\r?\n/); let out = [], i = 0;
  while (i < lines.length) {
    let l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```mermaid')) {
      i++; while (i < lines.length && !lines[i].startsWith('```')) i++;
      i++; out.push(diagram); continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        const cols = lines[i++].split('|').slice(1, -1).map(x => x.trim());
        if (cols.every(x => /^:?-+:?$/.test(x))) continue;
        rows.push(cols);
      }
      out.push('<table class="cols-' + rows[0].length + (rows[0][0] === 'Ưu tiên' ? ' priority' : '') + '"><thead><tr>' + rows[0].map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(1).map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
      continue;
    }
    const h = l.match(/^(#{1,3}) (.+)$/);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||```)/.test(lines[i])) para.push(lines[i++]);
    if (!para.length) throw new Error('Unsupported Markdown: ' + l);
    out.push('<p>' + inline(para.join(' ')) + '</p>');
  }
  return out.join('\n');
}
for (const name of names) {
  const src = fs.readFileSync(path.join(root, 'report/team', name + '.md'), 'utf8');
  const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>${name} - BYD</title><style>
  @page { size: A4 landscape; margin: 11mm; }
  * { box-sizing: border-box; } body { font: 9.4pt/1.22 Arial, sans-serif; color: #15263b; margin: 0; }
  main { width: 275mm; } h1 { font-size: 18pt; margin: 0 0 5px; color:#123c60; border-bottom:3px solid #00a59b; padding-bottom:6px; }
  h2 { font-size:11pt; margin:8px 0 4px; color:#126c79; } p { margin: 5px 0; } a {color:#126c79; text-decoration:none; }
  table { width:100%; border-collapse:collapse; table-layout:fixed; margin:5px 0; font-size:9pt; line-height:1.2; }
  th,td { padding:4px 6px; border:1px solid #cedce5; vertical-align:top; overflow-wrap:break-word; }
  .cols-6 th:nth-child(1) {width:14%;}.cols-6 th:nth-child(2) {width:12%;}.cols-6 th:nth-child(3) {width:18%;}.cols-6 th:nth-child(4) {width:16%;}.cols-6 th:nth-child(5) {width:30%;}.cols-6 th:nth-child(6) {width:10%;}
  .cols-5 th:nth-child(1) {width:26%;}.cols-5 th:nth-child(2) {width:10%;}.cols-5 th:nth-child(3) {width:15%;}.cols-5 th:nth-child(4) {width:25%;}.cols-5 th:nth-child(5) {width:24%;}
  .priority th:nth-child(1) {width:6%;}.priority th:nth-child(2) {width:30%;}.priority th:nth-child(3) {width:24%;}.priority th:nth-child(4) {width:40%;}
  ${name === '03-ai-team' ? 'td,th {padding:3px 6px;} .diagram {padding:5px;} .flow div {padding:4px 14px;} .support {margin-top:4px;}' : ''}
  th { background:#153f5e; color:white; text-align:left; } tr:nth-child(even) td {background:#f0f6f8;}
  tr {break-inside:avoid;} code {font:9pt Consolas,monospace;} strong {font-weight:700;}
  .diagram { border:1px solid #c9dfe5; padding:8px; background:#f5fafb; margin:5px 0; }
  .flow {display:flex; justify-content:center; align-items:center; gap:15px;} .flow div {border:1px solid #168c93; border-radius:5px; padding:7px 14px; text-align:center; background:white;}
  .flow span {font-size:20pt; color:#168c93;} .support {text-align:center; color:#555; font-size:9pt; margin-top:7px;}
  footer {margin-top:8px; padding-top:5px; border-top:1px solid #cedce5; font-size:8pt; color:#566879;}
  @media screen {body {background:#e5edf1;padding:42px;} main {background:white;padding:0;}}
  </style><main>${markdown(src)}<footer>BYD · K5 StudyMate · Hồ sơ ngày 11/12/2026 · Giả định và mục tiêu được ghi rõ; chưa có kết quả pilot.</footer></main></html>`;
  const htmlPath = path.join(tmp, name + '.html');
  fs.writeFileSync(htmlPath, html);
  if (process.argv.includes('--html-only')) { console.log(htmlPath); continue; }
  const pdfPath = path.join(root, 'report/team', name + '.pdf');
  const printedPath = path.join(tmp, name + '-printed-' + Date.now() + '.pdf');
  const args = ['--headless', '--disable-gpu', '--disable-software-rasterizer', '--in-process-gpu', '--no-first-run', '--no-default-browser-check', '--no-pdf-header-footer', '--allow-file-access-from-files', '--user-data-dir=' + path.join(tmp, 'chrome-profile-' + name), '--print-to-pdf=' + printedPath, 'file:///' + htmlPath.replaceAll('\\','/')];
  const r = spawnSync(chrome, args, { timeout: 45000, windowsHide: true, encoding:'utf8' });
  if (!fs.existsSync(printedPath)) throw new Error(name + ': ' + (r.error || r.stderr));
  const buf = fs.readFileSync(printedPath);
  const pages = (buf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  console.log(JSON.stringify({ name, pages, bytes:buf.length }));
  if (pages !== 1) throw new Error(name + ' must fit one page; found ' + pages);
  fs.copyFileSync(printedPath, pdfPath);
}
