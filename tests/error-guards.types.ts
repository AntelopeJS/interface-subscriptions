import {
  isInvalidSubscriptionRequestError,
  isInvalidSubscriptionStateError,
  isSubscriptionError,
  isSubscriptionNotFoundError,
  isSubscriptionPaymentError,
} from "../src/index";
import type {
  InvalidSubscriptionRequestError,
  InvalidSubscriptionStateError,
  SubscriptionError,
  SubscriptionNotFoundError,
  SubscriptionPaymentError,
} from "../src/index";

type Narrows<Value, Target> = [Value] extends [Target] ? true : false;

/** Narrows the value a strict `catch (error)` clause binds, which is `unknown`. */
export function narrowCaught(): void {
  try {
    return;
  } catch (error) {
    if (isSubscriptionError(error)) {
      true satisfies Narrows<typeof error, SubscriptionError>;
    }
    if (isSubscriptionNotFoundError(error)) {
      true satisfies Narrows<typeof error, SubscriptionNotFoundError>;
    }
    if (isInvalidSubscriptionRequestError(error)) {
      true satisfies Narrows<typeof error, InvalidSubscriptionRequestError>;
    }
    if (isInvalidSubscriptionStateError(error)) {
      true satisfies Narrows<typeof error, InvalidSubscriptionStateError>;
    }
    if (isSubscriptionPaymentError(error)) {
      true satisfies Narrows<typeof error, SubscriptionPaymentError>;
    }
  }
}

declare const unknownValue: unknown;

export const unknownResults: boolean[] = [
  isSubscriptionError(unknownValue),
  isSubscriptionNotFoundError(unknownValue),
  isInvalidSubscriptionRequestError(unknownValue),
  isInvalidSubscriptionStateError(unknownValue),
  isSubscriptionPaymentError(unknownValue),
];
