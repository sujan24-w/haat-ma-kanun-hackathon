import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  let token = req.headers.authorization?.replace('Bearer ', '');

  // 2️⃣ Or from cookies (if you store token in cookies)
  if (!token && req.cookies) {
    token = req.cookies['Authorization']?.replace('Bearer ', '');
  }

  console.log("Received token:", token);

  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' });
  }
};

export default authMiddleware;
