// Posts are generated text. HTML inside them is shown as characters instead of being run or
// dropped, and links may only use ordinary schemes. The pipeline refuses such posts as well.
const ALLOWED = /^(?:https?:|mailto:|[^:/?#]*(?:[/?#]|$))/i;

export function literalHtml() {
	const walk = (node) => {
		for (const child of node.children ?? []) {
			if (child.type === 'raw' && !/^<br\s*\/?>$/i.test(child.value)) child.type = 'text';
			for (const name of ['href', 'src']) {
				const url = child.properties?.[name];
				if (url && !ALLOWED.test(String(url).replace(/[\u0000-\u0020]/g, ''))) delete child.properties[name];
			}
			walk(child);
		}
	};
	return walk;
}
