import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="spring-magnetic-damping"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      async function typography(){
        const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
      }
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('変位 = 0.3000 m');
        await slider.fill('0.5');
        await expect(out).toContainText('変位 = -0.1732 m');
        await slider.fill('1');
        await expect(out).toContainText('変位 = 0.1000 m');
        await expect(out).toContainText('発熱 = 0.8000 J');
        await expect(player.locator('svg')).toBeVisible();
        await typography();
        await player.screenshot({path:info.outputPath('mix101-'+width+'.png')});
        const setup=page.locator('svg[aria-label*="水平レールを上から見た図"]');await setup.screenshot({path:info.outputPath('mix101-setup-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await typography();
      await page.emulateMedia({media:'screen'});
}
