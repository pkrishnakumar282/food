import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Send, CheckCircle } from 'lucide-react';

function Help() {
  const [openFaq, setOpenFaq] = useState(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const faqs = [
    {
      id: 1,
      question: 'How do I track my order?',
      answer: 'After placing an order, you will be redirected to the "Track Your Order" screen. You can monitor the real-time progress steps from "Order Confirmed" to "Delivered". You can also visit this page anytime via the navigation menu.'
    },
    {
      id: 2,
      question: 'Is there a minimum order value for delivery?',
      answer: 'No, there is no minimum order value. However, orders below ₹500 incur a standard delivery fee of ₹40. Orders above ₹500 qualify for free delivery!'
    },
    {
      id: 3,
      question: 'Can I cancel my food order?',
      answer: 'Orders can only be cancelled within 60 seconds of placement. After the restaurant accepts your order and begins preparation, cancellation is not possible to prevent food wastage.'
    },
    {
      id: 4,
      question: 'What payment modes are accepted?',
      answer: 'We accept multiple forms of payment, including UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and Cash on Delivery (COD).'
    },
    {
      id: 5,
      question: 'How can I change my delivery address after placing an order?',
      answer: 'You can update details by calling support immediately. However, once the order is "Out for Delivery", the address cannot be changed.'
    }
  ];

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!feedbackForm.name.trim()) newErrors.name = 'Name is required';
    if (!feedbackForm.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(feedbackForm.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!feedbackForm.message.trim()) newErrors.message = 'Message cannot be empty';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate API submission
      setFeedbackSubmitted(true);
      setFeedbackForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="help-view-container animate-fade-in">
      <div className="help-header">
        <h1>Help & Customer Support</h1>
        <p>Have questions? We are here to help you 24/7.</p>
      </div>

      <div className="help-content-grid">
        {/* FAQs */}
        <div className="faq-section">
          <h2>
            <HelpCircle size={20} className="panel-icon" />
            Frequently Asked Questions
          </h2>
          
          <div className="faqs-list">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className={`faq-item-card ${isOpen ? 'open' : ''}`}>
                  <button className="faq-question-bar" onClick={() => toggleFaq(faq.id)}>
                    <h3>{faq.question}</h3>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div className="faq-answer-panel">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact form */}
        <div className="contact-section">
          <h2>
            <MessageSquare size={20} className="panel-icon" />
            Send Us a Message
          </h2>

          {feedbackSubmitted ? (
            <div className="feedback-success-card">
              <CheckCircle size={48} className="success-check-icon" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. A customer support representative will get back to you shortly via email.</p>
              <button 
                className="secondary-btn" 
                onClick={() => setFeedbackSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="form-group">
                <label htmlFor="feedback-name">Your Name</label>
                <input
                  type="text"
                  id="feedback-name"
                  name="name"
                  value={feedbackForm.name}
                  onChange={handleInputChange}
                  placeholder="Enter name"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="feedback-email">Email Address</label>
                <input
                  type="email"
                  id="feedback-email"
                  name="email"
                  value={feedbackForm.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="feedback-message">Message / Queries</label>
                <textarea
                  id="feedback-message"
                  name="message"
                  rows="4"
                  value={feedbackForm.message}
                  onChange={handleInputChange}
                  placeholder="Type your concern or feedback here..."
                  className={errors.message ? 'input-error' : ''}
                />
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              <button type="submit" className="submit-feedback-btn">
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Help;
