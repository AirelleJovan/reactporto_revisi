import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../ui/SocialIcons';
import { profileData } from '../../data/profile';

export const Footer = () => {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto border-t border-brand-border bg-brand-bg/30 backdrop-blur-sm py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-muted">
        <div className="text-center md:text-left">
          <p>© {new Date().getFullYear()} Airell Jovan Taruna Sembiring</p>
        </div>
        
        <div className="flex items-center gap-6">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-accent hover:scale-115 transition-all duration-200"
            aria-label="GitHub Profile"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-accent hover:scale-115 transition-all duration-200"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={profileData.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-accent hover:scale-115 transition-all duration-200"
            aria-label="Instagram Profile"
          >
            <Instagram className="h-5 w-5" />
          </a>
          
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
