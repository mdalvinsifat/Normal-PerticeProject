import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import auth from '../../Firebase.config';

const Register = () => {

    const [ email , setEmail] = useState("")
    const [ password , setPassword] = useState("")


    const handleSubmite = async(e) =>{
        e.preventDefault()
        try {
            
            const res = await createUserWithEmailAndPassword(auth, email, password)
            alert("register Successfully")
            console.log(res)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">


            <form    className="bg-white p-8 rounded-xl shadow-lg w-96" onSubmit={handleSubmite}>

                <input type="text" placeholder=' Enter the Name'       className="w-full mb-4 p-2 border rounded"/>

                <input type="email" placeholder='Enter the Email'       className="w-full mb-4 p-2 border rounded"
                 onChange={(e) => setEmail(e.target.value)} 
                 
                 
                 />

                <input type="password" placeholder='Enter The Password'      className="w-full mb-4 p-2 border rounded"
                    onChange={(e) => setPassword(e.target.value)} 
                />

                <button className="w-full bg-blue-600 text-white py-2 rounded"> Register </button>
            </form>
            
        </div>
    );
};

export default Register;