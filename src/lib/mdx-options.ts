import type { MDXRemoteProps } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'

/**
 * MDX pipeline options for next-mdx-remote.
 *
 * These were configured in next.config.js under `mdxOptions`, but that only
 * applies to .mdx files compiled by the webpack loader. Every page here renders
 * through <MDXRemote>, which takes its own options, so the plugins never ran:
 * headings shipped without ids, which left the table of contents permanently
 * empty and broke in-page anchor links.
 *
 * Only rehype-slug is safe to add. remark-gfm 4 needs micromark 4, while
 * next-mdx-remote 4.4.1 bundles the MDX 2 pipeline on micromark 3 — adding it
 * fails every page with "Cannot read properties of undefined (reading
 * 'inTable')". Tables in content use the InfoTable component, not GFM syntax.
 * Syntax highlighting is likewise left out: code blocks render through the
 * CodeBlock component, which rehype-highlight would fight.
 */
export const mdxOptions: MDXRemoteProps['options'] = {
  mdxOptions: {
    rehypePlugins: [rehypeSlug],
  },
}
