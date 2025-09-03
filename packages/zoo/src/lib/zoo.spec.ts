import { zoo } from './zoo.js';

describe('zoo', () => {
  it('should work', () => {
    const result = zoo();
    expect(result).toMatch(
      /^\[ZOO\] (cow says moo|dog says woof|pig says oink)!$/
    );
  });
});
