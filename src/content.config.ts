import { defineCollection } from 'astro:content'
import { file, glob } from 'astro/loaders'
import { authorSchema } from './models/Author'
import { blogPostSchema } from './models/BlogPost'
import { entrySchema } from './models/Entry'
import { projectSchema } from './models/Project'

// id = file path normalized (github-slugger):
//   "My Great Post.md"   -> "my-great-post"  (spaces -> dashes, lowercased)
//   "camelCasePost.md"   -> "camelcasepost"  (camelCase not split)
//   "snake_case_name.md" -> "snake_case_name" (underscores kept)
// Use `generateId` or frontmatter `id` to override.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: blogPostSchema,
})

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: projectSchema,
})

// entry ids are usernames, the value of blog posts' `author` field
const authors = defineCollection({
  loader: file('src/content/authors/authors.json'),
  schema: authorSchema,
})

const entries = defineCollection({
  loader: glob({ base: './src/content/entries', pattern: '**/*.{md,mdx}' }),
  schema: entrySchema,
})

export const collections = { blog, projects, authors, entries }
