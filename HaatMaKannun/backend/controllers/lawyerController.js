import  db  from "../db.js"; 

export const getAllLawyers = (req, res) => {
  const query = "SELECT * FROM lawyers";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
