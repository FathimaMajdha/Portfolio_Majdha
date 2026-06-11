import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useContactForm } from '../hooks/useContactForm';

export default function Contact() {
  const {
    formData,
    errors,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    resetForm,
  } = useContactForm();

  return (
    <section id="contact" className="py-24 px-6 relative bg-[#030014] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 right-10 w-[500px] h-[500px] rounded-full bg-orange-600/5 blur-[130px]" />
        <div className="absolute top-10 left-10 w-[400px] h-[400px] rounded-full bg-amber-600/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-amber-100">Touch</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-sm md:text-base font-semibold"
          >
            Have a project in mind or want to explore full-time opportunities? Drop a line.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-orange-200 to-amber-00 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          {/* Left Column Info (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-left">
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-amber-100">Great</span> Together
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                I'm currently open to full-time roles and exciting  freelance opportunities. Reach out via form or email, and let's discuss how we can collaborate on your next project!
              </p>
            </div>

            {/* Quick Details Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <motion.a
                href="mailto:majdhafathima18@gmail.com"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-5 p-6 rounded-2xl glass-panel border border-white/5 hover:border-orange-500/20 shadow-lg group text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-100 group-hover:scale-110 transition-transform duration-300">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email Me</p>
                  <p className="text-sm md:text-base font-extrabold text-white mt-0.5 group-hover:text-orange-100 transition-colors">
                    majdhafathima18@gmail.com
                  </p>
                </div>
              </motion.a>

              {/* Call Card */}
              <motion.a
                href="tel:+918281304925"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-5 p-6 rounded-2xl glass-panel border border-white/5 hover:border-orange-500/20 shadow-lg group text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-100 group-hover:scale-110 transition-transform duration-300">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Call Me</p>
                  <p className="text-sm md:text-base font-extrabold text-white mt-0.5 group-hover:text-amber-100 transition-colors">
                    +91 8281304925
                  </p>
                </div>
              </motion.a>
            </div>
          </div>

          {/* Right Column Form (7 columns) */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-3xl glass-panel border border-white/5 bg-gradient-to-br from-white/[0.01] to-transparent shadow-xl h-full flex flex-col justify-center relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  // Success State screen
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 space-y-6 flex flex-col items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400"
                    >
                      <CheckCircle2 size={40} />
                    </motion.div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-white">Message Sent Successfully!</h4>
                      <p className="text-gray-400 text-sm max-w-sm mx-auto">
                        Thank you for reaching out. I have received your message and will get back to you as soon as possible!
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold border border-white/5 hover:border-white/10 transition-all text-sm"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : status === 'error' ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center py-12 space-y-6 flex flex-col items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400"
                    >
                      <AlertCircle size={40} />
                    </motion.div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-white">Failed to Send</h4>
                      <p className="text-gray-400 text-sm max-w-sm mx-auto">{errorMessage || 'Something went wrong while sending your message.'}</p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold border border-white/5 hover:border-white/10 transition-all text-sm"
                    >
                      Try Again
                    </button>
                  </motion.div>
                ) : (
                  // Form State screen
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                  >
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Your Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Fathima Majdha"
                          disabled={status === 'sending'}
                          className={`w-full px-5 py-4 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-600 transition-all outline-none ${
                            errors.name 
                              ? 'border-rose-500/50 focus:border-rose-500 bg-rose-500/5' 
                              : 'border-white/5 focus:border-orange-500/50 focus:bg-white/[0.05]'
                          }`}
                        />
                        {errors.name && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-500 flex items-center gap-1">
                            <AlertCircle size={16} />
                            <span className="text-[10px] font-bold uppercase">{errors.name}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Your Email
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="majdhafathima18@gmail.com"
                          disabled={status === 'sending'}
                          className={`w-full px-5 py-4 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-600 transition-all outline-none ${
                            errors.email 
                              ? 'border-rose-500/50 focus:border-rose-500 bg-rose-500/5' 
                              : 'border-white/5 focus:border-orange-500/50 focus:bg-white/[0.05]'
                          }`}
                        />
                        {errors.email && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-500 flex items-center gap-1">
                            <AlertCircle size={16} />
                            <span className="text-[10px] font-bold uppercase">{errors.email}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Message Input */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Project Details
                      </label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell me about your project or role details..."
                          disabled={status === 'sending'}
                          className={`w-full px-5 py-4 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-gray-600 transition-all outline-none resize-none ${
                            errors.message 
                              ? 'border-rose-500/50 focus:border-rose-500 bg-rose-500/5' 
                              : 'border-white/5 focus:border-orange-500/50 focus:bg-white/[0.05]'
                          }`}
                        />
                        {errors.message && (
                          <div className="absolute right-4 top-4 text-rose-500 flex items-center gap-1">
                            <AlertCircle size={16} />
                            <span className="text-[10px] font-bold uppercase">{errors.message}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full py-4 bg-gradient-to-r from-orange-200 to-amber-00 hover:from-orange-100 hover:to-amber-00 text-white rounded-xl font-bold text-sm shadow-md shadow-orange-200/10 hover:shadow-orange-100/25 transition-all active:scale-95 duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {status === 'sending' ? (
                        <>
                          <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
