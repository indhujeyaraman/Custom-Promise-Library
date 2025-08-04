/**
 * Custom Promise Library - ES6 Module Version
 * 
 * This is the ES6 module version of the CustomPromise library.
 * It can be imported using: import CustomPromise from './custom-promise.es6.js'
 */

/**
 * Custom Promise Library - Educational Implementation
 * 
 * This implementation mimics native JavaScript Promises using ES6+ features.
 * It demonstrates core Promise concepts like state management, microtask queues,
 * and chaining behavior.
 */

class CustomPromise {
  // Internal state constants
  static PENDING = 'pending';
  static FULFILLED = 'fulfilled';
  static REJECTED = 'rejected';

  /**
   * Constructor - Initializes a new CustomPromise
   * @param {Function} executor - Function that takes resolve and reject callbacks
   * 
   * The executor function is called immediately with two functions:
   * - resolve(value): Transitions promise to fulfilled state
   * - reject(reason): Transitions promise to rejected state
   */
  constructor(executor) {
    // Internal state management
    this._state = CustomPromise.PENDING;
    this._value = undefined;
    this._reason = undefined;
    
    // Callback queues for chaining
    this._fulfillCallbacks = [];
    this._rejectCallbacks = [];
    this._finallyCallbacks = [];

    // Bind methods to preserve context
    this._resolve = this._resolve.bind(this);
    this._reject = this._reject.bind(this);

    // Execute the executor function immediately
    // This simulates the synchronous execution of the executor
    try {
      executor(this._resolve, this._reject);
    } catch (error) {
      // If executor throws, reject the promise
      this._reject(error);
    }
  }

  /**
   * Internal resolve method - Transitions promise to fulfilled state
   * @param {any} value - The value to resolve with
   * 
   * This method:
   * 1. Checks if promise is already settled (fulfilled/rejected)
   * 2. Updates state and value
   * 3. Queues fulfillment callbacks as microtasks
   */
  _resolve(value) {
    // Prevent multiple resolutions (Promise can only be settled once)
    if (this._state !== CustomPromise.PENDING) {
      return;
    }

    // Handle promise resolution with another promise (promise chaining)
    if (value instanceof CustomPromise) {
      value.then(this._resolve, this._reject);
      return;
    }

    // Handle thenable objects (objects with .then method)
    if (value && typeof value.then === 'function') {
      try {
        value.then(this._resolve, this._reject);
        return;
      } catch (error) {
        this._reject(error);
        return;
      }
    }

    // Update state and value
    this._state = CustomPromise.FULFILLED;
    this._value = value;

    // Queue fulfillment callbacks as microtasks
    // This ensures they execute after the current synchronous code
    this._queueMicrotask(() => {
      this._fulfillCallbacks.forEach(callback => {
        try {
          callback(this._value);
        } catch (error) {
          // If callback throws, it's handled by the next .catch()
          console.error('Error in fulfillment callback:', error);
        }
      });
      
      // Execute finally callbacks
      this._finallyCallbacks.forEach(callback => {
        try {
          callback();
        } catch (error) {
          console.error('Error in finally callback:', error);
        }
      });
    });
  }

  /**
   * Internal reject method - Transitions promise to rejected state
   * @param {any} reason - The rejection reason
   */
  _reject(reason) {
    // Prevent multiple rejections
    if (this._state !== CustomPromise.PENDING) {
      return;
    }

    // Update state and reason
    this._state = CustomPromise.REJECTED;
    this._reason = reason;

    // Queue rejection callbacks as microtasks
    this._queueMicrotask(() => {
      this._rejectCallbacks.forEach(callback => {
        try {
          callback(this._reason);
        } catch (error) {
          console.error('Error in rejection callback:', error);
        }
      });
      
      // Execute finally callbacks
      this._finallyCallbacks.forEach(callback => {
        try {
          callback();
        } catch (error) {
          console.error('Error in finally callback:', error);
        }
      });
    });
  }

  /**
   * Queue a microtask for async execution
   * Uses queueMicrotask if available, falls back to setTimeout
   * @param {Function} callback - Function to execute as microtask
   */
  _queueMicrotask(callback) {
    if (typeof queueMicrotask === 'function') {
      queueMicrotask(callback);
    } else {
      // Fallback for environments without queueMicrotask
      setTimeout(callback, 0);
    }
  }

  /**
   * .then() method - Handles fulfillment and rejection
   * @param {Function} onFulfilled - Called when promise is fulfilled
   * @param {Function} onRejected - Called when promise is rejected
   * @returns {CustomPromise} - New promise for chaining
   * 
   * This is the core method that enables promise chaining.
   * It returns a new promise that resolves/rejects based on the callback results.
   */
  then(onFulfilled, onRejected) {
    // Create a new promise for chaining
    return new CustomPromise((resolve, reject) => {
      // Wrapper function to handle fulfillment
      const handleFulfillment = (value) => {
        try {
          // If no onFulfilled provided, pass value through
          if (typeof onFulfilled !== 'function') {
            resolve(value);
            return;
          }
          
          // Execute onFulfilled and resolve with result
          const result = onFulfilled(value);
          resolve(result);
        } catch (error) {
          // If onFulfilled throws, reject the new promise
          reject(error);
        }
      };

      // Wrapper function to handle rejection
      const handleRejection = (reason) => {
        try {
          // If no onRejected provided, pass reason through
          if (typeof onRejected !== 'function') {
            reject(reason);
            return;
          }
          
          // Execute onRejected and resolve with result
          const result = onRejected(reason);
          resolve(result);
        } catch (error) {
          // If onRejected throws, reject the new promise
          reject(error);
        }
      };

      // Add callbacks to appropriate queues based on current state
      if (this._state === CustomPromise.PENDING) {
        // Promise is still pending, queue callbacks
        this._fulfillCallbacks.push(handleFulfillment);
        this._rejectCallbacks.push(handleRejection);
      } else if (this._state === CustomPromise.FULFILLED) {
        // Promise already fulfilled, execute immediately
        this._queueMicrotask(() => handleFulfillment(this._value));
      } else if (this._state === CustomPromise.REJECTED) {
        // Promise already rejected, execute immediately
        this._queueMicrotask(() => handleRejection(this._reason));
      }
    });
  }

  /**
   * .catch() method - Shorthand for .then(null, onRejected)
   * @param {Function} onRejected - Called when promise is rejected
   * @returns {CustomPromise} - New promise for chaining
   */
  catch(onRejected) {
    return this.then(null, onRejected);
  }

  /**
   * .finally() method - Executes regardless of fulfillment or rejection
   * @param {Function} onFinally - Called when promise settles
   * @returns {CustomPromise} - New promise that resolves/rejects with original value
   */
  finally(onFinally) {
    return new CustomPromise((resolve, reject) => {
      const handleFinally = () => {
        try {
          if (typeof onFinally === 'function') {
            onFinally();
          }
          
          // Preserve original promise's state and value
          if (this._state === CustomPromise.FULFILLED) {
            resolve(this._value);
          } else if (this._state === CustomPromise.REJECTED) {
            reject(this._reason);
          }
        } catch (error) {
          reject(error);
        }
      };

      if (this._state === CustomPromise.PENDING) {
        this._finallyCallbacks.push(handleFinally);
      } else {
        this._queueMicrotask(handleFinally);
      }
    });
  }

  /**
   * Static method - Creates a resolved promise
   * @param {any} value - Value to resolve with
   * @returns {CustomPromise} - Resolved promise
   */
  static resolve(value) {
    return new CustomPromise((resolve) => resolve(value));
  }

  /**
   * Static method - Creates a rejected promise
   * @param {any} reason - Reason for rejection
   * @returns {CustomPromise} - Rejected promise
   */
  static reject(reason) {
    return new CustomPromise((resolve, reject) => reject(reason));
  }

  /**
   * Static method - Waits for all promises to resolve
   * @param {Array} promises - Array of promises to wait for
   * @returns {CustomPromise} - Promise that resolves with array of results
   * 
   * This method:
   * 1. Returns immediately if promises array is empty
   * 2. Resolves when all promises resolve
   * 3. Rejects when any promise rejects
   */
  static all(promises) {
    return new CustomPromise((resolve, reject) => {
      // Handle empty array case
      if (!Array.isArray(promises) || promises.length === 0) {
        resolve([]);
        return;
      }

      const results = new Array(promises.length);
      let completedCount = 0;
      let hasRejected = false;

      promises.forEach((promise, index) => {
        // Convert non-promise values to promises
        const promiseToHandle = promise instanceof CustomPromise 
          ? promise 
          : CustomPromise.resolve(promise);

        promiseToHandle
          .then((value) => {
            if (!hasRejected) {
              results[index] = value;
              completedCount++;
              
              // Resolve when all promises complete
              if (completedCount === promises.length) {
                resolve(results);
              }
            }
          })
          .catch((reason) => {
            if (!hasRejected) {
              hasRejected = true;
              reject(reason);
            }
          });
      });
    });
  }

  /**
   * Static method - Returns the first promise that settles (resolves or rejects)
   * @param {Array} promises - Array of promises to race
   * @returns {CustomPromise} - Promise that settles with the first result
   */
  static race(promises) {
    return new CustomPromise((resolve, reject) => {
      if (!Array.isArray(promises) || promises.length === 0) {
        // Never resolves if no promises provided
        return;
      }

      promises.forEach((promise) => {
        const promiseToHandle = promise instanceof CustomPromise 
          ? promise 
          : CustomPromise.resolve(promise);

        promiseToHandle.then(resolve, reject);
      });
    });
  }

  /**
   * Static method - Waits for all promises to settle (resolve or reject)
   * @param {Array} promises - Array of promises to wait for
   * @returns {CustomPromise} - Promise that resolves with array of results
   */
  static allSettled(promises) {
    return new CustomPromise((resolve) => {
      if (!Array.isArray(promises) || promises.length === 0) {
        resolve([]);
        return;
      }

      const results = new Array(promises.length);
      let completedCount = 0;

      promises.forEach((promise, index) => {
        const promiseToHandle = promise instanceof CustomPromise 
          ? promise 
          : CustomPromise.resolve(promise);

        promiseToHandle
          .then((value) => {
            results[index] = { status: 'fulfilled', value };
            completedCount++;
            if (completedCount === promises.length) {
              resolve(results);
            }
          })
          .catch((reason) => {
            results[index] = { status: 'rejected', reason };
            completedCount++;
            if (completedCount === promises.length) {
              resolve(results);
            }
          });
      });
    });
  }

  /**
   * Getter for current state (useful for debugging)
   */
  get state() {
    return this._state;
  }

  /**
   * Getter for current value (useful for debugging)
   */
  get value() {
    return this._value;
  }

  /**
   * Getter for current reason (useful for debugging)
   */
  get reason() {
    return this._reason;
  }
}

// ES6 Module Export
export default CustomPromise; 