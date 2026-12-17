import fs from 'node:fs';
const hero='apps/web/src/components/Hero.tsx';
let h=fs.readFileSync(hero,'utf8');
h=h.replace('{slides.map((slide,i)', '<h1 className="sr-only">Sai Meditation &amp; VDK Science Brain Gym</h1>{slides.map((slide,i)');
h=h.replace('{i === 0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}','<h2>{slide.title}</h2>');
fs.writeFileSync(hero,h);
const test='tests/site.spec.ts';let t=fs.readFileSync(test,'utf8').replace("toContainText('A calmer mind')","toContainText('Sai Meditation')").replace("page.getByRole('alert')","page.locator('.form-error')");
t=t.replace("await page.getByRole('button',{name:'Next slide'}).click();","await page.getByRole('button',{name:'Show slide 1'}).click();await page.getByRole('button',{name:'Next slide'}).click();");
fs.writeFileSync(test,t);
