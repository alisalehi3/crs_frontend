import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Activity, Zap, Users, BookOpen, Settings, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx'
import Dashboard from './components/Dashboard.jsx'
import SessionMonitor from './components/SessionMonitor.jsx'
import NarrativeViewer from './components/NarrativeViewer.jsx'
import CognitiveGraph from './components/CognitiveGraph.jsx'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard')
  const [systemStatus, setSystemStatus] = useState(null)

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    // Check system status on load
    checkSystemStatus()
  }, [])

  const checkSystemStatus = async () => {
    try {
      const response = await fetch('/api/system-status')
      if (response.ok) {
        const status = await response.json()
        setSystemStatus(status)
      }
    } catch (error) {
      console.log('Backend not available, using demo mode')
      setSystemStatus({
        overall_status: 'demo',
        cognitive_engine: 'demo',
        narrative_engine: 'demo'
      })
    }
  }

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'monitor', label: 'Live Monitor', icon: Brain },
    { id: 'narratives', label: 'Narratives', icon: BookOpen },
    { id: 'graph', label: 'Cognitive Graph', icon: Zap },
    { id: 'collective', label: 'Collective', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard systemStatus={systemStatus} />
      case 'monitor':
        return <SessionMonitor />
      case 'narratives':
        return <NarrativeViewer />
      case 'graph':
        return <CognitiveGraph />
      case 'collective':
        return <CollectiveView />
      case 'settings':
        return <SettingsView darkMode={darkMode} setDarkMode={setDarkMode} />
      default:
        return <Dashboard systemStatus={systemStatus} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <Brain className="h-8 w-8 text-primary" />
                <motion.div
                  className="absolute inset-0 bg-primary/20 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Cognitive Resonance System
                </h1>
                <p className="text-sm text-muted-foreground">Advanced Neural Interface Platform</p>
              </div>
            </motion.div>

            <div className="flex items-center space-x-4">
              {systemStatus && (
                <Badge 
                  variant={systemStatus.overall_status === 'healthy' ? 'default' : 'secondary'}
                  className="animate-pulse"
                >
                  {systemStatus.overall_status === 'healthy' ? 'Live' : 'Demo Mode'}
                </Badge>
              )}
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-full"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Avatar className="h-8 w-8">
                <AvatarImage src="/api/placeholder/32/32" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <motion.nav 
          className="w-64 border-r border-border/40 bg-card/50 backdrop-blur-sm min-h-[calc(100vh-80px)]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-6">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      currentView === item.id
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </motion.nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderCurrentView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

// Placeholder components for different views
const CollectiveView = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold">Collective Intelligence</h2>
      <Badge variant="outline">Coming Soon</Badge>
    </div>
    <Card>
      <CardHeader>
        <CardTitle>Shared Cognitive Patterns</CardTitle>
        <CardDescription>
          Explore collective consciousness and shared neural patterns across the community
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 text-muted-foreground">
          <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p>Collective intelligence features will be available soon</p>
        </div>
      </CardContent>
    </Card>
  </div>
)

const SettingsView = ({ darkMode, setDarkMode }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold">Settings</h2>
    
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Customize your CRS experience</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center space-x-2"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </Button>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Neural Interface</CardTitle>
        <CardDescription>Configure your brain-computer interface settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">EEG Sampling Rate</label>
          <select className="w-full p-2 border rounded-md bg-background">
            <option>256 Hz</option>
            <option>512 Hz</option>
            <option>1024 Hz</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">fNIRS Sampling Rate</label>
          <select className="w-full p-2 border rounded-md bg-background">
            <option>10 Hz</option>
            <option>20 Hz</option>
            <option>50 Hz</option>
          </select>
        </div>
      </CardContent>
    </Card>
  </div>
)

export default App

