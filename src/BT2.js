function getType(value) {
    const typeString = Object.prototype.toString.call(value);
    return typeString.slice(8, -1).toLowerCase();
}

// Example usage:
console.log(getType(null));    // Output: null
console.log(getType("Hello")); // Output: string
console.log(getType([1,2,3]));  // Output: array
console.log(getType(() => {}));    // 'function'