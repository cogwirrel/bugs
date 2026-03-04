import { echo } from './procedures/echo.js';
import { t } from './init.js';

export const router = t.router;

export const appRouter = router({
  echo,
  foo: echo,
  bar: echo,
  baz: echo,
});

export type AppRouter = typeof appRouter;
