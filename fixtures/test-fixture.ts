import { test as base, expect, Page } from '@playwright/test';
import { TodoPage } from '../tests/pages/TodoPage';

type Fixtures = {
  todoPage: TodoPage;
};

export const test = base.extend<Fixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto('/');
    await use(todoPage);
  },
});

export { expect };
