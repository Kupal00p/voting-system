import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FeatureCard from '../components/ui/FeatureCard';

const LandingPage = () => {
  const features = [
    {
      title: "Real-Time Results",
      description: "Watch election results update in real-time as votes are cast, ensuring transparency and immediate feedback."
    },
    {
      title: "Cross-Platform Offline Mode",
      description: "Access the system seamlessly across devices, with offline capabilities for uninterrupted voting."
    },
    {
      title: "Transparent & Fair",
      description: "Built-in mechanisms ensure fair elections with complete transparency and auditability of the voting process."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section id="hero" className="min-h-screen pt-24 pb-12 bg-royal-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 h-full flex items-center justify-center relative z-10"
        >
          <div className="max-w-4xl mx-auto text-center">
            <img 
              src="/logo-large.png" 
              alt="DYCI Logo" 
              className="w-32 h-32 mx-auto mb-6"
            />
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              WELCOME TO
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              DYCI E.V.O.T.E
            </h2>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-royal-blue mb-4">
              FEATURES
            </h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-royal-blue mb-4">
              ABOUT E.V.O.T.E
            </h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 text-lg mb-6 text-center">
              E.V.O.T.E is a smart campus election system designed to provide a secure, fast, and transparent voting experience to DYCI students and staff. It features live election tracking to ensure transparency and uses secure data encryption for candidate profiles and centralized resolution to make informed decisions.
            </p>
            <p className="text-gray-700 text-lg mb-6 text-center">
              The system represents the start of new era trends, keeping up with current applied tech and targeting modern solutions. E.V.O.T.E makes managing election easy for every class officer, trainer to Phil-support. Designed for students, candidates, and election committees alike, E.V.O.T.E makes campus election organization simple, reliable, and platform inclusive.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-12 bg-golden-yellow">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-dark-navy mb-12">
            FEEDBACK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-4">
                <span className="text-4xl text-golden-yellow">★★★★★</span>
              </div>
              <p className="text-gray-700 text-center italic">
                "The system is very user-friendly and makes voting a breeze!"
              </p>
              <p className="text-gray-500 text-center mt-4">- BSIT Student</p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-4">
                <span className="text-4xl text-golden-yellow">★★★★★</span>
              </div>
              <p className="text-gray-700 text-center italic">
                "Real-time results feature is amazing! Makes the election transparent."
              </p>
              <p className="text-gray-500 text-center mt-4">- BSCS Faculty</p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-4">
                <span className="text-4xl text-golden-yellow">★★★★★</span>
              </div>
              <p className="text-gray-700 text-center italic">
                "Secure and efficient. Perfect for our campus elections!"
              </p>
              <p className="text-gray-500 text-center mt-4">- Election Committee</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;