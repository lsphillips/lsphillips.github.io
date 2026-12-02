export function renderForWeb ({
	title,
	stylesheet,
	keywords,
	description
}, paths)
{
	return `<head>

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

		${ keywords?.length ?
			`<meta name="description" content="${ keywords.join(',') }" />` : ''
		}

		${ description ?
			`<meta name="description" content="${ description }" />` : ''
		}

		<link href="${ paths.asset(stylesheet) }" rel="stylesheet" />

	</head>`;
}
