import { motion } from 'framer-motion';

const FeatureCard = ({ title, description }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-soft-beige p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-royal-blue">
          {title}
        </h3>
        <p className="text-dark-navy leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;