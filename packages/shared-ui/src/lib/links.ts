import { resolve } from '$app/paths';
import type { RouteId } from '$app/types';

type ExternalUrl = `https://${string}` | `http://${string}`;

/** A route of the site that uses the component, or an external URL. */
export type Href = RouteId | ExternalUrl;

export interface NavItem {
	name: string;
	href: Href;
	target?: string;
}

function isExternal(href: Href): href is ExternalUrl {
	return /^https?:/.test(href);
}

export function resolveHref(href: Href): string {
	return isExternal(href) ? href : resolve(href);
}
