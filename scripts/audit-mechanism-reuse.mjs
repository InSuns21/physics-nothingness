// Candidate discovery only: no automated copyright, scope, or completeness verdict.
import {readdirSync, readFileSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mechanism = /装置|機構|モデル|原題|原問|原典|生体|実在|科学的事実|配置|操作|誘導/;
const omission = /置換|別装置|別候補|独立装置|別の装置|保留|不採用|採用(?:しない|せず|見送)|再現(?:しない|せず)|復元(?:しない|せず)|変更|独立(?:設計|作問)/;
const limitation = /権利|許諾|著作権|翻案|範囲|原本(?:未|取得)|図版(?:未|取得)|原典未/;
// Component-specific omission wording, not a generic prohibition on copying text or figures.
const componentOmission = /(?:抵抗|コンデンサー|容量|コイル|回路|接点|スイッチ|摩擦|ばね|レール|滑車|干渉計|プリズム|ピストン|導線|振り子|電源|軸|液体|荷重)[^。\n]{0,90}(?:用いず|使わない|採用しない|採用せず|不採用|除外|省略|別装置)/;
const explicit = /置換|別装置|別の装置|別候補|独立装置|再現(?:しない|せず)|原典.*(?:不採用|採用しない|採用保留)/;

export function classifyCandidate(value) {
  if (typeof value !== 'string' || !value.trim()) return ['missing'];
  const reasons = [];
  if (explicit.test(value)) reasons.push('replacement-language');
  if (componentOmission.test(value)) reasons.push('component-omission');
  if (mechanism.test(value) && omission.test(value) && limitation.test(value)) reasons.push('mechanism-and-limitation');
  return reasons;
}

function files(dir, extension) {
  return readdirSync(dir, {withFileTypes:true})
    .flatMap(entry => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? files(path, extension) : entry.isFile() && path.endsWith(extension) ? [path] : [];
    })
    .sort();
}

export function scanMechanismRecords(repo = root) {
  const rel = path => relative(repo, path).split(sep).join('/');
  const problems = files(join(repo,'content/problems'),'.json').map(path => {
    const p = JSON.parse(readFileSync(path,'utf8'));
    return {
      id:p.id, path:rel(path), origin:p.origin ?? null,
      rightsReview:p.rightsReview ?? null,
      sourceTitles:Array.isArray(p.sources) ? p.sources.map(s=>s.title) : [],
      reasons:classifyCandidate(p.rightsReview)
    };
  });
  const audits = files(join(repo,'docs/audits'),'.md')
    .filter(path => /^REF-/.test(path.split(sep).at(-1)))
    .map(path => {
      const lines = readFileSync(path,'utf8').split(/\r?\n/);
      return {
        path:rel(path),
        candidates:lines.flatMap((line,index) => {
          // A list or table row is the candidate, not the entire document.
          const reasons = classifyCandidate(line).filter(reason=>reason!=='missing');
          return reasons.length ? [{line:index+1,text:line,reasons}] : [];
        })
      };
    });
  return {problems,audits};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const report = scanMechanismRecords();
  process.stdout.write(JSON.stringify(report,null,2)+'\n');
}
