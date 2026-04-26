import React from 'react'
import { getAuth } from 'firebase/auth'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();


  const logOut = () => {
    auth.signOut();
    toast.success('✅ Logout successfully ', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });

    setTimeout(() => {
      navigate('/')
    }, 2000);


  }

  const auth = getAuth();
  // console.log(getAuth());
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className='d-flex bg-primary justify-content-between'>
        <div className='user-content d-flex justify-content-center align-items-center p-1'>
          <img style={{ height: '80px', borderRadius: '50%' }} src={auth.currentUser.photoURL} alt='User Img' />
          <h2 style={{ margin: '10px' }}>{auth.currentUser.displayName}</h2>
        </div>
        <div className="email d-flex justify-content-center align-items-center">

          {(location.pathname === '/blog') && (<Link to={'/addblog'} className='btn btn-warning' style={{ margin: '10px' }}>Addblog</Link>)}
          {(location.pathname !== '/blog') && (<Link to={'/blog'} className='btn btn-warning' style={{ margin: '10px' }}>BackToBlog</Link>)}
          <h3>{auth.currentUser.email}</h3>

          <button onClick={logOut} className='btn btn-danger' style={{ margin: '10px' }}>Logut</button>
        </div>
      </div>

    </>
  )
}

export default Navbar
