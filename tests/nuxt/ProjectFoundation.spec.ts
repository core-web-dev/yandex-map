import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';

import ProjectFoundation from '../../app/components/ProjectFoundation.vue';

describe('ProjectFoundation', () => {
  it('communicates the project purpose and every quality gate', async () => {
    const wrapper = await mountSuspended(ProjectFoundation);

    expect(wrapper.get('h1').text()).toBe('Yandex Map');
    expect(wrapper.get('section').attributes('aria-labelledby')).toBe('project-title');
    expect(wrapper.get('ul').attributes('aria-label')).toBe('Project quality gates');
    expect(wrapper.findAll('li').map((item) => item.get('h2').text())).toEqual([
      'Type safety',
      'Code quality',
      'Verification',
    ]);
  });
});
