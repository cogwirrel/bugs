import { it } from 'vitest';
import { createTree } from '@nx/devkit/testing';
import { addProjectConfiguration, readProjectConfiguration } from '@nx/devkit';

it('should ideally not log a warning', () => {
  const tree = createTree();
  addProjectConfiguration(tree, 'foo', {
    root: '.',
  });
  readProjectConfiguration(tree, 'foo'); // <- prints the warning
});
