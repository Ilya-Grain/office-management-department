import { useState, useContext } from 'react';
import {useNavigate} from 'react-router-dom';
import { MAIN_ROUTE } from '../../utils/consts';
import { Context } from '../../index';

export const useAuth = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    email: false,
    password: false
  });

  const [loginError, setLoginError] = useState('');

  const navigate = useNavigate();
  const {user} = useContext(Context);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (value && errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: false
      }));
    }
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    setLoginError('');

    //Валидация
    const newErrors = {
      email: formData.email === '',
      password: formData.password === ''
    };

    setErrors(newErrors);

    // if (!newErrors.email && !newErrors.password) {
    //   console.log('Авторизация с данными:', formData);
    //   setLoginError('Неверные учетные данные');
    // }
    if (newErrors.email || newErrors.password) {
      return;
    }
    try{
      //Отправка данных на бэк
      const response = await fetch('http://localhost:5000/api/user/login', {
        method:'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password 
        }),
      });

      const data = await response.json();

      if(!response.ok){
        throw new Error(data.message || 'Ошибка входа');
      }

      //сохранение токена в хранилище
      user.login(data.token, data.user);

      //перенаправление пользователя
      navigate(MAIN_ROUTE);
      
    }catch(error){
      setLoginError(error.message || 'Ошибка сервера');
    }
  };

  return {
    formData,
    errors,
    loginError,
    handleChange,
    handleSubmit
  };
};
