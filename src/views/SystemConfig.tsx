import React from 'react';
import { motion } from 'motion/react';
import { Settings, Lock, Save } from 'lucide-react';

export function SystemConfig() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-5xl mx-auto p-8 flex flex-col h-full"
    >
      <div className="flex items-center gap-3 mb-6">
        <Settings className="text-primary w-8 h-8" />
        <h2 className="text-2xl font-bold tracking-tight text-on-surface">System Configuration</h2>
      </div>

      <div className="mb-8">
        <p className="text-on-surface-variant max-w-3xl">
          Adjust operational parameters for the primary vision model. Disabled fields require elevated 
          administrative privileges to modify.
        </p>
      </div>

      <form className="space-y-6">
        {/* Core Logic */}
        <div className="bg-surface-container border border-outline-variant p-6">
          <div className="flex items-center justify-between mb-6 border-b border-outline-variant pb-4">
            <h3 className="font-bold text-xs tracking-widest text-primary uppercase">Core Logic Parameters</h3>
            <span className="bg-surface-variant text-on-surface-variant px-2 py-1 flex items-center gap-1 font-bold text-[10px] tracking-widest border border-outline-variant">
              <Lock className="w-[14px] h-[14px]" />
              LOCKED
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Expected Count</label>
              <div className="relative">
                <input 
                  type="number" 
                  disabled 
                  value="5"
                  className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-on-surface-variant font-mono font-bold opacity-60 cursor-not-allowed focus:outline-none focus:ring-0" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">units</span>
              </div>
            </div>
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Time Window</label>
              <div className="relative">
                <input 
                  type="number" 
                  disabled 
                  value="5"
                  className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-on-surface-variant font-mono font-bold opacity-60 cursor-not-allowed focus:outline-none focus:ring-0" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">sec</span>
              </div>
            </div>
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Min Contour Area</label>
              <div className="relative">
                <input 
                  type="number" 
                  disabled 
                  value="500"
                  className="w-full bg-surface-container-lowest border border-outline-variant px-4 py-3 text-on-surface-variant font-mono font-bold opacity-60 cursor-not-allowed focus:outline-none focus:ring-0" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">px²</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vision Hardware */}
        <div className="bg-surface-container border border-outline-variant p-6">
          <div className="mb-6 border-b border-outline-variant pb-4">
            <h3 className="font-bold text-xs tracking-widest text-primary uppercase">Vision Processing</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Camera Resolution</label>
              <select className="w-full bg-surface-container-low border border-outline-variant px-4 py-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none">
                <option value="320x240">320 x 240</option>
                <option value="640x480" selected>640 x 480</option>
                <option value="1280x720">1280 x 720 (HD)</option>
                <option value="1920x1080">1920 x 1080 (FHD)</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Detection Method</label>
              <select className="w-full bg-surface-container-low border border-outline-variant px-4 py-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none">
                <option value="contour" selected>Contour Detection</option>
                <option value="yolo">YOLOv8 Object Tracking</option>
                <option value="haar">Haar Cascades</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Counting Method</label>
              <select className="w-full bg-surface-container-low border border-outline-variant px-4 py-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none">
                <option value="line" selected>Virtual Line Crossing</option>
                <option value="zone">Zone Occupancy</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-xs tracking-widest text-on-surface-variant mb-2 uppercase">Data Persistence</label>
              <select className="w-full bg-surface-container-low border border-outline-variant px-4 py-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none">
                <option value="memory" selected>In Memory Only</option>
                <option value="local_db">Local SQLite</option>
                <option value="cloud_sync">Cloud Sync (Buffered)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t border-outline-variant">
          <button type="button" className="px-6 py-3 border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors font-bold text-xs uppercase tracking-widest">
            Discard Changes
          </button>
          <button type="button" className="px-6 py-3 bg-primary text-on-primary-fixed hover:bg-primary-fixed transition-colors font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(76,215,246,0.15)] hover:shadow-[0_0_20px_rgba(76,215,246,0.25)]">
            <Save className="w-[18px] h-[18px]" />
            Save Settings
          </button>
        </div>
      </form>
    </motion.div>
  );
}
