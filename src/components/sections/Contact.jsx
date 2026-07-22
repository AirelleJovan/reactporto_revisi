import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Send, MapPin, Calendar, Clock } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../ui/SocialIcons';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { profileData } from '../../data/profile';

export const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = t('contact.name_label') + ' is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = t('contact.email_label') + ' is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.message.trim()) {
      newErrors.message = t('contact.message_label') + ' is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error(t('contact.error_msg'));
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'a62e5279-e6a4-43f5-993e-d8548c73178d',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: 'Portofolio Airell Jovan'
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast.success(t('contact.success_msg'));
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error(result.message || t('contact.web3_error'));
      }
    } catch (error) {
      console.error('Web3Forms Error:', error);
      toast.error(t('contact.web3_error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-brand-text"
          >
            {t('contact.title')}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="h-1 w-12 bg-brand-accent mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted text-sm sm:text-base"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Details Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold font-display text-brand-text">
                {t('contact.connect_title')}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {t('contact.connect_desc')}
              </p>
            </motion.div>

            {/* Simplified Contact Details Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Card className="border border-brand-border bg-brand-card/30 backdrop-blur-md p-6 space-y-6">
                {/* Location Item */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-brand-border/30 border border-brand-border/10 text-brand-accent">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      {t('contact.location_card')}
                    </h4>
                    <p className="text-sm font-semibold text-brand-text mt-0.5">
                      {profileData.location}
                    </p>
                  </div>
                </div>

                {/* Email Item */}
                <div className="flex items-start gap-4">
                  <a 
                    href={`mailto:${profileData.email}`}
                    className="p-3 rounded-xl bg-brand-border/30 border border-brand-border/10 text-brand-accent hover:bg-brand-accent/10 transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      {t('contact.email_card')}
                    </h4>
                    <a 
                      href={`mailto:${profileData.email}`} 
                      className="text-sm font-semibold text-brand-text hover:text-brand-accent transition-colors mt-0.5 inline-block"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                {/* Age / Status Item */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-brand-border/30 border border-brand-border/10 text-brand-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Availability
                    </h4>
                    <p className="text-sm font-semibold text-brand-text mt-0.5">
                      Open for Collaborations
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Social details List */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-all duration-300 text-brand-muted text-xs font-semibold cursor-pointer select-none"
              >
                <Github className="h-4 w-4 text-brand-accent" />
                GitHub
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-all duration-300 text-brand-muted text-xs font-semibold cursor-pointer select-none"
              >
                <Linkedin className="h-4 w-4 text-brand-accent" />
                LinkedIn
              </a>
              <a
                href={profileData.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-all duration-300 text-brand-muted text-xs font-semibold cursor-pointer select-none"
              >
                <Instagram className="h-4 w-4 text-brand-accent" />
                Instagram
              </a>
            </motion.div>
          </div>

          {/* Right Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 w-full"
          >
            <Card className="bg-brand-card/30 border-brand-border backdrop-blur-md p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6 text-left" noValidate>
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    {t('contact.name_label')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('contact.name_placeholder')}
                    className={`w-full h-11 px-4 rounded-xl border bg-brand-bg/50 text-brand-text text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all ${
                      errors.name 
                        ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' 
                        : 'border-brand-border focus:border-brand-accent'
                    }`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1 font-medium">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    {t('contact.email_label')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.email_placeholder')}
                    className={`w-full h-11 px-4 rounded-xl border bg-brand-bg/50 text-brand-text text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all ${
                      errors.email 
                        ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' 
                        : 'border-brand-border focus:border-brand-accent'
                    }`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1 font-medium">{errors.email}</p>}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    {t('contact.message_label')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t('contact.message_placeholder')}
                    className={`w-full p-4 rounded-xl border bg-brand-bg/50 text-brand-text text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 transition-all resize-none ${
                      errors.message 
                        ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' 
                        : 'border-brand-border focus:border-brand-accent'
                    }`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1 font-medium">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-sm font-semibold py-3"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                      {t('contact.btn_sending')}
                    </>
                  ) : (
                    <>
                      {t('contact.btn_send')}
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
