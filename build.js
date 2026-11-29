import {
	dirname,
	join,
	relative,
	resolve
} from 'node:path';
import {
	rm
} from 'node:fs/promises';
import * as nano from 'htmlnano';
import {
	renderHomePage
} from './src/templates/home.js';
import {
	render404Page
} from './src/templates/404.js';
import {
	renderLlmsTxt
} from './src/templates/llms.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

const datadir = './data';
const outdir  = './website';
const srcdir  = './src';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function createPathBuilder (entrypoint)
{
	function reference (file)
	{
		const path = relative(
			dirname(entrypoint), file
		);

		// Mark local file paths as relative so Bun doesn't
		// treat them as package names.
		return path.startsWith('.') ? path : `./${path}`;
	}

	return {

		asset (file)
		{
			return reference(
				join(srcdir, file)
			);
		},

		image (image)
		{
			return reference(
				join(datadir, 'images', image)
			);
		}
	};
}

async function getData (name)
{
	const file = join(datadir, `${name}.yaml`);

	return Bun.YAML.parse(
		await Bun.file(file).text()
	);
}

async function minifyHtml (html)
{
	const result = await nano.process(html, {
		collapseAttributeWhitespace : true,
		collapseWhitespace          : 'aggressive',
		deduplicateAttributeValues  : true,
		removeComments              : 'all',
		removeEmptyAttributes       : true,
		removeAttributeQuotes       : false,
		removeUnusedCss             : true,
		minifyCss                   : false,
		minifyJs                    : false,
		minifyJson                  : true,
		minifySvg                   : false,
		minifyConditionalComments   : true,
		removeRedundantAttributes   : true,
		collapseBooleanAttributes   : true,
		mergeStyles                 : false,
		mergeScripts                : false,
		sortAttributesWithLists     : false,
		sortAttributes              : true,
		minifyUrls                  : false,
		removeOptionalTags          : false,
		normalizeAttributeValues    : false
	});

	return result.html;
}

async function renderHtmlPages (pages)
{
	const entrypoints = [],
	      files       = {};

	for (const { name, path, template } of pages)
	{
		let entrypoint = resolve(`${path}.html`);

		files[entrypoint] = await minifyHtml(template(
			await getData(name), createPathBuilder(entrypoint)
		));

		entrypoints.push(entrypoint);
	}

	await Bun.build({
		entrypoints,
		files,
		outdir,
		target : 'browser',
		format : 'esm',
		minify : true,
		naming : {
			entry : '[dir]/[name].[ext]',
			chunk : '[hash].[ext]',
			asset : '[hash].[ext]'
		},
		publicPath : '/'
	});
}

async function renderRobotFiles ()
{
	const text = renderLlmsTxt(
		await getData('home')
	);

	await Bun.write(
		join(outdir, 'llms.txt'), text
	);
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

console.log('Cleaning up existing website build...');

await rm(outdir, {
	recursive : true,
	force     : true
});

console.log('Rendering HTML pages...');

await renderHtmlPages([
	{ name : 'home', path : 'index', template : renderHomePage },
	{ name : '404',  path : '404',   template : render404Page }
]);

console.log('Rendering robot files...')

await renderRobotFiles();

console.log('Website built successfully.');
