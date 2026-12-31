export type InterviewTopic =
	| 'Selenium WebDriver'
	| 'Playwright'
	| 'Java for QA'
	| 'API Testing'
	| 'Manual & Accessibility (WCAG)';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface InterviewQuestion {
	id: string;
	topic: InterviewTopic;
	difficulty: Difficulty;
	question: string;
	answer: string;
	codeSnippet?: string;
	codeLang?: string;
	proTip?: string;
}

export const INTERVIEW_TOPICS: Array<'All' | InterviewTopic> = [
	'All',
	'Selenium WebDriver',
	'Playwright',
	'Java for QA',
	'API Testing',
	'Manual & Accessibility (WCAG)',
];

export const DIFFICULTIES: Array<'All' | Difficulty> = [
	'All',
	'Beginner',
	'Intermediate',
	'Advanced',
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
	// ---------------------------------------------------------------------------
	// Selenium WebDriver (8)
	// ---------------------------------------------------------------------------
	{
		id: 'sel-stale-element',
		topic: 'Selenium WebDriver',
		difficulty: 'Intermediate',
		question: 'What causes StaleElementReferenceException in Selenium, and how do you handle it reliably?',
		answer:
			'It happens when a previously located WebElement is detached from the DOM due to a page navigation, AJAX re-render, or framework DOM replacement. Fix it by re-locating the element freshly inside your interaction helper or using ExpectedConditions.refreshed() / retrying on the locator (By) rather than caching WebElement instances.',
		codeSnippet: `By submitLocator = By.id("submitBtn");
wait.until(ExpectedConditions.refreshed(
    ExpectedConditions.elementToBeClickable(submitLocator)
)).click();`,
		codeLang: 'JAVA',
		proTip: 'Always pass By locators into wait helpers rather than stale WebElement variables.',
	},
	{
		id: 'sel-waits-comparison',
		topic: 'Selenium WebDriver',
		difficulty: 'Beginner',
		question: 'How do Implicit Wait, Explicit Wait, and FluentWait differ—and why shouldn’t you mix them?',
		answer:
			'Implicit Wait configures a global polling timeout on findElement() calls, Explicit Wait (WebDriverWait) waits for a specific ExpectedCondition on a single element, and FluentWait adds customizable polling intervals and ignored exceptions. Mixing Implicit and Explicit waits can combine timeouts unpredictably and slow down negative checks like invisibility assertions.',
		proTip: 'Keep implicit wait at 0 seconds and standardize on WebDriverWait in your BasePage.',
	},
	{
		id: 'sel-shadow-dom',
		topic: 'Selenium WebDriver',
		difficulty: 'Advanced',
		question: 'How do you interact with elements inside an Open Shadow DOM in Selenium 4?',
		answer:
			'Selenium 4 provides SearchContext hostShadow = hostElement.getShadowRoot(). From that SearchContext, you can query inner elements using CSS selectors (note that XPath is not supported inside ShadowRoot; use By.cssSelector).',
		codeSnippet: `WebElement host = driver.findElement(By.cssSelector("[data-testid='shadow-host']"));
SearchContext shadow = host.getShadowRoot();
shadow.findElement(By.cssSelector("[data-testid='shadow-input']")).sendKeys("SDET");`,
		codeLang: 'JAVA',
		proTip: 'Closed Shadow Roots cannot be pierced via getShadowRoot() by design.',
	},
	{
		id: 'sel-testng-listeners',
		topic: 'Selenium WebDriver',
		difficulty: 'Intermediate',
		question: 'Explain the roles of ITestListener and IRetryAnalyzer in a Selenium + TestNG framework.',
		answer:
			'ITestListener hooks into test lifecycle events (onTestStart, onTestFailure, onFinish) to attach screenshots and logs to reports like Allure or ExtentReports. IRetryAnalyzer implements retry(ITestResult) to automatically rerun transient flaky failures a fixed number of times before marking a test failed.',
		proTip: 'Attach IRetryAnalyzer globally using IAnnotationTransformer so you do not have to annotate every @Test.',
	},
	{
		id: 'sel-parallel-threadlocal',
		topic: 'Selenium WebDriver',
		difficulty: 'Advanced',
		question: 'Why is ThreadLocal<WebDriver> critical for parallel TestNG execution?',
		answer:
			'A static shared WebDriver instance causes race conditions across threads—one test quits or navigates the browser while another thread is mid-assertion. Wrapping WebDriver in ThreadLocal<WebDriver> isolates each thread’s browser session and ensures driver.quit() + threadLocal.remove() cleans up safely in @AfterMethod.',
		codeSnippet: `private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();
public static WebDriver getDriver() { return DRIVER.get(); }
public static void unload() { DRIVER.get().quit(); DRIVER.remove(); }`,
		codeLang: 'JAVA',
	},
	{
		id: 'sel-frames-windows',
		topic: 'Selenium WebDriver',
		difficulty: 'Beginner',
		question: 'How do you switch safely between iframes and browser tabs in Selenium WebDriver?',
		answer:
			'Use driver.switchTo().frame(locatorOrIndex) to enter an iframe and driver.switchTo().defaultContent() to return to the top document (or parentFrame() for one level up). For tabs/windows, save driver.getWindowHandle() before clicking, wait for getWindowHandles().size() > 1, then switch to the new handle.',
	},
	{
		id: 'sel-jsexecutor',
		topic: 'Selenium WebDriver',
		difficulty: 'Intermediate',
		question: 'When should you use JavascriptExecutor in Selenium, and what is the risk of overusing it?',
		answer:
			'Use JavascriptExecutor for browser-level operations WebDriver lacks natively—scrolling elements into view, reading computed DOM properties, or triggering JS events when custom overlays block clicks. Overusing js.executeScript("arguments[0].click()") bypasses real user visibility/interactivity checks and can hide genuine UI bugs.',
	},
	{
		id: 'sel-4-features',
		topic: 'Selenium WebDriver',
		difficulty: 'Beginner',
		question: 'What are the key improvements introduced in Selenium 4 compared to Selenium 3?',
		answer:
			'Selenium 4 adopted full W3C WebDriver compliance (dropping JSON Wire Protocol), built-in Selenium Manager for automatic driver binary resolution, Chrome DevTools Protocol (CDP) & BiDi support, Relative Locators (above, below, near), element-level screenshots, and a modernized Grid 4 architecture.',
	},

	// ---------------------------------------------------------------------------
	// Playwright (8)
	// ---------------------------------------------------------------------------
	{
		id: 'pw-auto-waiting',
		topic: 'Playwright',
		difficulty: 'Beginner',
		question: 'How does Playwright auto-waiting prevent flaky tests without manual Thread.sleep calls?',
		answer:
			'Before executing actions like click() or fill(), Playwright automatically runs actionability checks: the element must be attached to the DOM, visible, stable (not animating), receiving pointer events (not obscured), and enabled. Web-first assertions like expect(locator).toBeVisible() also auto-retry until the assertion passes or the timeout expires.',
	},
	{
		id: 'pw-context-vs-page',
		topic: 'Playwright',
		difficulty: 'Intermediate',
		question: 'What is the difference between Browser, BrowserContext, and Page in Playwright?',
		answer:
			'Browser is the heavy Chromium/Firefox/WebKit process launched once. BrowserContext is a lightweight, isolated incognito-like session with its own cookies, localStorage, and permissions (created in milliseconds). Page is a single tab inside a BrowserContext. Running tests in isolated BrowserContexts gives full test isolation at high speed.',
	},
	{
		id: 'pw-locators',
		topic: 'Playwright',
		difficulty: 'Beginner',
		question: 'Why does Playwright recommend getByRole(), getByLabel(), and getByTestId() over CSS or XPath?',
		answer:
			'User-facing locators align with how real users and assistive technologies perceive the page, making tests resilient to CSS refactors and enforcing accessible names/labels by design. When semantic text is dynamic or non-unique, getByTestId() provides an explicit, decoupled contract with developers.',
		codeSnippet: `await page.getByRole('button', { name: 'Start Wait' }).click();
await expect(page.getByTestId('delayed-element')).toBeVisible();`,
		codeLang: 'TS',
	},
	{
		id: 'pw-fixtures',
		topic: 'Playwright',
		difficulty: 'Intermediate',
		question: 'How do Playwright custom fixtures (test.extend) improve upon beforeEach/afterEach hooks?',
		answer:
			'Fixtures encapsulate setup and teardown per dependency, execute lazily only for tests that request them, compose cleanly across Page Objects and API clients, and guarantee teardown runs even if a test fails—avoiding brittle mutable global variables shared across beforeEach hooks.',
		codeSnippet: `export const test = base.extend<{ practicePage: PracticePage }>({
  practicePage: async ({ page }, use) => {
    const pp = new PracticePage(page);
    await pp.goto();
    await use(pp);
  },
});`,
		codeLang: 'TS',
	},
	{
		id: 'pw-api-mocking',
		topic: 'Playwright',
		difficulty: 'Intermediate',
		question: 'How do you intercept network requests or mock API responses in Playwright?',
		answer:
			'Use page.route(urlPattern, handler) to intercept matching HTTP requests. Inside the handler, call route.fulfill({ status, json }) to return a deterministic mock payload, route.abort() to simulate network outages, or route.fetch() to modify a real backend response before passing it to the browser.',
		codeSnippet: `await page.route('**/api/users', (route) =>
  route.fulfill({ status: 200, json: [{ id: 1, name: 'QA Admin' }] })
);`,
		codeLang: 'TS',
	},
	{
		id: 'pw-trace-viewer',
		topic: 'Playwright',
		difficulty: 'Beginner',
		question: 'How does Playwright Trace Viewer help debug CI failures faster than screenshots alone?',
		answer:
			'Trace Viewer records an interactive timeline of every test action with before/after DOM snapshots, console errors, network request/response bodies, and source line highlighting. Configuring trace: "on-first-retry" in playwright.config.ts captures rich traces only when a test fails, saving CI storage.',
	},
	{
		id: 'pw-parallel-sharding',
		topic: 'Playwright',
		difficulty: 'Advanced',
		question: 'How do Playwright workers and CI sharding scale large end-to-end suites?',
		answer:
			'Workers run test files (and tests when fullyParallel: true) concurrently across isolated OS processes on one machine. Sharding (--shard=1/4) splits the entire test suite across multiple CI containers in parallel, and blob reports can then be merged into a single HTML report.',
	},
	{
		id: 'pw-mcp-basics',
		topic: 'Playwright',
		difficulty: 'Intermediate',
		question: 'What is Playwright MCP, and how do QA teams use it effectively?',
		answer:
			'Playwright MCP (Model Context Protocol) exposes structured browser automation tools—primarily via the accessibility tree snapshot rather than raw screenshots—so AI agents can inspect live DOM states, verify user flows, explore edge cases, and generate grounded Playwright tests using real observed selectors.',
		proTip: 'Always pair AI-generated tests with deterministic assertions and run them in CI without LLM calls.',
	},

	// ---------------------------------------------------------------------------
	// Java for QA (7)
	// ---------------------------------------------------------------------------
	{
		id: 'java-hashmap',
		topic: 'Java for QA',
		difficulty: 'Intermediate',
		question: 'How does HashMap work internally in Java 8+, and why do hashCode() and equals() matter?',
		answer:
			'HashMap stores key-value entries in an array of buckets indexed by hashing key.hashCode(). On hash collisions, entries chain in a linked list—or convert into a balanced Red-Black tree once a bucket reaches 8 nodes (when capacity >= 64). If two keys are equal via equals(), they MUST return the same hashCode(), or lookups fail.',
	},
	{
		id: 'java-string-builder',
		topic: 'Java for QA',
		difficulty: 'Beginner',
		question: 'Compare String, StringBuilder, and StringBuffer in Java automation frameworks.',
		answer:
			'String is immutable (thread-safe, stored in the String pool; good for constants and locators). StringBuilder is mutable and non-synchronized (fastest for building dynamic JSON payloads, logs, or XPath strings inside loops). StringBuffer is mutable and synchronized (legacy thread-safe alternative, slower than StringBuilder).',
	},
	{
		id: 'java-collections-qa',
		topic: 'Java for QA',
		difficulty: 'Beginner',
		question: 'When would you choose List, Set, or Map in an SDET test framework?',
		answer:
			'Use List (ArrayList) for ordered UI elements like table rows or search results where duplicates may exist. Use Set (HashSet/LinkedHashSet) to verify uniqueness or compare unordered tag sets. Use Map (HashMap/LinkedHashMap) for test data rows, API headers, or key-value environment configurations.',
	},
	{
		id: 'java-exceptions',
		topic: 'Java for QA',
		difficulty: 'Intermediate',
		question: 'What is the difference between Checked and Unchecked exceptions, and how should QA design framework exceptions?',
		answer:
			'Checked exceptions (like IOException) inherit from Exception and must be handled or declared at compile time. Unchecked exceptions (like NoSuchElementException or NullPointerException) inherit from RuntimeException. QA frameworks commonly wrap low-level setup or config errors in meaningful custom RuntimeExceptions with context (e.g., LocatorNotFoundException).',
	},
	{
		id: 'java-oop-pom',
		topic: 'Java for QA',
		difficulty: 'Beginner',
		question: 'How are the four OOP pillars applied in a Page Object Model (POM) framework?',
		answer:
			'Encapsulation keeps By locators private while exposing public page actions (login()). Inheritance lets all pages extend a BasePage holding shared wait/click helpers. Polymorphism allows WebDriver interface references to run ChromeDriver or FirefoxDriver interchangeably. Abstraction hides test setup and driver mechanics behind clean domain methods.',
	},
	{
		id: 'java-streams',
		topic: 'Java for QA',
		difficulty: 'Intermediate',
		question: 'How do Java Streams simplify validating WebElement lists in Selenium?',
		answer:
			'Streams let you map WebElements to trimmed text, filter out blanks, sort, and collect results in one readable pipeline without manual temporary lists and for-loops.',
		codeSnippet: `List<String> actualModules = driver.findElements(By.cssSelector("#web-table td:nth-child(3)"))
    .stream()
    .map(WebElement::getText)
    .map(String::trim)
    .distinct()
    .sorted()
    .toList();`,
		codeLang: 'JAVA',
	},
	{
		id: 'java-final-finally-resources',
		topic: 'Java for QA',
		difficulty: 'Intermediate',
		question: 'Explain final vs finally vs try-with-resources in Java test code.',
		answer:
			'final makes variables constant, prevents method overriding, or blocks inheritance. finally always runs after try/catch (useful for cleanup, though tearDown in @AfterMethod is preferred for WebDriver). try-with-resources automatically closes AutoCloseable objects like FileInputStream (Excel/properties readers) without boilerplate finally blocks.',
	},

	// ---------------------------------------------------------------------------
	// API Testing (6)
	// ---------------------------------------------------------------------------
	{
		id: 'api-put-vs-patch',
		topic: 'API Testing',
		difficulty: 'Beginner',
		question: 'What is the difference between POST, PUT, and PATCH in REST APIs?',
		answer:
			'POST creates a new resource (non-idempotent—repeating it usually creates multiple records). PUT replaces an entire existing resource at a known URI (omitted optional fields may be reset to null/defaults). PATCH applies a partial update to only the fields specified in the request payload.',
	},
	{
		id: 'api-401-vs-403',
		topic: 'API Testing',
		difficulty: 'Beginner',
		question: 'How do HTTP 401 Unauthorized and 403 Forbidden differ in API test assertions?',
		answer:
			'401 means the client is unauthenticated—missing, invalid, or expired credentials/token. 403 means the server authenticated who the client is, but that user lacks authorization/permissions for the requested resource (e.g., a standard user calling an admin endpoint).',
	},
	{
		id: 'api-idempotency',
		topic: 'API Testing',
		difficulty: 'Intermediate',
		question: 'What is idempotency in REST APIs, and how should QA test for it?',
		answer:
			'An HTTP method is idempotent if executing the exact same request multiple times leaves the server in the same state as executing it once (GET, PUT, DELETE are idempotent; POST generally is not unless an Idempotency-Key header is enforced). QA tests this by replaying identical PUT/DELETE/payment requests and verifying no duplicate side effects occur.',
	},
	{
		id: 'api-auth-token-flow',
		topic: 'API Testing',
		difficulty: 'Intermediate',
		question: 'How do you manage dynamic OAuth 2.0 or JWT tokens across automated API tests?',
		answer:
			'Fetch or cache the token once before suite execution (or lazily per expired timestamp) via a dedicated auth helper, inject it via a REST Assured RequestSpecification / Playwright extraHTTPHeaders, and include negative tests verifying expired, tampered, and missing-scope tokens return 401/403.',
		codeSnippet: `RequestSpecification authSpec = new RequestSpecBuilder()
    .setBaseUri("https://api.example.com")
    .addHeader("Authorization", "Bearer " + tokenManager.getAccessToken())
    .setContentType(ContentType.JSON)
    .build();`,
		codeLang: 'JAVA',
	},
	{
		id: 'api-schema-validation',
		topic: 'API Testing',
		difficulty: 'Intermediate',
		question: 'Why is JSON Schema Validation important alongside status code assertions?',
		answer:
			'Status code 200 only verifies transport success. JSON Schema validation guarantees the contract—checking required keys, data types (string vs integer), enums, and nested array shapes—catching breaking backend changes even when an individual test field happens to look valid.',
		codeSnippet: `given().spec(authSpec)
  .when().get("/users/42")
  .then().statusCode(200)
  .body(matchesJsonSchemaInClasspath("schemas/user-schema.json"));`,
		codeLang: 'JAVA',
	},
	{
		id: 'api-pojo-vs-jsonpath',
		topic: 'API Testing',
		difficulty: 'Advanced',
		question: 'Compare POJO deserialization vs JsonPath assertions in REST Assured.',
		answer:
			'JsonPath is concise for quick field assertions on small payloads (body("items[0].id", equalTo(101))). Deserializing responses into typed POJOs/records (as(UserResponse.class)) provides compile-time type safety, cleaner multi-field assertions, and direct reuse between request builders and response verification in large suites.',
	},

	// ---------------------------------------------------------------------------
	// Manual & Accessibility (WCAG) (6)
	// ---------------------------------------------------------------------------
	{
		id: 'qa-severity-priority',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Beginner',
		question: 'Explain Severity vs. Priority in defect triage with real examples.',
		answer:
			'Severity measures technical/functional impact on the system (decided by QA), while Priority measures business urgency to fix (decided by PM/lead). Example: High Severity / Low Priority—app crashes on an obscure legacy IE/admin report used once a year. Low Severity / High Priority—company logo typo on the public pricing homepage.',
	},
	{
		id: 'qa-bva-ep',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Beginner',
		question: 'How do Boundary Value Analysis (BVA) and Equivalence Partitioning reduce test cases without losing coverage?',
		answer:
			'Equivalence Partitioning divides input domains into valid/invalid classes that behave identically, while BVA targets the edges where off-by-one bugs cluster. For an age field accepting 18–65, test partitions (10, 30, 80) plus exact boundaries: 17, 18, 19 and 64, 65, 66.',
	},
	{
		id: 'a11y-wcag-contrast',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Intermediate',
		question: 'What are the core WCAG 2.1 AA color contrast and focus visibility requirements?',
		answer:
			'Under WCAG 2.1 AA, normal text requires at least 4.5:1 contrast against its background, large text (18pt+ or 14pt+ bold) requires 3:1, and UI components/borders/focus indicators require 3:1 (Success Criterion 1.4.3 & 1.4.11). Focus indicators must never be hidden with outline: none unless replaced by an equally visible :focus-visible ring.',
	},
	{
		id: 'a11y-semantic-vs-aria',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Intermediate',
		question: 'Why should developers prefer native semantic HTML over ARIA roles whenever possible?',
		answer:
			'First rule of ARIA: do not use ARIA if a native HTML element already provides the semantics and keyboard behavior. A native <button> gives Enter/Space activation, tab focus, and button role automatically, whereas <div role="button"> requires manual tabindex="0", keydown handlers, and state attributes—making it error-prone.',
	},
	{
		id: 'a11y-keyboard-traps',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Intermediate',
		question: 'What is a keyboard trap (WCAG 2.1.2), and how should an accessible modal handle focus?',
		answer:
			'A keyboard trap occurs when a keyboard user can Tab into a widget or overlay and cannot exit it using Tab, Shift+Tab, or Escape. An accessible modal intentionally confines Tab cycling inside the open dialog (focus wrap) while ALWAYS allowing dismissal via Escape or a Close button, then restoring focus back to the trigger button.',
	},
	{
		id: 'a11y-testing-workflow',
		topic: 'Manual & Accessibility (WCAG)',
		difficulty: 'Advanced',
		question: 'Describe a practical QA testing workflow for WCAG 2.1 AA compliance.',
		answer:
			'Combine three layers: (1) Automated scans via axe-core in Playwright/Selenium CI to catch contrast, missing alt/label, and duplicate IDs (~30–40% of issues); (2) Keyboard-only manual navigation (Tab, Shift+Tab, Enter, Space, Arrows, Esc) across every modal, menu, and form; (3) Screen reader spot-checks (NVDA/VoiceOver) verifying live regions (aria-live) and heading order.',
		proTip: 'Automated tools cannot verify whether alt text is meaningful or focus order feels logical—manual keyboard testing is essential.',
	},
];
