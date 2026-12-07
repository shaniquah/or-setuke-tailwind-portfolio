import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("professional homepage and navigation",async({page})=>{await page.goto("/");await expect(page.getByRole("heading",{level:1})).toHaveText(/Engineering.*beyond the code/i);await page.getByRole("link",{name:"Explore selected work"}).click();await expect(page).toHaveURL(/#work$/);await expect(page.getByRole("link",{name:"Send an email"})).toHaveAttribute("href","mailto:or.setuke@gmail.com");expect(await page.locator("body").evaluate(el=>el.scrollWidth<=window.innerWidth)).toBeTruthy();});
test("accessibility",async({page})=>{await page.goto("/");const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();expect(result.violations).toEqual([]);});
