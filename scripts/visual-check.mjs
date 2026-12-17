import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const browser=await chromium.launch({channel:'msedge'});
try {const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const page=await context.newPage();await page.goto('http://localhost:3000');await page.screenshot({path:'docs/home-desktop.png',fullPage:false});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'docs/home-mobile.png',fullPage:false});const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();console.log(JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),null,2));}finally{await browser.close();}
