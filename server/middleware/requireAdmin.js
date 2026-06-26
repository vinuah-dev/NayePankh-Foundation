// Allows only users with the custom claim { admin: true }.
export const requireAdmin = (req, res, next) => {
  if (req.user?.admin === true) return next();
  return res.status(403).json({ message: "Admin access required" });
};
