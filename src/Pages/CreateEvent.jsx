import {useFormik} from 'formik'
import * as yup from "yup"

function CreateEvent() {
    const formik = useFormik({
                initialValues:{
                    host_id:"123",
                    title:"",
                    discription:"",
                    location:"",
                    time:"",
                    capacity:"",
                    price:"",

                },
                validationSchema: yup.object({
                    title: yup.string().required(),
                    discription: yup.string().required(),
                    location: yup.string().required(),
                    time: yup.date().required(),
                    capacity: yup.number().required(),
                    price: yup.number().required()
                }),
                onSubmit:values=>{
                    console.log(values);
                }
            })
            return (
        
            <div className='max-w-7xl max-h-lvh min-w-[350px]  m-auto bg-gray-200 py-6'>
                <div className='min-w-3xs max-w-2xl rounded-xl bg-white/20 shadow-lg ring-1 ring-black/10 m-auto  p-6 flex flex-col justify-center items-center rounded-xl'>
                <form onSubmit={formik.handleSubmit}>
                    <div className='mb-5 '>
                        <label htmlFor="title" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            title: 
                        </label>
                        <input type="text" name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.title && formik.touched.title}
                    </div>
                    <div className='mb-5'>
                        <label htmlFor="discription" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            discription : 
                        </label>
                        <input type="discription" name="discription"
                            value={formik.values.discription}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.discription && formik.touched.discription}
                    </div>
        
                    <div className='mb-5 '>
                        <label htmlFor="location" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            Location : 
                        </label>
                        <input type="text" name="location" 
                        value={formik.values.location}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.location && formik.touched.location}
                    </div>
                    <div className='mb-5 '>
                        <label htmlFor="Time" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            Time : 
                        </label>
                        <input type="text" name="time" 
                        value={formik.values.time}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.Time && formik.touched.Time}
                    </div>
                    <div className='mb-5 '>
                        <label htmlFor="capacity" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            Capacity : 
                        </label>
                        <input type="number" name="capacity" 
                        value={formik.values.capacity}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.capacity && formik.touched.capacity}
                    </div>
                    <div className='mb-5 '>
                        <label htmlFor="price" className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
                            Price : 
                        </label>
                        <input type="number" name="price" 
                        value={formik.values.price}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className='shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5'

                        />
                        {formik.errors.price && formik.touched.price}
                    </div>
                <button type="submit" className='mb-5 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center'>Create Event</button>

                </form>
                </div>
            </div>
            );
    }

export default CreateEvent;