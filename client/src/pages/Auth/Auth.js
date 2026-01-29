import React from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './authStyles.css';

import { useAuth } from './useAuth';

const Auth = () => {
  const {
    formData,
    errors,
    loginError,
    handleChange,
    handleSubmit
  } = useAuth();

  return (
    <Container className="auth-container">
      <div className="auth-form-wrapper">
        <h2 className="text-center mb-4">Вход в систему</h2>

        {loginError && (
          <Alert variant="danger" className="text-center">
            {loginError}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formUsername" className="mb-3">
            <Form.Label>Почта</Form.Label>
            <Form.Control
              type="text"
              name="email"
              placeholder="Введите почту"
              value={formData.email}
              onChange={handleChange}
              isInvalid={errors.email}
            />
            <Form.Control.Feedback type="invalid">
              Пожалуйста, введите имя пользователя
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="formPassword" className="mb-4">
            <Form.Label>Пароль</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Введите пароль"
              value={formData.password}
              onChange={handleChange}
              isInvalid={errors.password}
            />
            <Form.Control.Feedback type="invalid">
              Пожалуйста, введите пароль
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid mb-3">
            <Button variant="primary" type="submit" size="lg">
              Войти
            </Button>
          </div>

          <div className="text-center">
            <a href="#forgot-password" className="text-decoration-none">
              Забыли пароль?
            </a>
          </div>
        </Form>
      </div>
    </Container>
  );
};

export default Auth;
