export type CheatCategory =
	| 'Selenium vs Playwright'
	| 'Playwright CLI & Debugging'
	| 'Maven, TestNG & Git for QA';

export interface ComparisonEntry {
	id: string;
	mode: 'compare';
	category: 'Selenium vs Playwright';
	title: string;
	summary: string;
	keywords: string[];
	selenium: {
		lang: string;
		code: string;
	};
	playwright: {
		lang: string;
		code: string;
	};
}

export interface CommandEntry {
	id: string;
	mode: 'single';
	category: 'Playwright CLI & Debugging' | 'Maven, TestNG & Git for QA';
	title: string;
	summary: string;
	keywords: string[];
	lang: string;
	code: string;
}

export type CheatEntry = ComparisonEntry | CommandEntry;

export const CHEAT_CATEGORIES: Array<'All' | CheatCategory> = [
	'All',
	'Selenium vs Playwright',
	'Playwright CLI & Debugging',
	'Maven, TestNG & Git for QA',
];

export const CHEATSHEETS: CheatEntry[] = [
	// ---------------------------------------------------------------------------
	// 1. Selenium (Java) vs. Playwright (JS/TS) Side-by-Side
	// ---------------------------------------------------------------------------
	{
		id: 'locators-basic',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Locators: ID, CSS & XPath',
		summary: 'Target elements by ID, CSS selector, or XPath expression.',
		keywords: ['locator', 'id', 'css', 'xpath', 'findElement', 'selector'],
		selenium: {
			lang: 'JAVA',
			code: `WebElement email = driver.findElement(By.id("email"));
WebElement btn = driver.findElement(By.cssSelector("button.submit"));
WebElement row = driver.findElement(By.xpath("//tr[td='Mike']"));`,
		},
		playwright: {
			lang: 'TS',
			code: `const email = page.locator('#email');
const btn = page.locator('button.submit');
const row = page.locator('xpath=//tr[td="Mike"]');`,
		},
	},
	{
		id: 'locators-semantic',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Locators: Role, Text, Label & Test ID',
		summary: 'Prefer accessible user-facing attributes and stable data-testid hooks.',
		keywords: ['getByRole', 'getByLabel', 'getByText', 'getByTestId', 'aria', 'accessibility'],
		selenium: {
			lang: 'JAVA',
			code: `WebElement loginBtn = driver.findElement(By.cssSelector("button[type='submit']"));
WebElement search = driver.findElement(By.cssSelector("[data-testid='table-search-input']"));
WebElement link = driver.findElement(By.linkText("Browse Notes"));`,
		},
		playwright: {
			lang: 'TS',
			code: `const loginBtn = page.getByRole('button', { name: 'Sign in' });
const search = page.getByTestId('table-search-input');
const email = page.getByLabel('Email address');
const link = page.getByText('Browse Notes');`,
		},
	},
	{
		id: 'waits',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Waits: Explicit / Fluent vs. Auto-Wait',
		summary: 'Playwright auto-waits before actions; Selenium requires explicit WebDriverWait or FluentWait.',
		keywords: ['wait', 'WebDriverWait', 'FluentWait', 'ExpectedConditions', 'waitFor', 'timeout'],
		selenium: {
			lang: 'JAVA',
			code: `WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement el = wait.until(
    ExpectedConditions.visibilityOfElementLocated(By.id("delayed-element"))
);

Wait<WebDriver> fluent = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(15))
    .pollingEvery(Duration.ofMillis(500))
    .ignoring(NoSuchElementException.class);`,
		},
		playwright: {
			lang: 'TS',
			code: `// Auto-waits for visible, stable, enabled state
await page.getByTestId('delayed-element').click();

// Explicit state check when asserting presence
await page.getByTestId('delayed-element').waitFor({
  state: 'visible',
  timeout: 10_000,
});`,
		},
	},
	{
		id: 'actions-click-type',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Actions: Click, Type, Hover, Drag & Upload',
		summary: 'Perform pointer interactions, input filling, and file uploads cleanly.',
		keywords: ['click', 'sendKeys', 'fill', 'hover', 'dragAndDrop', 'dragTo', 'upload', 'setInputFiles'],
		selenium: {
			lang: 'JAVA',
			code: `WebElement input = driver.findElement(By.id("username"));
input.clear();
input.sendKeys("sdet_user");

Actions actions = new Actions(driver);
actions.moveToElement(menu).perform();
actions.dragAndDrop(source, target).perform();

fileInput.sendKeys(Paths.get("fixtures/report.pdf").toAbsolutePath().toString());`,
		},
		playwright: {
			lang: 'TS',
			code: `await page.locator('#username').fill('sdet_user');
await menu.hover();
await source.dragTo(target);

await page.locator('input[type="file"]').setInputFiles('fixtures/report.pdf');`,
		},
	},
	{
		id: 'dropdowns',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Dropdowns: Static <select> & Dynamic Options',
		summary: 'Select by value, label, or index on native select elements.',
		keywords: ['dropdown', 'select', 'selectOption', 'Select', 'selectByVisibleText'],
		selenium: {
			lang: 'JAVA',
			code: `Select select = new Select(driver.findElement(By.id("static-country-select")));
select.selectByValue("chrome");
select.selectByVisibleText("Google Chrome (W3C)");`,
		},
		playwright: {
			lang: 'TS',
			code: `const dropdown = page.getByTestId('static-select');
await dropdown.selectOption('chrome');
await dropdown.selectOption({ label: 'Google Chrome (W3C)' });`,
		},
	},
	{
		id: 'alerts-dialogs',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Alerts, Confirms & Prompts',
		summary: 'Handle native browser alert(), confirm(), and prompt() dialogs.',
		keywords: ['alert', 'confirm', 'prompt', 'dialog', 'switchTo'],
		selenium: {
			lang: 'JAVA',
			code: `Alert alert = wait.until(ExpectedConditions.alertIsPresent());
String text = alert.getText();
alert.sendKeys("Chrome"); // for prompt()
alert.accept();           // or alert.dismiss()`,
		},
		playwright: {
			lang: 'TS',
			code: `page.once('dialog', async (dialog) => {
  console.log(dialog.message());
  await dialog.accept('Chrome'); // pass text for prompt()
});
await page.getByTestId('trigger-prompt-btn').click();`,
		},
	},
	{
		id: 'frames-shadow-dom',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Frames & Open Shadow DOM',
		summary: 'Interact inside <iframe> elements and open shadow roots.',
		keywords: ['iframe', 'frame', 'frameLocator', 'shadowRoot', 'getShadowRoot', 'shadow dom'],
		selenium: {
			lang: 'JAVA',
			code: `// Switch into iframe and back
driver.switchTo().frame("practice-iframe");
driver.findElement(By.id("iframe-input")).sendKeys("hello");
driver.switchTo().defaultContent();

// Access Open Shadow DOM (Selenium 4+)
SearchContext shadow = driver.findElement(By.id("shadow-host")).getShadowRoot();
shadow.findElement(By.cssSelector("#shadow-input")).sendKeys("inside shadow");`,
		},
		playwright: {
			lang: 'TS',
			code: `// Frame locator (no context switch needed)
const frame = page.frameLocator('[data-testid="practice-iframe"]');
await frame.getByTestId('iframe-input').fill('hello');

// Playwright CSS/getBy* locators pierce open Shadow DOM automatically
await page.getByTestId('shadow-input').fill('inside shadow');`,
		},
	},
	{
		id: 'tabs-windows',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Tabs & Multi-Window Handling',
		summary: 'Open new tabs and capture popups triggered by clicks.',
		keywords: ['tab', 'window', 'newWindow', 'windowHandle', 'popup', 'context'],
		selenium: {
			lang: 'JAVA',
			code: `String original = driver.getWindowHandle();
driver.switchTo().newWindow(WindowType.TAB);
driver.get("https://sdettesting.com/notes/");
driver.close();
driver.switchTo().window(original);`,
		},
		playwright: {
			lang: 'TS',
			code: `const [popup] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: /Open in Drive/i }).click(),
]);
await popup.waitForLoadState();
await popup.close();`,
		},
	},
	{
		id: 'screenshots',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Page & Element Screenshots',
		summary: 'Capture full viewport or single-element PNG evidence for debugging.',
		keywords: ['screenshot', 'TakesScreenshot', 'OutputType', 'fullPage'],
		selenium: {
			lang: 'JAVA',
			code: `File pageShot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
File elShot = driver.findElement(By.id("web-table")).getScreenshotAs(OutputType.FILE);`,
		},
		playwright: {
			lang: 'TS',
			code: `await page.screenshot({ path: 'artifacts/full-page.png', fullPage: true });
await page.getByTestId('web-table').screenshot({ path: 'artifacts/table.png' });`,
		},
	},
	{
		id: 'assertions',
		mode: 'compare',
		category: 'Selenium vs Playwright',
		title: 'Assertions & Auto-Retrying Checks',
		summary: 'Playwright web-first assertions retry until timeout; TestNG asserts evaluate once.',
		keywords: ['assert', 'expect', 'Assert', 'toBeVisible', 'toHaveText', 'toHaveURL'],
		selenium: {
			lang: 'JAVA',
			code: `WebElement status = wait.until(
    ExpectedConditions.visibilityOfElementLocated(By.id("table-status"))
);
Assert.assertTrue(status.isDisplayed());
Assert.assertEquals(status.getText(), "Showing 5 of 5 test cases");`,
		},
		playwright: {
			lang: 'TS',
			code: `const status = page.getByTestId('table-status');
await expect(status).toBeVisible();
await expect(status).toHaveText('Showing 5 of 5 test cases');
await expect(page).toHaveURL(/practice/);`,
		},
	},

	// ---------------------------------------------------------------------------
	// 2. Playwright CLI & Debugging
	// ---------------------------------------------------------------------------
	{
		id: 'pw-cli-run',
		mode: 'single',
		category: 'Playwright CLI & Debugging',
		title: 'Run Playwright Test Suite (Headless, Headed & UI Mode)',
		summary: 'Execute all tests headlessly in CI, visually with --headed, or interactively with --ui.',
		keywords: ['playwright', 'cli', 'headed', 'ui', 'browser', 'project'],
		lang: 'BASH',
		code: `npx playwright test
npx playwright test --headed --project=chromium
npx playwright test --ui`,
	},
	{
		id: 'pw-cli-codegen',
		mode: 'single',
		category: 'Playwright CLI & Debugging',
		title: 'Generate Tests with Codegen',
		summary: 'Launch the browser recorder to inspect live role/testid locators and generate test steps.',
		keywords: ['codegen', 'record', 'locator', 'generator'],
		lang: 'BASH',
		code: `npx playwright codegen https://sdettesting.com/practice/
npx playwright codegen --target=java https://sdettesting.com/practice/`,
	},
	{
		id: 'pw-cli-trace',
		mode: 'single',
		category: 'Playwright CLI & Debugging',
		title: 'Trace Recording & Trace Viewer',
		summary: 'Record DOM snapshots, console logs, and network calls, then inspect them offline.',
		keywords: ['trace', 'show-trace', 'debug', 'network', 'console'],
		lang: 'BASH',
		code: `npx playwright test --trace on
npx playwright show-trace test-results/practice-chromium/trace.zip`,
	},
	{
		id: 'pw-cli-filter',
		mode: 'single',
		category: 'Playwright CLI & Debugging',
		title: 'Filter by File, Title, or @tag',
		summary: 'Target a subset of specs using file paths, -g title matching, or --grep tags.',
		keywords: ['grep', 'tag', 'filter', 'smoke', 'spec'],
		lang: 'BASH',
		code: `npx playwright test tests/checkout.spec.ts
npx playwright test -g "dynamic dropdown"
npx playwright test --grep "@smoke" --grep-invert "@flaky"`,
	},
	{
		id: 'pw-cli-snapshots-report',
		mode: 'single',
		category: 'Playwright CLI & Debugging',
		title: 'Update Visual Snapshots & Open HTML Report',
		summary: 'Refresh baseline visual regression screenshots and open the interactive HTML report.',
		keywords: ['snapshot', 'update-snapshots', 'report', 'show-report'],
		lang: 'BASH',
		code: `npx playwright test --update-snapshots
npx playwright show-report`,
	},

	// ---------------------------------------------------------------------------
	// 3. Maven, TestNG & Git for QA
	// ---------------------------------------------------------------------------
	{
		id: 'mvn-testng-suite',
		mode: 'single',
		category: 'Maven, TestNG & Git for QA',
		title: 'Maven: Run Specific TestNG XML, Class, or Group',
		summary: 'Execute targeted Selenium/TestNG suites from the CLI or CI pipeline.',
		keywords: ['maven', 'mvn', 'testng', 'suiteXmlFile', 'groups', 'Dtest'],
		lang: 'BASH',
		code: `mvn test -DsuiteXmlFile=testng.xml
mvn test -Dtest=LoginTest#testValidLogin
mvn test -Dgroups=smoke`,
	},
	{
		id: 'mvn-clean-skip',
		mode: 'single',
		category: 'Maven, TestNG & Git for QA',
		title: 'Maven: Clean Build, Skip Tests & Rerun Failed Suite',
		summary: 'Compile without running tests, or rerun only failures from TestNG output.',
		keywords: ['mvn', 'clean', 'install', 'skipTests', 'testng-failed.xml'],
		lang: 'BASH',
		code: `mvn clean install -DskipTests
mvn test -DsuiteXmlFile=test-output/testng-failed.xml`,
	},
	{
		id: 'git-qa-workflow',
		mode: 'single',
		category: 'Maven, TestNG & Git for QA',
		title: 'Git: Branch, Stash WIP & Rebase Cleanly',
		summary: 'Everyday Git workflow for keeping automation PRs clean without merge clutter.',
		keywords: ['git', 'branch', 'switch', 'stash', 'rebase', 'status'],
		lang: 'BASH',
		code: `git switch -c feat/playwright-practice-tests
git stash push -m "wip: dropdown selector"
git stash pop
git fetch origin && git rebase origin/main`,
	},
];
