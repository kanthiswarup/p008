import { useState } from 'react'
import './App.css'

export default function App() {
  const [isLoginView, setIsLoginView] = useState(true);
  const IMGURL = import.meta.env.BASE_URL;

  function switchView(){
    setIsLoginView(isLoginView === true ? false : true);
  }
  function tooglepwd(){
    setTooglePassword(tooglePassword === "password" ? "text" : "password");
  }

  return (
    <div className='app'>
      {isLoginView === true &&
        <div className='login-container'>
          <h2>Sign in with email</h2>

          <div className='input-group'>
            <img className='left-icon' src={IMGURL + 'mail.jpeg'} alt='Email Icon'/>
            <input type='email' placeholder='Enter your Email'/>
          </div>

          <div className='input-group'>
            <img className='right-icon' src={IMGURL + 'key.jpeg'} alt='Password Icon'/>
            <input type='password' placeholder='Enter your Password'/>
          </div>
<button>SIGN IN</button><button>Sign in with Google</button>
          <p>Don't have an account? <label onClick={()=>switchView()}>Sign Up</label></p>
        </div>
      }

      {isLoginView === false &&
        <div className='login-container'>
          <h2>Register for a new account</h2>
          <div className='input-group'>
            <img className='left-icon' src={IMGURL + 'profile.jpeg'} alt='profile icon'/>
            <input type='text' placeholder='Enter your Name'/>
          </div>
           <div className='input-group'>
            <img className='left-icon' src={IMGURL + 'phone.jpeg'} alt='phone icon'/>
            <input type='number' placeholder='Enter your phonenumber'/>
          </div>
          <div className='input-group'>
            <img className='left-icon' src={IMGURL + 'mail.jpeg'} alt='Email Icon'/>
            <input type='email' placeholder='Enter your Email'/>
          </div>
          <div className='input-group'>
            <img className='right-icon' src={IMGURL + 'key.jpeg'} alt='Password Icon'/>
            <input type='password' placeholder='Enter your New Password'/>
          </div>
          
          <button>REGISTER</button>
          <p>if you have account already. <label onClick={()=>switchView()}>Sign In</label></p>
        </div>
      }
    </div>
  )
}
