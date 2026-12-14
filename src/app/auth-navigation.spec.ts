import { readLoginNavigationState } from './auth-navigation';

describe('readLoginNavigationState', () => {
  it('reads the account-created flag and email', () => {
    expect(
      readLoginNavigationState({ accountCreated: true, email: 'ada@example.com', navigationId: 3 })
    ).toEqual({ accountCreated: true, email: 'ada@example.com' });
  });

  it('returns an empty state for missing or non-object history state', () => {
    expect(readLoginNavigationState(null)).toEqual({});
    expect(readLoginNavigationState('x')).toEqual({});
  });

  it('ignores values of the wrong type', () => {
    expect(readLoginNavigationState({ accountCreated: 'yes', email: 42 })).toEqual({
      accountCreated: false,
      email: undefined,
    });
  });
});
