<script lang="ts">
	import GitHubIcon from './GitHubIcon.svelte';
	import { resolveHref, type Href } from './links.js';

	let {
		copyrightName = 'Open-Xchange Oy',
		githubUrl = 'https://github.com/dovecot/website/',
		contactUrl,
		proUrl = ''
	}: {
		copyrightName?: string;
		githubUrl?: string;
		contactUrl?: Href;
		proUrl?: string;
	} = $props();
</script>

<footer class="bg-surface-container-lowest border-t border-outline-variant/30 transition-colors duration-300 w-full">
	<div class="max-w-container-max mx-auto px-gutter py-8 flex flex-col md:flex-row justify-between items-center gap-4">
		<div class="text-body-md text-on-surface-variant">
			<span>© {new Date().getFullYear()} <a href="https://ox.io/" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition-colors">{copyrightName}</a></span>
		</div>
		<div class="flex items-center gap-6">
			{#if proUrl}
				<a
					href={proUrl}
					class="text-body-md text-on-surface-variant hover:text-primary transition-colors"
				>
					Dovecot Pro
				</a>
			{/if}
			<a
				href={resolveHref('/legal')}
				class="text-body-md text-on-surface-variant hover:text-primary transition-colors"
			>
				Legal
			</a>
			{#if contactUrl}
				<a
					href={resolveHref(contactUrl)}
					class="text-body-md text-on-surface-variant hover:text-primary transition-colors"
				>
					Contact
				</a>
			{/if}
			<a
				href={githubUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 text-body-md text-on-surface-variant hover:text-primary transition-colors"
			>
				<GitHubIcon iconClass="w-5 h-5 fill-current" />
				Website Source
			</a>
		</div>
	</div>
</footer>
