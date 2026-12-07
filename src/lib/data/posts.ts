import type { Component } from 'svelte';
import { slugify } from '$lib/seo';

export type Post = {
	slug: string;
	title: string;
	date: string;
	excerpt: string;
	image?: string;
	/** slug do produto relacionado (ex.: 'rtv-silicone'). Mostra um quadro com link no fim do post. */
	produto?: string;
	/** Data da última atualização (AAAA-MM-DD), se o post foi revisado */
	atualizado?: string;
	content?: Component;
};

type PostModule = {
	metadata: Omit<Post, 'slug' | 'content'>;
	default: Component;
};

const modules = import.meta.glob('/src/posts/*.md', { eager: true }) as Record<string, PostModule>;

// URL amigável a partir do nome do arquivo:
// "Óleo Lubrificante GN-80 - solução....md" -> "oleo-lubrificante-gn-80-solucao..."
function slugFromPath(path: string): string {
	return slugify(path.split('/').pop()?.replace(/\.md$/, '') ?? '');
}

export async function getPosts(): Promise<Post[]> {
	const posts = Object.entries(modules)
		.map(([path, file]) => {
			const slug = slugFromPath(path);
			if (slug && file.metadata) {
				return {
					slug,
					...file.metadata
				};
			}
			return undefined;
		})
		.filter((post): post is Post => !!post)
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
	const path = Object.keys(modules).find((candidate) => slugFromPath(candidate) === slug);
	const file = path ? modules[path] : undefined;

	if (!file || !file.metadata) {
		return undefined;
	}

	return {
		slug,
		...file.metadata,
		content: file.default // O conteúdo renderizado do markdown
	};
}
