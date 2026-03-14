import React from 'react'
import './Login.css'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
export default function Login() {
  const{register,handleSubmit}=useForm()
let nav=useNavigate()
  const submitData = (data) => {
    // axios.post('/login',data).then((res)=>{
    //   console.log(res.data)
      let UserMila=res.data
	  let message = res.message

      if(UserMila){
        console.log(UserMila)
        toast.success('Welcome to Dashboard')
        nav('/')
      }
      else{
        toast.warning('user Not found')
      }
    // })
    
  }
  
  return (
    <>
<div className="limiter ">
		<div className="container-login100">
			<div className="wrap-login100">
				<form className="login100-form validate-form" onSubmit={handleSubmit(submitData)}>
					<span className="login100-form-title p-b-43">
						Login to continue
					</span>
					
					
					<div className="wrap-input100 validate-input" data-validate = "Valid email is required: ex@abc.xyz">
						<input className="input100" type="text" name="email"
              {...register('email')}
            />
						<span className="focus-input100"></span>
						<span className="label-input100">Email</span>
					</div>
					
					
					<div className="wrap-input100 validate-input" data-validate="Password is required">
						<input className="input100" type="password" name="pass"
              {...register("password")}
            />
						<span className="focus-input100"></span>
						<span className="label-input100">Password</span>
					</div>

					<div className="flex-sb-m w-full p-t-3 p-b-32">
						<div className="contact100-form-checkbox">
							<input className="input-checkbox100" id="ckb1" type="checkbox" name="remember-me"/>
							<label className="label-checkbox100" htmlFor="ckb1">
								Remember me
							</label>
						</div>

						<div>
							<a href="#" className="txt1">
								Forgot Password?
							</a>
						</div>
					</div>
			

					<div className="container-login100-form-btn">
						<button className="login100-form-btn">
							Login
						</button>
					</div>
					
					 
					<div className="login100-form-social flex-c-m">
						<a href="#" className="login100-form-social-item flex-c-m bg1 m-r-5">
							<i className="fa fa-facebook-f" aria-hidden="true"></i>
						</a>

						<a href="#" className="login100-form-social-item flex-c-m bg2 m-r-5">
							<i className="fa fa-twitter" aria-hidden="true"></i>
						</a>
					</div>
				</form>

				<div className="login100-more" >
				</div>
			</div>
		</div>
	</div>
    </>
  )
}
