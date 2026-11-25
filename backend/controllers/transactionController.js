import pool from '../db.js';

export const getTransactions = async (req, res) => {
    const { startDate, endDate, categoryId, type, search, limit = 50, offset = 0} = req.query;

    const conditions = ['t.useR_id = $1'];
    const values = [req.userId];
    let idx = 2;

    if (startDate) {
        conditions.push(`t.transaction_date >= $${idx++}`);
        values.push(startDate);
    }
    if (endDate) {
        conditions.push(`t.transaction_date <= $${idx++}`);
        values.push(endDate);
    }
    if (categoryId) {
        conditions.push(`t.category_id = $${idx++}`);
        values.push(categoryId);
    }
    if (type) {
        conditions.push(`t.type = $${idx++}`);
        values.push(type);
    }
    if (startDate) {
        conditions.push(`g]t.transaction_date >= $${idx++}`);
        values.push(startDate);
    }
};