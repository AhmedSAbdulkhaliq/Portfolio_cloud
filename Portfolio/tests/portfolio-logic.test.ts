import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const logic = require('../assets/js/portfolio-logic.js');

test('parseTerminalCommand trims whitespace and normalizes command case', () => {
  assert.deepEqual(logic.parseTerminalCommand('   AWS   --help '), {
    command: 'aws',
    args: ['--help'],
  });
  assert.deepEqual(logic.parseTerminalCommand('   '), {
    command: '',
    args: [],
  });
});

test('executeTerminalCommand handles all supported commands and clear', () => {
  for (const cmd of ['help', 'about', 'skills', 'projects', 'aws', 'contact']) {
    const res = logic.executeTerminalCommand(cmd, 'en');
    assert.equal(res.type, 'output', `Expected output type for ${cmd}`);
    assert.ok(res.lines.length >= 3, `Expected multi-line output for ${cmd}`);
  }

  const cleared = logic.executeTerminalCommand('clear', 'en');
  assert.equal(cleared.type, 'clear');
  assert.deepEqual(cleared.lines, []);
});

test('executeTerminalCommand returns clear error for unknown command and supports Arabic', () => {
  const errEn = logic.executeTerminalCommand('sudo rm', 'en');
  assert.equal(errEn.type, 'error');
  assert.match(errEn.lines[0], /Command not found/);

  const helpAr = logic.executeTerminalCommand('help', 'ar');
  assert.equal(helpAr.type, 'output');
  assert.match(helpAr.lines[0], /محاكي/);
});

test('validateContactForm rejects invalid fields and accepts valid submissions', () => {
  const invalid = logic.validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, 'name_required');
  assert.equal(invalid.errors.email, 'email_invalid');
  assert.equal(invalid.errors.subject, 'subject_required');
  assert.equal(invalid.errors.message, 'message_too_short');

  const valid = logic.validateContactForm({
    name: 'Sarah Ahmed',
    email: 'sarah@example.com',
    subject: 'AWS Security Architecture Review',
    message: 'Hello, I would like to discuss a cloud security architecture role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl encodes recipient, subject, and body properly', () => {
  const url = logic.buildMailtoUrl('cloud@example.com', {
    name: 'Alex Doe',
    email: 'alex@domain.com',
    subject: 'VPC Inquiry',
    message: 'Testing mailto encoding & safety.',
  });
  assert.ok(url.startsWith('mailto:cloud%40example.com?subject=VPC%20Inquiry&body='));
  assert.ok(url.includes('Alex%20Doe'));
});

test('filterItemsByCategory and getArchitectureNodeById behave deterministically', () => {
  const items = [
    { name: 'EC2', category: 'cloud' },
    { name: 'IAM', category: 'security' },
  ];
  assert.equal(logic.filterItemsByCategory(items, 'all').length, 2);
  assert.deepEqual(logic.filterItemsByCategory(items, 'security'), [{ name: 'IAM', category: 'security' }]);

  const nodes = [{ id: 'alb', label: 'ALB' }, { id: 'ecs', label: 'ECS' }];
  assert.deepEqual(logic.getArchitectureNodeById(nodes, 'ecs'), { id: 'ecs', label: 'ECS' });
  assert.deepEqual(logic.getArchitectureNodeById(nodes, 'missing'), { id: 'alb', label: 'ALB' });
});
