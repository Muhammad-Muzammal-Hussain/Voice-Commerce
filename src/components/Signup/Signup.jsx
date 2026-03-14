import React from 'react'
import './Signup.css'
import { toast } from "react-toastify"
// import axios from "axios";
import { useForm } from "react-hook-form";

import { Link, useNavigate } from 'react-router-dom'
export default function Signup() {
	const nav=useNavigate()
	const {register,handleSubmit}=useForm()
const submitdata = (data) => {
	console.log(data)
	// axios.post('/signup',data).then((res)=>{
		toast.success("User Created Successfully");
		nav("/login");
	// })
  
}

  return (
    <>
     <div className="main-w3layouts wrapper bg-theme pt-20">
		<h1 className='text-3xl text-white text-center font-medium space-x-1'> SignUp Form</h1 >
		<div className="main-agileinfo">
			<div className="agileits-top">
				<form onSubmit={handleSubmit(submitdata)} method="post">
					<input className="text" type="text" 
					{...register('name')}
					name="Username" placeholder="Username"/>
                     <span className='myplaceholders'>
                    Enter your Name

                     </span>
					<input className="text email" type="email" name="email" 
					{...register('email')}
					placeholder="Email"/>
                    <span className='myplaceholders'>
                    Enter your Email

                     </span>
					<input className="text" type="password" 
					{...register('password')}
					name="password" 
					placeholder="Password"/>
                    <span className='myplaceholders-last'>
                    Enter your Password

                     </span>
					
					<div className="wthree-text">
						<label className="anim">
							<input type="checkbox" className="checkbox bg-theme"/>
							<span>I Agree To The Terms & Conditions</span>
						</label>
						<div className="clear"> </div>
					</div>
                    

					<input type="submit" className='bg-theme hover:bg-white' value="SIGNUP"/>
                    
				</form>
				<p>Don't have an Account? <Link to="/login"> Login Now!</Link></p>
			</div>
		</div>
		<div className="colorlibcopy-agile">
		</div>
		<ul className="colorlib-bubbles">
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
			<li></li>
		</ul>
	</div> 
    </>
  )
}
