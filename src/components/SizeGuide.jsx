import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function SizeGuide({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-neutral-900 rounded-2xl p-6 max-w-2xl w-full mx-4"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Size Guide</h2>
            <button onClick={onClose} className="p-2 hover:text-brand">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-800">
                  <th className="py-3 px-4 text-left">US</th>
                  <th className="py-3 px-4 text-left">UK</th>
                  <th className="py-3 px-4 text-left">EU</th>
                  <th className="py-3 px-4 text-left">CM</th>
                </tr>
              </thead>
              <tbody>
                {[7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11].map((size) => (
                  <tr key={size} className="border-b border-neutral-800">
                    <td className="py-3 px-4">{size}</td>
                    <td className="py-3 px-4">{(size - 0.5).toFixed(1)}</td>
                    <td className="py-3 px-4">{Math.round((size * 2.54) + 23)}</td>
                    <td className="py-3 px-4">{(size * 2.54).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-neutral-800/50 rounded-xl">
            <h3 className="font-semibold mb-2">How to Measure</h3>
            <p className="text-neutral-400 text-sm">
              To find your perfect size, measure your feet in the evening (feet typically swell during the day).
              Stand up straight on a hard surface and measure the length of your feet from heel to longest toe.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
