/**
 * Abstractions for "how do we reach the customer".
 * UI depends on these interfaces, never on concrete URL formats (DIP).
 */

export interface MessageLinkBuilder {
  /** Builds a link that opens a conversation, optionally pre-filled. */
  build(message?: string): string;
}

export interface CallLinkBuilder {
  build(): string;
}

export interface LocationLinkBuilder {
  /** Link that opens the location in a maps application. */
  directions(): string;
  /** URL safe to embed in an iframe. */
  embed(): string;
}

export interface ContactServices {
  readonly message: MessageLinkBuilder;
  readonly call: CallLinkBuilder;
  readonly location: LocationLinkBuilder;
}
