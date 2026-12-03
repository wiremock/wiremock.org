import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// The header logo links to the docs home rather than the site root:
// /dotnet/ on the .NET docs, /docs/ everywhere else.
export const onRequest = defineRouteMiddleware((context) => {
	const inDotnet = context.url.pathname.startsWith('/dotnet/');
	context.locals.starlightRoute.siteTitleHref = inDotnet ? '/dotnet/' : '/docs/';
});
