import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Footer } from '../components/Footer';
import { ThemeToggle } from '../components/ThemeToggle';

export function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <Card>
          <CardContent className="p-8 space-y-4">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Cultural Handcrafts is dedicated to preserving traditional crafts and supporting
              artisans across India. We provide a platform for skilled craftspeople to showcase
              their work and connect directly with customers who appreciate authentic, handmade
              products.
            </p>

            <h2 className="text-2xl font-semibold mt-6">Meet the Artisans</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Our platform features artisans from diverse regions, each bringing their unique
              cultural heritage and traditional techniques. Every purchase supports these artists
              and helps keep ancient crafts alive for future generations.
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}

export function ContactPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <Card>
          <CardContent className="p-8 space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-600 dark:text-gray-400">support@culturalhandcrafts.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-600 dark:text-gray-400">+91 1800-123-4567</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-gray-600 dark:text-gray-400">
                123 Heritage Street<br />
                New Delhi, India 110001
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}

export function TermsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
        <Card>
          <CardContent className="p-8 space-y-4 text-gray-600 dark:text-gray-400">
            <p>Last updated: February 23, 2026</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">1. Acceptance of Terms</h3>
            <p>By accessing and using Cultural Handcrafts, you accept and agree to be bound by the terms and provision of this agreement.</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">2. User Accounts</h3>
            <p>You are responsible for maintaining the confidentiality of your account and password.</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">3. Product Listings</h3>
            <p>All products listed on our platform must be authentic handcrafted items verified by our cultural consultants.</p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}

export function PrivacyPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <Card>
          <CardContent className="p-8 space-y-4 text-gray-600 dark:text-gray-400">
            <p>Last updated: February 23, 2026</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">Information We Collect</h3>
            <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">How We Use Your Information</h3>
            <p>We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.</p>
            <h3 className="font-semibold text-gray-900 dark:text-white">Data Security</h3>
            <p>We implement appropriate security measures to protect your personal information.</p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}

export function FAQPage() {
  const navigate = useNavigate();

  const faqs = [
    {
      question: 'What is your shipping policy?',
      answer: 'We offer free shipping on orders above ₹2000. Standard delivery takes 5-7 business days.',
    },
    {
      question: 'How do I return a product?',
      answer: 'You can return products within 7 days of delivery. Please contact support@culturalhandcrafts.com to initiate a return.',
    },
    {
      question: 'Are all products handmade?',
      answer: 'Yes, all products on our platform are authentic handcrafted items made by skilled artisans.',
    },
    {
      question: 'Can I request custom orders?',
      answer: 'Yes! Many of our artisans accept custom orders. Please contact the artisan directly through their profile.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12 flex-1">
        <h1 className="text-4xl font-bold mb-6">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
