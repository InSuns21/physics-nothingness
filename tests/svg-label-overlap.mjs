// Browser-based diagnostic: compare rendered SVG text boxes, not source font-size attributes.
// SVG coordinates, viewBox scaling, font fallback, CSS media queries and transforms are already
// included in getBoundingClientRect(). Compare labels inside a single SVG only.
export async function svgLabelOverlaps(page, selector='#setup svg'){
 await page.evaluate(()=>document.fonts.ready);
 return page.locator(selector).evaluateAll(svgs=>{
  const failures=[];
  for(const [figure,svg] of svgs.entries()){
   const rows=[...svg.querySelectorAll('text')].filter(el=>el.ownerSVGElement===svg).map(el=>{
    const style=getComputedStyle(el),r=el.getBoundingClientRect();
    if(style.visibility!=='visible'||style.display==='none'||Number(style.opacity)===0||!r.width||!r.height||!el.textContent.trim())return null;
    return {text:el.textContent.trim(),left:r.left,right:r.right,top:r.top,bottom:r.bottom,area:r.width*r.height};
   }).filter(Boolean);
   for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const a=rows[i],b=rows[j],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    // Ignore edge contact, subpixel noise and tiny intersections in the font metrics.
    // AABB is conservative for rotated labels; use visual review to resolve ambiguity.
    if(w>1&&h>1&&w*h/Math.min(a.area,b.area)>=0.12)
      failures.push({figure,first:a.text,second:b.text,overlap:[+w.toFixed(2),+h.toFixed(2)],fraction:+(w*h/Math.min(a.area,b.area)).toFixed(3)});
   }
  }
  return failures;
 });
}
