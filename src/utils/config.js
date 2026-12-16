exports.borrowLimit = () => Number(process.env.BORROW_LIMIT || 5);
exports.borrowDays = () => Number(process.env.BORROW_DAYS || 14);
exports.finePerDay = () => Number(process.env.FINE_PER_DAY || 10);
