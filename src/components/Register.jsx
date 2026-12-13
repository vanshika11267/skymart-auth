import React , {useContext} from 'react'
import { Mystore } from '../contextapi/Auth'
import {useForm} from 'react-hook-form'

const Register =() => {
    let { setToggle , setRegistereduser , registereduser } = useContext(Mystore)
    let {register , handleSubmit , reset ,formState:{errors}} = useForm({mode:'onChange'})

    let Formhandlesubmit = (data) => {
        console.log(data)
        let arr = [...registereduser , data]
        setRegistereduser(arr)
        localStorage.setItem('reg user' , JSON.stringify(arr))
        reset()
    }
    return (
        <div className='h-full w-full flex items-center justify-center flex-col'>

          <h1 className='text-3xl font-semibold pb-15'>Sky<span className='text-lime-400'>Mart</span></h1>
      
          <div className='w-120 rounded-2xl bg-white/17 backdrop-blur-sm pl-9 pt-7 pr-7'>

            <h1 className='text-2xl font-semibold font-mono'>Create account</h1>

            <p className='opacity-70'>Join SkyMart and start shopping</p>
      
    
        <form
          className='pt-9'
          onSubmit={handleSubmit(Formhandlesubmit)}
        >
          <input
            type='text'
            placeholder='Full name'
            className='border w-full rounded-2xl p-2 px-6'
            {...register('name', { required: 'name is required' })}
          />
          <br />

          {errors.name && (
            <p className='text-red-500'>{errors.name.message}</p>
          )}

          <input
            className='border w-full rounded-2xl p-2 px-6 mt-4'
            {...register('email', { required: 'email is required' })}
            type='email'
            placeholder='Email address'
          />
          <br />

          {errors.email && (
            <p className='text-red-500'>{errors.email.message}</p>
          )}

          <input
            className='border w-full rounded-2xl p-2 px-6 mt-5'
            {...register('password', {
              required: 'password is required',
              pattern: {
                value: /^(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              },
            })}
            type='password'
            placeholder='Password (min 8 chars)'
          />
          <br />

          {errors.password && (
            <p className='text-red-500'>{errors.password.message}</p>
          )}

          <button
            className='bg-lime-400 border w-full rounded-2xl mt-5 p-3 text-black font-semibold font-mono cursor-pointer'
          >
            Create Account
          </button>

          <p className='text-center pt-4 opacity-70 pb-7'>
            Already have an account?
            <span
              className='text-lime-300 font-semibold cursor-pointer'
              onClick={() => setToggle(prev => !prev)}
            >
              Sign in
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;