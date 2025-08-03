const db = require('../config/db');

const Event = {
    //for creating event
  create: async ({ event_name, event_date, event_time, cost, event_image, location, contact, priority, tags }) => {
    const sql = `
      INSERT INTO events (event_name, event_date, event_time, cost, event_image, location, contact, priority , tags)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *;
    `;
    
    const values = [event_name, event_date, event_time, cost, event_image, location, contact, priority, tags || null ];
    
    const { rows } = await db.query(sql, values);
    return rows[0];
  },

  //for reading event with filters
  findAll: async () => {
    const sql = `
      SELECT * FROM events
      WHERE active = TRUE AND event_date >= CURRENT_DATE
      ORDER BY priority DESC, event_date ASC;
    `;
    const { rows } = await db.query(sql);
    return rows;
  },

  //for reading event by id
  findById: async (id) => {
    const sql = `SELECT * FROM events WHERE id = $1`;
    const { rows } = await db.query(sql, [id]);
    return rows[0];
  },


    //for updating which as id n  what as dataevent, which has all fields
    updateById: async (id, eventData) => {
    const { event_name, event_date, event_time, cost, event_image, location, contact, active, priority , tags } = eventData;
    const sql = `
      UPDATE events 
      SET event_name = $1, event_date = $2, event_time = $3, cost = $4, event_image = $5, location = $6, contact = $7, active = $8, priority = $9, tags = $10
      WHERE id = $11
      RETURNING *;
    `;
    const values = [event_name, event_date, event_time, cost, event_image, location, contact, active, priority, tags, id];
    const { rows } = await db.query(sql, values);
    return rows[0];
  },


  //deleting an event by event id
    removeById: async (id) => {
    const sql = `DELETE FROM events WHERE id = $1 RETURNING *`;
    const { rows } = await db.query(sql, [id]);
    return rows[0];
  },


  //for getting history
   findCompleted: async () => {
    const sql = `
      SELECT * FROM events 
      WHERE event_date < CURRENT_DATE 
      ORDER BY event_date DESC;
    `;
    const { rows } = await db.query(sql);
    return rows;
  },



  findRecommendations: async (userInterests) => {
    if (!userInterests || userInterests.length === 0) {
      return []; // Return empty if user has no interests
    }

    const sql = `
      SELECT * FROM events
      WHERE active = TRUE 
      AND event_date >= CURRENT_DATE 
      AND tags && $1 
      ORDER BY event_date ASC;
    `;
    
    const { rows } = await db.query(sql, [userInterests]);
    return rows;
  }







};

module.exports = Event;