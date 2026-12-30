import assert from 'node:assert/strict';
export function validateExtraMath(lessons,formulas){
 assert.ok(Array.isArray(lessons)&&lessons.length,'extra math lessons');
 const ids=new Set(),known=new Set(formulas.map(f=>f.id));
 for(const l of lessons){assert.match(l.id,/^EX-MATH-[0-9]{2}$/);assert.ok(!ids.has(l.id)&&l.title&&l.html&&Array.isArray(l.prerequisites)&&l.prerequisites.every(x=>ids.has(x)),'lesson order '+l.id);assert.ok(l.formulaIds.every(x=>known.has(x))&&l.sources.length,'lesson references '+l.id);assert.ok(l.html.includes('<svg')&&l.html.includes('確認問題')&&l.html.includes('<details'),'lesson learning content '+l.id);ids.add(l.id);}
 return lessons;
}
export function extraMathBody(lessons,formulas,{esc,protectMathHtml}){
 validateExtraMath(lessons,formulas);
 const titles=new Map(formulas.map(f=>[f.id,f.title]));
 return '<nav class="crumb" aria-label="パンくず"><a href="index.html">トップ</a> / <a href="extra.html">番外編</a> / 共通数学</nav><h1>番外編・共通数学</h1><p>高校数学を起点とする任意の発展教材です。通常編の前提ではありません。</p>'+lessons.map(l=>'<section id="'+esc(l.id)+'"><h2>'+esc(l.title)+'</h2><p>関連公式：'+l.formulaIds.map(id=>'<a href="formulas.html#'+esc(id)+'">'+esc(titles.get(id))+'</a>').join('、')+'</p>'+protectMathHtml(l.html)+'<h3>参考資料</h3><ul>'+l.sources.map(s=>'<li><a href="'+esc(s.url)+'">'+esc(s.title)+'</a></li>').join('')+'</ul></section>').join('');
}
