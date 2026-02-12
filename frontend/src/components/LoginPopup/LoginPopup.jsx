import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);

  const [currState, setCurrState] = useState('Login');
  const [loginMode, setLoginMode] = useState('password');

  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    pin: '',
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onLogin = async (e) => {
    e.preventDefault();

    try {
      const payload =
        currState === 'Sign Up'
          ? {
              name: data.name,
              email: data.email,
              password: data.password,
              pin: data.pin,
            }
          : loginMode === 'pin'
          ? { email: data.email, pin: data.pin }
          : { email: data.email, password: data.password };

      const endpoint =
        currState === 'Sign Up'
          ? '/api/user/register'
          : loginMode === 'pin'
          ? '/api/user/login-pin'
          : '/api/user/login';

      const response = await axios.post(url + endpoint, payload);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        setShowLogin(false);
      } else {
        alert(response.data.message || 'Login failed');
      }
    } catch (error) {
      console.error(error);
      alert('Error occurred during registration');
    }
  };

  return (
    <div className='absolute z-[1] w-full h-full bg-black/[0.565] grid animate-[fadeIn_0.5s]'>
      <form onSubmit={onLogin} className='place-self-center w-[max(23vw,330px)] text-gray-500 bg-[var(--body-color)] lightcolors:bg-white flex flex-col gap-6 px-[30px] py-[25px] rounded-lg text-sm'>
        <div className='flex justify-between items-center text-white lightcolors:text-black'>
          <h2>{currState}</h2>
          <img src={assets.cross_icon} onClick={() => setShowLogin(false)} alt='close' className='w-4 cursor-pointer' />
        </div>

        <div className='flex flex-col gap-5'>
          {currState === 'Sign Up' && (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type='text'
              placeholder='Your name'
              required
              className='outline-none border border-[#c9c9c9] p-2.5 rounded'
            />
          )}

          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type='email'
            placeholder='Your email'
            required
            className='outline-none border border-[#c9c9c9] p-2.5 rounded'
          />

          {(currState === 'Sign Up' || (currState === 'Login' && loginMode === 'password')) && (
            <input
              name='password'
              onChange={onChangeHandler}
              value={data.password}
              type='password'
              placeholder='Password'
              required={currState === 'Sign Up' || loginMode === 'password'}
              className='outline-none border border-[#c9c9c9] p-2.5 rounded'
            />
          )}

          {(currState === 'Sign Up' || (currState === 'Login' && loginMode === 'pin')) && (
            <input
              name='pin'
              onChange={onChangeHandler}
              value={data.pin}
              type='password'
              placeholder='4-digit PIN'
              required
              className='outline-none border border-[#c9c9c9] p-2.5 rounded'
            />
          )}
        </div>

        <button type='submit' className='border-none p-2.5 rounded text-white bg-[tomato] text-[15px] cursor-pointer'>{currState === 'Sign Up' ? 'Create account' : 'Login'}</button>

        <div className='flex items-start gap-2 -mt-[15px]'>
          <input type='checkbox' required className='mt-1.5' />
          <p className='relative top-1'>By continuing, I agree to the terms of use & privacy policy</p>
        </div>

        {currState === 'Login' && (
          <div>
            <p>
              Login using:{' '}
              <span
                onClick={() => setLoginMode(loginMode === 'password' ? 'pin' : 'password')}
                className='cursor-pointer text-blue-600'
              >
                {loginMode === 'password' ? 'PIN instead' : 'Password instead'}
              </span>
            </p>
          </div>
        )}

        {currState === 'Login' ? (
          <p>
            Don't have an account?{' '}
            <span onClick={() => setCurrState('Sign Up')} className='text-[tomato] font-medium cursor-pointer'>Sign up here</span>
          </p>
        ) : (
          <p>
            Already have an account?{' '}
            <span onClick={() => setCurrState('Login')} className='text-[tomato] font-medium cursor-pointer'>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
