import { motion } from "framer-motion";

function AIDashboard3D({ children }) {
  return (
    <motion.div
      className="ai-3d-dashboard"
      initial={{ rotateX: 10, rotateY: -10, opacity: 0 }}
      animate={{ rotateX: 0, rotateY: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      whileHover={{ rotateX: 3, rotateY: 3 }}
    >
      {children}
    </motion.div>
  );
}

export default AIDashboard3D;