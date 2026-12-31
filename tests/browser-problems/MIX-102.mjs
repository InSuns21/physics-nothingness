import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="thermo-optic-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      async function typography(){
        const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
      }
      async function scripts(){
        const data=await page.locator('svg .svg-math-label > tspan[baseline-shift="sub"]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,lower:n.getStartPositionOfChar(0).y>n.parentElement.getStartPositionOfChar(0).y,smaller:parseFloat(getComputedStyle(n).fontSize)<parseFloat(getComputedStyle(n.parentElement).fontSize),upright:getComputedStyle(n).fontStyle==='normal'})));expect(data.length).toBeGreaterThanOrEqual(8);for(const d of data){expect(d.lower).toBe(true);expect(d.smaller).toBe(true);expect(d.upright).toBe(true);}
      }
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('縞の移動量 = 0.0000');
        await slider.fill('20');
        await expect(out).toContainText('縞の移動量 = 8.0000');
        await expect(out).toContainText('二次項 = 0.720 nm');
        await expect(player.locator('svg')).toBeVisible();
        await typography();await scripts();
        await player.screenshot({path:info.outputPath('mix102-'+width+'.png')});
        const setup=page.locator('svg[aria-label*="左の光源から半透鏡"]');await setup.screenshot({path:info.outputPath('mix102-setup-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await typography();await scripts();
      await page.emulateMedia({media:'screen'});
}
