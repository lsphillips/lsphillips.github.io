import {
	dirname,
	join,
	relative,
	resolve
} from 'node:path';
import assert from 'node:assert/strict';
import {
	rm
} from 'node:fs/promises';
import * as nano from 'htmlnano';
import * as home from './src/templates/home.js';
import * as notFound from './src/templates/404.js';
import * as cv from './src/templates/cv.js';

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

async function getData (path)
{
	const file = join(datadir, path);

	try
	{
		return Bun.YAML.parse(
			await Bun.file(file).text()
		);
	}
	catch (cause)
	{
		throw new Error(`Data file ${path} does not exist or could not be parsed.`, {
			cause
		});
	}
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

async function renderPages (pages)
{
	const entrypoints = [],
	      files       = {};

	for (
		const name of Object.keys(pages)
	)
	{
		const {
			data,
			path,
			llmPath,
			template
		} = pages[name];

		assert(data, `Page ${name} must have a data file.`);
		assert(path, `Page ${name} must have a web path.`);
		assert(template?.renderForWeb, `Page ${name} must have a template that renders for the web.`);

		const model = await getData(data);

		if (llmPath)
		{
			assert(template?.renderForLlms, `Page ${name} must have a template that renders for LLMs.`);

			await Bun.write(
				join(outdir, llmPath), template.renderForLlms(model)
			);
		}

		const entrypoint = resolve(path);

		files[entrypoint] = await minifyHtml(template.renderForWeb(
			model, createPathBuilder(entrypoint)
		));

		entrypoints.push(entrypoint);
	}

	await Bun.build({
		entrypoints,
		files,
		outdir,
		target : 'browser',
		format : 'esm',
		root   : resolve('.'),
		minify : true,
		naming : {
			entry : '[dir]/[name].[ext]',
			chunk : '[hash].[ext]',
			asset : '[hash].[ext]'
		},
		publicPath : '/'
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

console.log('Cleaning up existing website build...');

await rm(outdir, {
	recursive : true,
	force     : true
});

console.log('Rendering pages...');

await renderPages({
	'home' : {
		data     : 'home.yaml',
		path     : 'index.html',
		llmPath  : 'llms.txt',
		template : home
	},
	'cv' : {
		data     : 'cv.yaml',
		path     : 'cv/index.html',
		llmPath  : 'cv.md',
		template : cv
	},
	'404' : {
		data     : '404.yaml',
		path     : '404.html',
		template : notFound
	}
});

console.log('Website built successfully.');
