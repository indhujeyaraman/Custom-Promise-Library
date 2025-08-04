/**
 * TypeScript definitions for Custom Promise Library
 * 
 * This file provides type definitions for the CustomPromise library,
 * enabling better IDE support and type safety in TypeScript projects.
 */

declare class CustomPromise<T = any> {
  // Internal state constants
  static readonly PENDING: 'pending';
  static readonly FULFILLED: 'fulfilled';
  static readonly REJECTED: 'rejected';

  /**
   * Constructor - Initializes a new CustomPromise
   * @param executor Function that takes resolve and reject callbacks
   */
  constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void) => void);

  /**
   * .then() method - Handles fulfillment and rejection
   * @param onFulfilled Called when promise is fulfilled
   * @param onRejected Called when promise is rejected
   * @returns New promise for chaining
   */
  then<U = T>(
    onFulfilled?: ((value: T) => U | PromiseLike<U>) | null,
    onRejected?: ((reason: any) => U | PromiseLike<U>) | null
  ): CustomPromise<U>;

  /**
   * .catch() method - Shorthand for .then(null, onRejected)
   * @param onRejected Called when promise is rejected
   * @returns New promise for chaining
   */
  catch<U = never>(
    onRejected?: ((reason: any) => U | PromiseLike<U>) | null
  ): CustomPromise<T | U>;

  /**
   * .finally() method - Executes regardless of fulfillment or rejection
   * @param onFinally Called when promise settles
   * @returns New promise that preserves original state
   */
  finally(onFinally?: (() => void) | null): CustomPromise<T>;

  /**
   * Static method - Creates a resolved promise
   * @param value Value to resolve with
   * @returns Resolved promise
   */
  static resolve<T>(value: T | PromiseLike<T>): CustomPromise<T>;

  /**
   * Static method - Creates a rejected promise
   * @param reason Reason for rejection
   * @returns Rejected promise
   */
  static reject<T = never>(reason?: any): CustomPromise<T>;

  /**
   * Static method - Waits for all promises to resolve
   * @param promises Array of promises or values
   * @returns Promise that resolves with array of results
   */
  static all<T>(promises: readonly (T | PromiseLike<T>)[]): CustomPromise<T[]>;

  /**
   * Static method - Returns the first promise that settles
   * @param promises Array of promises or values
   * @returns Promise that settles with the first result
   */
  static race<T>(promises: readonly (T | PromiseLike<T>)[]): CustomPromise<T>;

  /**
   * Static method - Waits for all promises to settle
   * @param promises Array of promises or values
   * @returns Promise that resolves with array of settlement results
   */
  static allSettled<T>(promises: readonly (T | PromiseLike<T>)[]): CustomPromise<PromiseSettledResult<T>[]>;

  // Getters for debugging
  readonly state: 'pending' | 'fulfilled' | 'rejected';
  readonly value: T;
  readonly reason: any;
}

// PromiseSettledResult type (for allSettled method)
interface PromiseSettledResult<T> {
  status: 'fulfilled' | 'rejected';
  value?: T;
  reason?: any;
}

// PromiseLike interface for compatibility
interface PromiseLike<T> {
  then<TResult1 = T, TResult2 = never>(
    onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2>;
}

// Export for use in TypeScript projects
export = CustomPromise;
export as namespace CustomPromise; 