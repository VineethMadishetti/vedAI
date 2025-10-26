import { useState, useEffect } from 'react';

// A powerful, reusable hook to handle form validation
export const useFormValidation = (initialState) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate form fields whenever they change
  useEffect(() => {
    const newErrors = {};
    
    // Name validation
    if (!values.name) {
      newErrors.name = 'Name is required.';
    } else if (values.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters.';
    }

    // Email validation
    if (!values.email) {
      newErrors.email = 'Email is required.';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      newErrors.email = 'Invalid email address.';
    }

    // Message validation
    if (!values.message) {
      newErrors.message = 'Message is required.';
    } else if (values.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }
    
    setErrors(newErrors);
  }, [values]);
  
  const handleChange = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  const canSubmit = Object.keys(errors).length === 0 && Object.values(values).every(val => val);

  return { handleChange, values, errors, canSubmit };
};