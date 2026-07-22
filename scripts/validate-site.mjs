import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const required = [
  'index.html',
  'assets/content.js',
  'assets/app.js',
  'assets/style.css',
  '.nojekyll',
];

const errors = [];
const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) errors.push(`필수 파일 누락: ${missing.join(', ')}`);

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === '.git') return [];
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const textFiles = walk(root).filter((file) => /\.(?:html|css|js|mjs|md|json)$/i.test(file));
const universalForbidden = [
  ['지원자 실명', new RegExp(['우상', '욱'].join(''), 'g')],
  ['휴대전화 번호', /010[-\s]?\d{3,4}[-\s]?\d{4}/g],
  ['이메일 주소', /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g],
  ['Windows 사용자 경로', /[A-Za-z]:\\Users\\/gi],
  ['상세 거주지', /독막로\s*288|101동\s*1001호/g],
  ['어학 등록번호 형식', /\b\d[A-Z]\d{9}\b/g],
  ['자격 등록번호 형식', /\b\d{2}-[A-Z]\d-\d{6}\b|\b\d{2}-\d{2}-\d{6}-\d{2}\b/g],
];

for (const file of textFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const [label, pattern] of universalForbidden) {
    pattern.lastIndex = 0;
    if (pattern.test(content)) {
      errors.push(`${path.relative(root, file)}: ${label} 노출`);
    }
  }
}

const runtimeFiles = ['index.html', 'assets/content.js', 'assets/app.js', 'README.md'];
const runtimeForbidden = /상세주소|등록번호|생년월일|우편번호|지원서 입력값/g;
for (const relative of runtimeFiles) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  runtimeForbidden.lastIndex = 0;
  if (runtimeForbidden.test(content)) errors.push(`${relative}: 지원서 개인정보 항목 노출`);
}

const indexPath = path.join(root, 'index.html');
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  const references = [...html.matchAll(/(?:href|src)=["']([^"'#?]+)["']/g)]
    .map((match) => match[1])
    .filter((target) => !/^(?:https?:|mailto:|tel:|data:)/i.test(target));
  for (const target of references) {
    if (!fs.existsSync(path.resolve(root, target))) errors.push(`index.html: 끊어진 참조 ${target}`);
  }
}

const contentPath = path.join(root, 'assets/content.js');
if (fs.existsSync(contentPath)) {
  const content = fs.readFileSync(contentPath, 'utf8');
  const ids = [...content.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) errors.push(`assets/content.js: 중복 ID ${[...new Set(duplicates)].join(', ')}`);
  if (!content.includes('window.INTERVIEW_CONTENT')) errors.push('assets/content.js: 콘텐츠 전역 모델 누락');
}

if (errors.length) {
  console.error(`FAIL (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`PASS: 필수 파일 ${required.length}개, 공개 텍스트 ${textFiles.length}개, 개인정보·참조·ID 오류 0건`);
