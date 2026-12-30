import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="katankoton"]'),pad=player.locator('[data-katankoton-pad]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await pad.selectOption('B');await player.locator('[data-reset]').click();await expect(out).toContainText('内部移動開始');
        const scene=player.locator('[data-katankoton-phase]');
        const angle=async()=>Number(await scene.getAttribute('data-katankoton-angle'));
        await slider.press('ArrowRight');await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
        await slider.fill('1');await expect(out).toContainText('K = 14.40 mJ');
        await slider.fill('2');await expect(out).toContainText('K = 4.50 mJ');
        await slider.fill('3');await expect(out).toContainText('K = 1.12 mJ');const checkpoint=await angle();
        await slider.fill('3.5');expect(await angle()).toBeGreaterThan(checkpoint);
        await slider.fill('4');await expect(out).toContainText('供給 G = 55.53 mJ');expect(await angle()).toBeCloseTo(Math.PI,8);
        await expect(player.locator('[data-katankoton-contact]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('katankoton-roll-'+width+'.png')});
        await pad.selectOption('A');await slider.fill('3');await expect(out).toContainText('到達不可');const turn=await angle();expect(turn).toBeGreaterThan(0);expect(turn).toBeLessThan(checkpoint);
        await expect(player.locator('[data-katankoton-contact]')).toHaveCount(1);
        await player.screenshot({path:info.outputPath('katankoton-turn-'+width+'.png')});
        await slider.fill('3.5');expect(await angle()).toBeLessThan(turn);
        await slider.fill('4');await expect(out).toContainText('半回転せず停止');expect(await angle()).toBe(0);
        await expect(player.locator('[data-katankoton-contact]')).toHaveCount(2);
        await expect(player.locator('[data-katankoton-ball]')).toBeVisible();await expect(player.locator('[data-katankoton-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        expect(await page.locator('#setup svg text,#answer-1 svg text,#answer-4 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        // Use actual rendered text rectangles and transformed guide paths, not only SVG bounds.
        const setup=page.locator('#setup svg').filter({has:page.locator('[data-slope-label="angle"]')});
        const collisions=await setup.evaluate(svg=>{
          const labels=[...svg.querySelectorAll('text')].map(e=>({e,r:e.getBoundingClientRect()})).filter(({r})=>r.width>0&&r.height>0);
          const result=[];
          for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
            const a=labels[i],b=labels[j];
            if(Math.min(a.r.right,b.r.right)>Math.max(a.r.left,b.r.left)&&Math.min(a.r.bottom,b.r.bottom)>Math.max(a.r.top,b.r.top))
              result.push(a.e.textContent+' / '+b.e.textContent);
          }
          const guides=[...svg.querySelectorAll('[data-slope-guide]')];
          for(const {e,r} of labels.filter(({e})=>e.hasAttribute('data-slope-label')))for(const path of guides){
            const matrix=path.getScreenCTM(),length=path.getTotalLength();
            const steps=Math.max(1,Math.ceil(length/0.5));
            for(let n=0;n<=steps;n++){
              const q=path.getPointAtLength(length*n/steps).matrixTransform(matrix);
              if(q.x>=r.left&&q.x<=r.right&&q.y>=r.top&&q.y<=r.bottom){
                result.push(e.textContent+' / '+path.dataset.slopeGuide);break;
              }
            }
          }
          return result;
        });
        await expect(setup.locator('[data-slope-label]')).toHaveCount(2);
        await expect(setup.locator('[data-slope-guide]')).toHaveCount(4);
        expect(collisions,'MEC-118 setup label/guide collisions at '+width+'px').toEqual([]);
        await setup.screenshot({path:info.outputPath('katankoton-setup-'+width+'.png')});
        await player.screenshot({path:info.outputPath('katankoton-'+width+'.png')});
      }
      await pad.selectOption('B');await player.locator('[data-reset]').click();await slider.fill('2');
      const scene=player.locator('[data-katankoton-phase]');
      await play.click();await expect.poll(async()=>Number(await scene.getAttribute('data-katankoton-angle'))).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      const stopped=await slider.inputValue();await page.waitForTimeout(150);expect(await slider.inputValue()).toBe(stopped);
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-katankoton-graphic] svg')).toBeVisible();await expect(player.locator('[data-katankoton-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
