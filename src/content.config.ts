import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Cases de projeto. Um arquivo por idioma, com o MESMO nome de arquivo:
 *   src/content/projects/pt/<slug>.md
 *   src/content/projects/en/<slug>.md
 * O slug vira a URL: /projetos/<slug>/ e /en/projects/<slug>/
 *
 * O template da página segue a ordem fixa dos campos abaixo.
 * O corpo do Markdown (abaixo do frontmatter) entra na seção "Contexto e dados".
 */

const metric = z.object({
  value: z.string(),
  label: z.string(),
  /** true = aparece em número grande no destaque do projeto na home. */
  highlight: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** Frase curta usada no card da home e na meta description. */
        summary: z.string(),
        /** Controla o badge e o que o template mostra. */
        status: z.enum(['concluido', 'em-andamento', 'em-desenvolvimento']),
        /** Ordem na home (1 = primeiro). */
        order: z.number().int(),
        stack: z.array(z.string()).min(1),

        tldr: z.object({
          problem: z.string(),
          solution: z.string(),
          result: z.string(),
        }),

        role: z.string(),

        context: z.object({
          source: z.string(),
          volume: z.string(),
          limitations: z.array(z.string()).default([]),
        }),

        architecture: z.object({
          steps: z
            .array(
              z.object({
                label: z.string(),
                detail: z.string(),
              }),
            )
            .min(2),
          caption: z.string().optional(),
        }),

        decisions: z
          .array(
            z.object({
              title: z.string(),
              choice: z.string(),
              why: z.string(),
              tradeoff: z.string().optional(),
              /** true = decisão ainda em aberto (mostra o selo "em aberto"). */
              open: z.boolean().default(false),
            }),
          )
          .default([]),

        /** Só para projetos com resultados reais. Proibido em "em-desenvolvimento". */
        results: z
          .object({
            metrics: z.array(metric).default([]),
            findings: z.array(z.string()).default([]),
            media: z
              .array(
                z.object({
                  src: image(),
                  alt: z.string(),
                  caption: z.string().optional(),
                }),
              )
              .default([]),
            /** Telas que ainda faltam. Viram molduras "[TODO]" visíveis. */
            mediaTodo: z.array(z.string()).default([]),
          })
          .optional(),

        /** Previsão de conclusão. Obrigatória em "em-desenvolvimento". */
        eta: z.string().optional(),

        learnings: z.array(z.string()).default([]),
        nextSteps: z.array(z.string()).default([]),

        links: z
          .object({
            github: z.string().optional(),
            demo: z.string().optional(),
            video: z.string().optional(),
          })
          .default({}),
      })
      .superRefine((data, ctx) => {
        if (data.status === 'em-desenvolvimento') {
          if (data.results) {
            ctx.addIssue({
              code: 'custom',
              path: ['results'],
              message:
                'Projeto "em-desenvolvimento" não pode ter "results". Mostre só arquitetura planejada, stack, status e previsão.',
            });
          }
          if (!data.eta) {
            ctx.addIssue({
              code: 'custom',
              path: ['eta'],
              message: 'Projeto "em-desenvolvimento" precisa de "eta" (previsão). Use "[TODO: ...]" se ainda não souber.',
            });
          }
        }
      }),
});

export const collections = { projects };
