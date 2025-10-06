import { Spin } from 'antd';
import axios from 'axios';
import React, { type FormEvent } from 'react'

export default function Signup() {
     async function signUpHandle(e: FormEvent){
        e.preventDefault();
        console.log("in event");

        let data = {
            displayName : (e.target as any).displayName.value,
            email : (e.target as any).email.value,
            password : (e.target as any).password.value,
            isAdmin: false,
        }

        console.log("data", data);
        axios.post("http://localhost:3000/users", data)
        .then(res=>{
            console.log("thanh cong", res);
        }).catch(err=>{
            console.log("err", err);
        })
        
    }


  return (
    <div>
        <h1>Sign up</h1>
        <form onSubmit={(e)=>{
            signUpHandle(e)
        }}>
            <input type="text" required placeholder='displayName' name='displayName'/>
            <input type="email" required placeholder='email' name='email'/>
            <input type="password" required placeholder='password' name='password'/>
            <button className='btn_auth'>
                Dang ky
                {/* <div className='btn_loading'>
                    <Spin/>
                </div> */}
            </button>

        </form>
    </div>
  )
}
