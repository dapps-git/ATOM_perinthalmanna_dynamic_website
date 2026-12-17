'use client';

import React, { useState } from 'react';
import { ArrowRight, X, Phone, CheckCircle, Send, GraduationCap } from 'lucide-react';
import { submitEnquiry } from '../lib/api';

const ENQUIRY_COURSES = [
  '+1 & +2 INTEGRATED SCHOOLING',
  '+1 ENTRANCE ORIENTED SCIENCE TUITION CLASSES',
  '+2 ENTRANCE ORIENTED SCIENCE TUITION CLASSES',
  'ENTRANCE CRASH',
  '+1 & +2 BOARD EXAM BASED EVENING CRASH COURSE',
  '+1 & +2 BOARD EXAM BASED HOLIDAY CRASH COURSE',
  'NEET / JEE FOUNDATION COURSES',
];

export default function AboutSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(ENQUIRY_COURSES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleOpenModal = () => {
    setError('');
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and contact number.');
      return;
    }
    try {
      setSubmitting(true);
      await submitEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        exam: selectedCourse,
        message: message.trim() || `Enquiry for ${selectedCourse}`,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err.message || 'Failed to submit enquiry. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="about" className="pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading - Centered with Lightweight Font */}
        <div className="text-center mb-5 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 tracking-tight">
            Who We Are
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* ================= PHOTO ================= */}
          {/* Mobile view: Two girls studying photo; Laptop/desktop view: Atom Building photo */}
          <div className="lg:col-span-6 flex justify-center items-center order-1">
            <div className="w-full overflow-hidden rounded-none shadow-sm border border-gray-200 bg-white">
              {/* Mobile View: Students Photo */}
              <div className="block lg:hidden">
                <picture>
                  <source srcSet="/hero-students.webp" type="image/webp" />
                  <img
                    src="/hero-students.jpg"
                    alt="Atom Institute students preparing for entrance exams"
                    className="w-full h-auto max-h-[380px] sm:max-h-[420px] object-cover object-center block rounded-none"
                  />
                </picture>
              </div>

              {/* Laptop/Desktop View: Building Photo */}
              <div className="hidden lg:block">
                <img
                  src="/atom-building.jpg"
                  alt="Atom Institute Campus Building Perinthalmanna"
                  className="w-full h-auto max-h-[460px] object-cover object-center block rounded-none"
                />
              </div>
            </div>
          </div>

          {/* ================= TEXT CONTENT ================= */}
          {/* On mobile: order-2 (text below photo); on desktop: order-2 (right column) */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 order-2">
            {/* Paragraph 1 */}
            <p className="text-sm sm:text-[15px] text-gray-600 font-light leading-relaxed">
              <strong className="font-semibold text-gray-800">ATOM – Institute of Science</strong> is a leading entrance coaching institute committed to shaping the academic success of aspiring students preparing for competitive examinations such as <span className="text-red-600 font-medium">NEET, JEE, CUET, CUSAT, KEAM, and IISER</span>. We believe that strong fundamentals and clear concepts are the foundation of excellence, and our programs are carefully designed to help students master core subjects with confidence and clarity.
            </p>

            {/* Paragraph 2 */}
            <p className="text-sm sm:text-[15px] text-gray-600 font-light leading-relaxed">
              With experienced faculty, focused preparation strategies, comprehensive study materials, regular mock tests, and dedicated doubt-clearing sessions, ATOM provides a supportive and motivating learning environment. Our goal is to inspire students to reach their full potential, build self-confidence, and achieve outstanding results in their academic journey.
            </p>

            {/* Action Buttons - Single Row on Mobile */}
            <div className="pt-2 flex flex-row items-center gap-2 sm:gap-3.5 w-full">
              <button
                type="button"
                onClick={handleOpenModal}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-medium text-[11px] sm:text-sm transition-all shadow-sm cursor-pointer text-center whitespace-nowrap"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              </button>

              <a
                href="/contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 hover:border-gray-400 font-medium text-[11px] sm:text-sm transition-all cursor-pointer text-center whitespace-nowrap"
              >
                <span>Visit Campus</span>
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* Course & Admissions Enquiry Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-2xl border border-gray-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-red-600 text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5" />
                <div>
                  <h3 className="text-sm sm:text-base font-semibold tracking-wide">
                    Course &amp; Admission Enquiry
                  </h3>
                  <p className="text-[11px] text-red-100">
                    Select a program below to enquire or call us directly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:bg-red-700 rounded transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
              {/* Contact Number Banner */}
              <div className="bg-slate-50 border border-gray-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
                      Admissions Helpline
                    </p>
                    <a
                      href="tel:+919946111194"
                      className="text-sm sm:text-base font-bold text-gray-900 hover:text-red-600 transition"
                    >
                      +91 9946 111 194
                    </a>
                  </div>
                </div>
                <a
                  href="tel:+919946111194"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-medium transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Available Courses List */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  Select Course for Enquiry
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {ENQUIRY_COURSES.map((course) => {
                    const active = selectedCourse === course;
                    return (
                      <button
                        type="button"
                        key={course}
                        onClick={() => setSelectedCourse(course)}
                        className={`w-full text-left px-3.5 py-2.5 border text-xs sm:text-[13px] font-medium transition flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-red-50 border-red-600 text-red-700'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-red-300 hover:bg-gray-50'
                        }`}
                      >
                        <span>{course}</span>
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                            active ? 'border-red-600 bg-red-600' : 'border-gray-300'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Enquiry Form */}
              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2">
                  <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-semibold text-emerald-900">
                    Enquiry Submitted Successfully!
                  </h4>
                  <p className="text-xs text-emerald-700">
                    Thank you! Our Perinthalmanna admissions team will contact you shortly regarding <strong>{selectedCourse}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-2 px-4 py-2 bg-emerald-600 text-white text-xs font-medium cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-gray-100">
                  {error && (
                    <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Student / Parent Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9946111194"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Message <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Any questions about timings, fees, or hostel..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
