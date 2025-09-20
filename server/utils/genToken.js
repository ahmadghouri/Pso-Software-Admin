import JWT from "jsonwebtoken";

export const genToken = (usedId) => {
  return JWT.sign({ id: usedId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};
