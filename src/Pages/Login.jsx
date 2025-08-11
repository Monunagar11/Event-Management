import {useFormik} from 'formik'
import * as yup from "yup"

function Login() {
    const formik = useFormik({
        initialValues:{
            email:"",
            password:""
        },
        validationSchema: yup.object({
            email: yup.string().email("Enter a valid email").required("Email id Required"),
            password:yup.string().required("Password is required")
        }),
        onSubmit:values=>{
            console.log(values);
        }
    })
    return (

        <div className='max-w-7xl max-h-lvh min-w-[350px]  m-auto bg-gray-200 py-6'>
            <div className='w-3xs  rounded-xl bg-white/20 shadow-lg ring-1 ring-black/10 m-auto  p-6 flex flex-col justify-center items-center rounded-xl '>
        <form onSubmit={formik.handleSubmit}>
            <div className='mb-6'>
                <label htmlFor="Email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Email : 
                </label>
                <input type="email" name="email"
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com"
                />
                {formik.errors.email && formik.touched.email?("enter valid email"):null}
            </div>

            <div className="mb-6">
                <label htmlFor="password" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                    Password : 
                </label>
                <input type="password" name="password" 
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
                {formik.errors.password && formik.touched.password}
        
            </div>
        <button type="submit" className='mb-6 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>Submit</button>
        </form>
            <p>Don't Have account <span className='text-red-400 font-bold'>Sign Up</span> here</p>
        
        </div>
    
    </div>

        
    );
}

export default Login;