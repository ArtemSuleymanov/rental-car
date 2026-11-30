import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import s from './AuthPage.module.css';

const nameRe = /^[A-Za-zА-Яа-яІіЇїЄєҐґ' -]+$/;

const AuthPage = ({ mode }) => {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const schema = Yup.object({
    ...(isRegister && {
      name: Yup.string()
        .min(2, 'Too short')
        .matches(nameRe, 'Only letters, spaces and hyphens')
        .required('Name is required'),
    }),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'At least 6 characters').required('Password is required'),
  });

  const handleSubmit = async values => {
    setServerError('');
    try {
      await (isRegister ? register(values) : login(values));
      navigate('/profile');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className={s.wrapper}>
      <h2 className={s.title}>{isRegister ? 'Registration' : 'Login'}</h2>

      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        <Form className={s.form}>
          {isRegister && (
            <div>
              <Field name="name" placeholder="Name" className={s.input} />
              <ErrorMessage name="name" component="div" className={s.error} />
            </div>
          )}
          <div>
            <Field name="email" type="email" placeholder="Email" className={s.input} />
            <ErrorMessage name="email" component="div" className={s.error} />
          </div>
          <div>
            <Field name="password" type="password" placeholder="Password" className={s.input} />
            <ErrorMessage name="password" component="div" className={s.error} />
          </div>

          {serverError && <div className={s.error}>{serverError}</div>}

          <button type="submit" className={s.button}>
            {isRegister ? 'Register' : 'Login'}
          </button>
        </Form>
      </Formik>

      <p className={s.hint}>
        {isRegister ? (
          <>Already have an account? <Link to="/login" className={s.link}>Login</Link></>
        ) : (
          <>No account? <Link to="/register" className={s.link}>Register</Link></>
        )}
      </p>
    </div>
  );
};

export default AuthPage;