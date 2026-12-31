/**
 * Sätteri HAST plugins that ensure rendered Markdown tables and code blocks meet WCAG 2.1 AA:
 * 1. Adds `scope="col"` to header `<th>` cells inside `<thead>`.
 * 2. Wraps `<table>` in a keyboard-focusable horizontal scroll container (`.table-scroll`).
 * 3. Pass 1 wraps `<pre>` in `.code-block`; Pass 2 prepends `.code-header` inside `.code-block`.
 */
export function accessibleMarkdownHastPlugins() {
	const tableAndPreWrapper = {
		name: 'accessible-markdown-wrappers',
		element: [
			{
				filter: ['th'],
				visit(node, ctx) {
					const tr = ctx.parent(node);
					const section = tr ? ctx.parent(tr) : undefined;
					if (section && section.type === 'element' && section.tagName === 'thead') {
						if (!node.properties?.scope) {
							ctx.setProperty(node, 'scope', 'col');
						}
					}
				},
			},
			{
				filter: ['table'],
				visit(node, ctx) {
					ctx.wrapNode(node, {
						type: 'element',
						tagName: 'div',
						properties: {
							className: ['table-scroll'],
							tabIndex: 0,
							role: 'region',
							'aria-label': 'Scrollable data table',
						},
						children: [],
					});
				},
			},
			{
				filter: ['pre'],
				visit(node, ctx) {
					ctx.wrapNode(node, {
						type: 'element',
						tagName: 'div',
						properties: {
							className: ['code-block'],
						},
						children: [],
					});
				},
			},
		],
	};

	const codeHeaderInjector = {
		name: 'accessible-code-headers',
		element: {
			filter: ['div'],
			visit(node, ctx) {
				const classes = node.properties?.className;
				if (!Array.isArray(classes) || !classes.includes('code-block')) return;
				const preChild = node.children?.find(
					(child) => child.type === 'element' && child.tagName === 'pre',
				);
				if (!preChild || preChild.type !== 'element') return;

				const rawLang =
					preChild.properties?.['data-language'] ||
					preChild.properties?.dataLanguage ||
					'code';
				const lang = String(rawLang).toUpperCase();
				const langLower = lang.toLowerCase();

				ctx.prependChild(node, {
					type: 'element',
					tagName: 'div',
					properties: { className: ['code-header'] },
					children: [
						{
							type: 'element',
							tagName: 'span',
							properties: { className: ['code-lang'] },
							children: [{ type: 'text', value: lang }],
						},
						{
							type: 'element',
							tagName: 'button',
							properties: {
								type: 'button',
								className: ['copy-code-btn'],
								'aria-label': `Copy ${langLower} code snippet`,
							},
							children: [{ type: 'text', value: 'Copy' }],
						},
						{
							type: 'element',
							tagName: 'span',
							properties: {
								className: ['sr-only', 'copy-status'],
								'aria-live': 'polite',
							},
							children: [],
						},
					],
				});
			},
		},
	};

	return [tableAndPreWrapper, codeHeaderInjector];
}
