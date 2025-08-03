const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  create: async ({ name, email, password, phone, interest, image }) => {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const sql = `
      INSERT INTO users (name, email, password, phone, interest, image)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, name, email, created_at;
    `;
    
    const values = [name, email, hashedPassword, phone || null, interest || null, image || null];
    
    const { rows } = await db.query(sql, values);
    return rows[0];
  },
 
  findByEmail: async (email) => {
    const sql = `SELECT * FROM users WHERE email = $1`;
    const { rows } = await db.query(sql, [email]);
    return rows[0];
  },

    findById: async (id) => {
    const sql = `SELECT * FROM users WHERE id = $1`;
    const { rows } = await db.query(sql, [id]);
    return rows[0];
  }

};

module.exports = User;