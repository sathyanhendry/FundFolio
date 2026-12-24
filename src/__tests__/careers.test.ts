import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREERS_EMAIL,
  formatCareerContactLine,
  JOB_OPENINGS,
} from '../data/careers.ts';

describe('Careers footer section (REQ-6)', () => {
  it('REQ-6 AC-1 lists company job openings with required fields', () => {
    assert.ok(JOB_OPENINGS.length > 0);
    for (const job of JOB_OPENINGS) {
      assert.ok(job.id.trim().length > 0);
      assert.ok(job.title.trim().length > 0);
      assert.ok(job.location.trim().length > 0);
    }
  });

  it('REQ-6 AC-1 exposes support@fundfolio.in as the application email', () => {
    assert.equal(CAREERS_EMAIL, 'support@fundfolio.in');
    assert.equal(formatCareerContactLine(), 'Apply at support@fundfolio.in');
  });
});
