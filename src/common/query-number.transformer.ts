import { Transform } from 'class-transformer';

export const ToQueryNumber = () =>
  Transform(({ value }) => {
    if (typeof value !== 'string') {
      return value;
    }

    const trimmedValue = value.trim();
    return trimmedValue === '' ? Number.NaN : Number(trimmedValue);
  });
