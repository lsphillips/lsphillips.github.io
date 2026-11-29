export function render404Page ({
	title,
	byline,
	excuses,
	explanation
}, paths)
{
	return `<!DOCTYPE html>

	<html>

		<head>

			<title>
				${ title }
			</title>

			<meta charset="utf-8" />

			<meta name="viewport" content="width=device-width, initial-scale=1" />

			<link rel="icon" href="${ paths.asset('favicons/32x32.png') }" sizes="32x32" />
			<link rel="icon" href="${ paths.asset('favicons/128x128.png') }" sizes="128x128" />
			<link rel="icon" href="${ paths.asset('favicons/192x192.png') }" sizes="192x192" />
			<link rel="icon" href="${ paths.asset('favicons/512x512.png') }" sizes="512x512" />

			<link rel="apple-touch-icon" href="${ paths.asset('favicons/180x180.png') }" />

			<link href="${ paths.asset('styles/404.css') }" rel="stylesheet" />

		</head>

		<body class="page">

			<div class="page__content">

				<div class="not-found">
					<header class="not-found__header">
						<h1 class="not-found__title">
							${ title }
						</h1>
						<h2 class="marquee not-found__byline">
							${ byline }
						</h2>
					</header>
					<p class="not-found__explanation">
						${ explanation }
					</p>
				</div>

			</div>

			<script>
				window.excuses = ${ JSON.stringify(excuses) }
			</script>

			<script type="module" src="${ paths.asset('scripts/404.js') }"></script>

		</body>

	</html>`;
}
