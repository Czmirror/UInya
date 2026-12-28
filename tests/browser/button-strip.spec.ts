// Checks button identity independently of Fabric rendering and network access.
import { expect, test } from '@playwright/test';
import { findButton } from '../../src/lib/components/Editor/buttonStrip';

test('button strip rejects mixed states, duplicate roles and incomplete placements', () => {
  const layer = (role: string, state = 'pressed') => ({
    __button: 'first/' + state + '/' + role,
    type: role === 'label' ? 'i-text' : 'group',
    objectCaching: true,
    calcTransformMatrix: () => [],
    render: () => {}
  });
  const frame = layer('frame');
  const icon = layer('icon');
  const label = layer('label');
  expect(findButton([{ ...label, __button: undefined }])).toBe('stripAdd');
  expect(findButton([label, icon, frame])).toEqual({ frame, icon, label, state: 'pressed' });
  const grouped = { ...frame, __button: undefined, getObjects: () => [frame, icon, label] };
  expect(findButton([grouped])).toBe('stripIncomplete');
  const second = [frame, icon, label].map(item => ({ ...item, __button: item.__button.replace('first', 'second') }));
  expect(findButton([grouped, ...second])).toBe('stripSelect');
  expect(findButton([grouped, ...second], grouped)).toBe('stripIncomplete');
  expect(findButton([grouped, ...second], second[2])).toMatchObject({ label: second[2] });
  expect(findButton([frame, icon])).toBe('stripIncomplete');
  expect(findButton([frame, label, label])).toBe('stripIncomplete');
  expect(findButton([frame, icon, layer('label', 'normal')])).toBe('stripIncomplete');
  expect(findButton([frame, icon, label, { ...label, __button: 'other/normal/label' }], icon))
    .toEqual({ frame, icon, label, state: 'pressed' });
});
