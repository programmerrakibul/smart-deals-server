import admin from "firebase-admin";
import serviceAccount from "../firebase-adminsdk-key.json" with{type: 'json'};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export const verifyToken = async (req, res, next) => {
  const authorization = req.headers.authorization;
  const token = authorization.split(" ")[1];
  
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    
    req.token_email = decoded.email
    next();
  } catch {
    res.status(403).send({ message: "Forbidden Access" });
  }
};
