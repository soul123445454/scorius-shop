import { db } from '../lib/db.js';
const r = await db.execute("select category, name, images from products where images is not null");
const seen = {};
for (const row of r.rows) {
  if (!seen[row.category]) {
    seen[row.category] = row;
    console.log(row.category + ' | ' + row.name + ' | ' + row.images);
  }
}
