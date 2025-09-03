import { getRandomAnimal } from '@nx-hello-world/animal';
import { formatMessage } from '@nx-hello-world/util';

export function zoo(): string {
  const result = getRandomAnimal();
  const message = `${result.name} says ${result.sound}!`;
  return formatMessage('ZOO', message);
}
