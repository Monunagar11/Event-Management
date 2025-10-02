import {useFormik} from 'formik'
import { useDispatch } from 'react-redux';
import * as yup from "yup"
import { registerUser } from '../Features/auth/authSlice';
import { Navigate, useNavigate } from 'react-router';

function Register() {
        const dispatch = useDispatch();
        const navigate = useNavigate();

    const formik = useFormik({
            initialValues:{
                name:"",
                email:"",
                password:"",
                role:"USER",
            },
            validationSchema: yup.object({
                name: yup.string().required(),
                email: yup.string().email("Enter a valid email").required("Email id Required"),
                password:yup.string().required("Password is required"),
                role: yup.string().required()
            }),
            onSubmit:async(values)=>{
               const res = await dispatch(registerUser(values));

      if (res.meta.requestStatus === "fulfilled") {
        // redirect based on role
        if (values.role === "HOST") {
          navigate("/login");
        } else {
          navigate("/");
        }
      }
                
            }
        })
        return (
    <>
            <h1>Create an Account</h1>
            <p>Join our community and start creating or attending amazing events.</p>
            <div className='max-w-7xl max-h-lvh min-w-[350px]  m-auto bg-gray-200 py-6'>
                <div className='min-w-3xs max-w-3xl rounded-xl bg-white/20 shadow-lg ring-1 ring-black/10 m-auto  p-6 flex flex-col justify-center items-center rounded-xl'>
            <form onSubmit={formik.handleSubmit}>
                <div className='mb-5 w-2xs '>
                    <label htmlFor="name" className='block text-nowrap mb-2 text-sm font-medium text-gray-900  dark:text-white'>
                        Full Name : 
                    </label>
                    <input type="text" name="name"
                        value={formik.values.username}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                    />
                    {formik.errors.name && formik.touched.name}
                </div>
                <div className='mb-5 w-2xs '>
                    <label htmlFor="Email" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Email : 
                    </label>
                    <input type="email" name="email"
                        value={formik.values.username}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                    />
                    {formik.errors.email && formik.touched.email?("enter valid email"):null}
                </div>
    
                <div className='mb-5 w-2xs '>
                    <label htmlFor="password" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Password : 
                    </label>
                    <input type="password" name="password" 
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                    />
                    {formik.errors.password && formik.touched.password}
                </div>
                <div className='mb-5 w-2xs '>
                    <label htmlFor="role" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Role : 
                    </label>
                    <select name="role" id="" 
                    value={formik.values.role}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs text-center bg-gray-50 border border-gray-300 text-gray-900 text-sm font-bold rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'>
                        <option value="HOST" >Host</option>
                        <option value="USER">User</option>
                    </select>
                    {formik.errors.role && formik.touched.role}
                </div>
                <button type="submit" className='mb-5 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center'>Submit</button>
            </form>
                <p>Already have account <span className='text-red-400'>Sign In</span> here</p>
                </div>
            </div>
    </>
        );
}

export default Register;