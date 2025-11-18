export function asyncWrapper(fn) {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      console.error("Error occurred:", error.message);
      next();
    }
  };
}
