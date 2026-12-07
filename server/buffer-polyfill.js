
if (typeof Buffer.SlowBuffer === 'undefined') {
  Buffer.SlowBuffer = function SlowBuffer(size) {
    return Buffer.allocUnsafe(size);
  };
}


if (Buffer.SlowBuffer.prototype === undefined) {
  Buffer.SlowBuffer.prototype = Object.create(Buffer.prototype);
}
