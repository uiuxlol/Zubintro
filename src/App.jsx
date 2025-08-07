import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Zap, Gamepad2, Snowflake, Rocket, Star, ChevronDown, Play, Pause } from 'lucide-react';
import './App.css';

// Import images
import cameraHole from './assets/camera_hole.png';
import moonZoom from './assets/moon_zoom.png';
import airplaneZoom from './assets/airplane_zoom.png';
import coolingFan from './assets/cooling_fan.png';
import gamingPhone from './assets/gaming_phone.png';
import sponsorAd1 from './assets/sponsor_ad_1.png';
import sponsorAd2 from './assets/sponsor_ad_2.png';

const ZubintroLanding = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);

  // Auto-scroll animation
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        window.scrollBy({ top: 1, behavior: 'smooth' });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const features = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Invisible Camera Technology",
      description: "Revolutionary hole camera design with quantum light capture",
      image: cameraHole,
      details: ["Quantum optical array", "AI-enhanced processing", "80% reduction in camera bump"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Unprecedented Zoom",
      description: "500x moon zoom and 200x sky detail capture capabilities",
      image: moonZoom,
      details: ["500x optical zoom", "Neural stabilization", "Atmospheric correction"]
    },
    {
      icon: <Snowflake className="w-8 h-8" />,
      title: "Advanced Cooling",
      description: "Dual quantum cooling system for peak performance",
      image: coolingFan,
      details: ["Zero energy consumption", "Adaptive thermal management", "24°C-48°C range"]
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Ultimate Gaming",
      description: "Console-quality gaming with 240Hz display",
      image: gamingPhone,
      details: ["50 TFLOPS gaming power", "240Hz refresh rate", "Haptic feedback 2.0"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(0,229,255,0.05)_49%,rgba(0,229,255,0.05)_51%,transparent_52%)] bg-[length:20px_20px]" />
      </div>

      {/* Play/Pause Control */}
      <motion.button
        className="fixed top-4 right-4 z-50 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-full p-3 hover:bg-cyan-500/30 transition-all"
        onClick={() => setIsPlaying(!isPlaying)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
      </motion.button>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <motion.div 
          className="text-center z-10"
          style={{ y: y1 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            ZUBINTRO
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Redefining Mobile Technology for 2050
          </motion.p>

          <motion.div
            className="relative mx-auto w-80 h-80 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse" />
            <img 
              src={cameraHole} 
              alt="Zubintro Device" 
              className="relative z-10 w-full h-full object-contain rounded-2xl"
            />
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <ChevronDown className="w-8 h-8 animate-bounce text-cyan-400" />
          </motion.div>
        </motion.div>

        <motion.div 
          className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent"
          style={{ y: y2 }}
        />
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Revolutionary Features
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/40 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cyan-500/20">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg mr-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-300 mb-6">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.details.map((detail, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-400">
                            <Star className="w-4 h-4 text-cyan-400 mr-2" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg blur-lg" />
                      <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="relative z-10 w-full h-64 object-contain rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zoom Capabilities Section */}
      <section className="relative py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Incredible Zoom Power
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl" />
              <img 
                src={moonZoom} 
                alt="Moon Zoom Capability"
                className="relative z-10 w-full h-96 object-contain rounded-2xl"
              />
              <div className="absolute bottom-4 right-4 bg-purple-600/80 backdrop-blur-sm rounded-full px-4 py-2 font-bold text-2xl">
                500x
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl" />
              <img 
                src={airplaneZoom} 
                alt="Airplane Zoom Capability"
                className="relative z-10 w-full h-96 object-contain rounded-2xl"
              />
              <div className="absolute bottom-4 right-4 bg-purple-600/80 backdrop-blur-sm rounded-full px-4 py-2 font-bold text-2xl">
                200x
              </div>
            </motion.div>
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Capture the moon's craters in stunning detail or observe aircraft at cruising altitude. 
              Zubintro's advanced zoom technology brings the distant world into perfect focus.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Proudly Sponsored By
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 text-center hover:border-cyan-500/40 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                src={sponsorAd1} 
                alt="TechCorp 2050"
                className="w-full h-48 object-contain mb-6"
              />
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">TechCorp 2050</h3>
              <p className="text-gray-300">
                Powering Zubintro's revolutionary quantum optical array and neural imaging technology.
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 text-center hover:border-cyan-500/40 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src={sponsorAd2} 
                alt="GameForce Pro"
                className="w-full h-48 object-contain mb-6"
              />
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">GameForce Pro</h3>
              <p className="text-gray-300">
                Delivering console-quality gaming experiences with advanced cooling technology.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-cyan-900/50 to-purple-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            The Future Is Here
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">Release Date</h3>
              <p className="text-gray-300">January 15, 2050</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">Starting Price</h3>
              <p className="text-gray-300">¤2,999</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-2">Pre-orders</h3>
              <p className="text-gray-300">November 1, 2049</p>
            </div>
          </motion.div>

          <motion.button
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/25"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Rocket className="inline-block w-6 h-6 mr-2" />
            Reserve Yours Now
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">© 2050 Zubintro. The future of mobile technology.</p>
          <div className="flex justify-center space-x-8">
            <img src={sponsorAd1} alt="TechCorp" className="h-12 opacity-60 hover:opacity-100 transition-opacity" />
            <img src={sponsorAd2} alt="GameForce Pro" className="h-12 opacity-60 hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ZubintroLanding;

