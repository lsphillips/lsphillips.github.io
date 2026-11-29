import {
	resolve
} from 'node:path';
import {
	watch
} from 'node:fs';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

const datadir = resolve('data');
const outdir  = resolve('website');
const srcdir  = resolve('src');

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function observe (targets, handler)
{
	let working = false,
		queuing = false;

	async function work (_, path)
	{
		if (working)
		{
			queuing = true;

			return;
		}

		working = true;
		queuing = false;

		try
		{
			await handler(path);
		}
		catch (error)
		{
			console.error(error);
		}

		working = false;

		if (queuing)
		{
			work();
		}
	}

	for (const target of targets)
	{
		watch(target, { recursive : true }, work);
	}
}

async function build ()
{
	const child = Bun.spawn([process.execPath, 'build.js'], {
		stdout : 'inherit',
		stderr : 'inherit'
	});

	const exitCode = await child.exited;

	if (exitCode !== 0)
	{
		throw new Error(`Build failed with exit code ${exitCode}.`);
	}
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

// Build.
await build();

// Serve.
const routes = {
	'/*' : { dir : outdir }
};

const server = Bun.serve({
	routes, port : 1992
});

console.log(`Development server started on port ${server.port}.`);

// Watch.
observe([srcdir, datadir], async () =>
{
	console.log(`Changes detected. Rebuilding...`);

	// Build.
	await build();

	// Reload server.
	//
	// This is required because the build recreates the
	// output directory by deleting it first.
	server.reload({
		routes
	});
});
