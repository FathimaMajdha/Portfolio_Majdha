import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';

const initialContactForm = {
  name: '',
  email: '',
  message: '',
};

const getValidationErrors = (formData) => {
  const errors = {};
  if (!formData.name.trim()) errors.name = 'Name is required';
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Email is invalid';
  }
  if (!formData.message.trim()) errors.message = 'Message is required';
  return errors;
};

// Format message for WhatsApp
const formatWhatsAppMessage = (formData) => {
  return `*New Portfolio Contact*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Message:* ${formData.message}\n\n*Submitted via Portfolio Website*`;
};

export function useContactForm() {
  const [formData, setFormData] = useState(initialContactForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = getValidationErrors(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      // 1. First store in backend SQL Server
      const response = await axiosInstance.post('/Contact', formData);
      
      // 2. Then redirect to WhatsApp with the message
      const whatsappNumber = '918281304925'; // Your number (without +)
      const formattedMessage = formatWhatsAppMessage(formData);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
      
      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');
      
      // 3. Show success message
      setStatus('success');
      setFormData(initialContactForm);
      setErrors({});
      
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error?.response?.data?.error || 
        error?.response?.data?.message || 
        error.message || 
        'Unable to send your message right now.'
      );
      console.error('Contact submit failed:', error);
    }
  };

  const resetForm = () => {
    setFormData(initialContactForm);
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
  };

  return {
    formData,
    errors,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    resetForm,
  };
}