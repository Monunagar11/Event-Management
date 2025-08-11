import { useFormik } from "formik";
import * as yup from "yup"
function RSVP() {
    const formik = useFormik({
        initialValues:{
            name:"",
            email:"",
            phoneno:"",
            attending:0,
            isAttending:""
        },
        validationSchema: yup.object({
            name: yup.string().required(),
            email: yup.string().email("Enter a valid schema").required(),
            phoneno: yup.number().required(),
            attending: yup.number().required(),
            isAttending: yup.string().required(),
        }),
        onSubmit: values=>{
            console.log(values);
        }

    });

    return (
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
                    <label htmlFor="email" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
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
                    <label htmlFor="phoneno" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Phone No : 
                    </label>
                    <input type="number" name="phoneno" 
                    value={formik.values.phoneno}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                    />
                    {formik.errors.phoneno && formik.touched.phoneno}
                </div>
                <div className='mb-5 w-2xs '>
                    <label htmlFor="attending" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Attending : 
                    </label>
                    <input type="number" name="attending" 
                    value={formik.values.attending}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'
                    />
                    {formik.errors.attending && formik.touched.attending}
                </div>
                <div className='mb-5 w-2xs '>
                    <label htmlFor="isAttending" className='block text-nowrap mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                        Are you Attenting : 
                    </label>
                    <select name="isAttending" id="" 
                    value={formik.values.isAttending}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs text-center bg-gray-50 border border-gray-300 text-gray-900 text-sm font-bold rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'>
                        <option value="Yes" >Yes</option>
                        <option value="Maybe">Maybe</option>
                        <option value="No">No</option>
                    </select>
                    {formik.errors.isAttending && formik.touched.isAttending}
                </div>
                <button type="submit" className='mb-5 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center'>Submit</button>
            </form>
                <p>Already have account <span className='text-red-400'>Sign Up</span> here</p>
                </div>
            </div>
    );
}

export default RSVP;