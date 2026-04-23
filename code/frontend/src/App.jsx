import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, RotateCw, Zap, TrendingUp, MapPin, Clock, Play, Pause } from 'lucide-react'

function App() {
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [panels, setPanels] = useState([
    { id: 1, name: 'Panel A', azimuth: 180, elevation: 45, efficiency: 85, output: 4.2 },
    { id: 2, name: 'Panel B', azimuth: 195, elevation: 40, efficiency: 82, output: 3.9 },
    { id: 3, name: 'Panel C', azimuth: 165, elevation: 50, efficiency: 88, output: 4.5 },
    { id: 4, name: 'Panel D', azimuth: 190, elevation: 42, efficiency: 80, output: 3.7 },
  ])
  const [sunPosition, setSunPosition] = useState({ azimuth: 180, elevation: 60 })

  useEffect(() => {
    let interval
    if (isOptimizing) {
      interval = setInterval(() => {
        setSunPosition(prev => ({
          azimuth: (prev.azimuth + 1) % 360,
          elevation: Math.max(0, Math.min(90, prev.elevation + (Math.random() - 0.5) * 2))
        }))
        
        setPanels(prev => prev.map(panel => {
          const optimalAzimuth = sunPosition.azimuth
          const optimalElevation = sunPosition.elevation
          
          const newAzimuth = panel.azimuth + (optimalAzimuth - panel.azimuth) * 0.1
          const newElevation = panel.elevation + (optimalElevation - panel.elevation) * 0.1
          
          const efficiency = 100 - Math.abs(newAzimuth - optimalAzimuth) * 0.3 - Math.abs(newElevation - optimalElevation) * 0.5
          const output = (efficiency / 100) * 5
          
          return {
            ...panel,
            azimuth: newAzimuth,
            elevation: newElevation,
            efficiency: Math.max(0, Math.min(100, efficiency)),
            output: Math.max(0, output)
          }
        }))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isOptimizing, sunPosition])

  const totalOutput = panels.reduce((acc, p) => acc + p.output, 0)
  const avgEfficiency = panels.reduce((acc, p) => acc + p.efficiency, 0) / panels.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-yellow-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-amber-400 bg-clip-text text-transparent mb-4"
          >
            SolarPath
          </motion.h1>
          <p className="text-gray-400 text-lg">Dynamic Solar Panel Orientation Optimizer</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-400" />
                Sun Position
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isOptimizing ? sunPosition.azimuth : 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4"
                >
                  <Sun className="w-16 h-16 text-white" />
                </motion.div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold">{sunPosition.azimuth.toFixed(0)}°</div>
                    <div className="text-gray-400 text-sm">Azimuth</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{sunPosition.elevation.toFixed(0)}°</div>
                    <div className="text-gray-400 text-sm">Elevation</div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsOptimizing(!isOptimizing)}
                className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  isOptimizing 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600'
                }`}
              >
                {isOptimizing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {isOptimizing ? 'Stop Optimization' : 'Start Optimization'}
              </motion.button>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                System Output
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Total Output</span>
                    <Zap className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">{totalOutput.toFixed(2)} kW</div>
                </div>

                <div className="p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Avg Efficiency</span>
                    <TrendingUp className="w-5 h-5 text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold text-orange-400">{avgEfficiency.toFixed(1)}%</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <RotateCw className="w-5 h-5 text-yellow-400" />
                Solar Panels
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {panels.map((panel) => (
                  <motion.div
                    key={panel.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold">{panel.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        panel.efficiency > 85 ? 'bg-green-500/20 text-green-400' :
                        panel.efficiency > 70 ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {panel.efficiency.toFixed(0)}% eff
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Azimuth</span>
                        <span className="text-yellow-400">{panel.azimuth.toFixed(1)}°</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Elevation</span>
                        <span className="text-orange-400">{panel.elevation.toFixed(1)}°</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Output</span>
                        <span className="text-amber-400">{panel.output.toFixed(2)} kW</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                        <motion.div
                          className="h-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${panel.efficiency}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-yellow-400">{panels.length}</div>
            <div className="text-gray-400 text-sm">Active Panels</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-orange-400">{isOptimizing ? 'Active' : 'Idle'}</div>
            <div className="text-gray-400 text-sm">Optimization Status</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-amber-400">AI</div>
            <div className="text-gray-400 text-sm">Smart Tracking</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">+25%</div>
            <div className="text-gray-400 text-sm">Energy Gain</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
