import React, { useState } from 'react'
import Navbar from './Navbar'
import { db } from '../Firebase'
import { addDoc, collection } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast,Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddBlog = () => {
  const navigate = useNavigate();
  const auth = getAuth();
  const [formdata, setFormdata] = useState({
    Title: '',
    ShortDesc: '',
    FullDesc: '',
    ImgUrl: '',
    authorName: auth.currentUser?.displayName,
    authoImg: auth.currentUser?.photoURL,
  })
  const handelChange = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value })
    // console.log(formdata.Title)
  }
  const formRef = collection(db, 'blog');

  const submitHandler = async (e) => {
    e.preventDefault();
    console.log('button click')
    try {
      await addDoc(formRef, formdata);
      console.log("✅ Data submitted");
         toast.success('🎯New post dropped..!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    } catch (error) {
      console.error("❌ Error:", error);
    }
      setTimeout(() => {
      navigate('/blog')
    },5000);


  }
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
        theme="dark"
        transition={Bounce}
      />
      <div>
        <Navbar />
        <div className="container" style={{ width: '40%', marginTop: '10px' }}>
          <form onSubmit={submitHandler} >
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label" >Title</label>
              <input
                value={formdata.Title}
                name='Title'
                onChange={handelChange}
                type="text"
                required
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp" />
              <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">Short Description</label>
              <input
                value={formdata.ShortDesc}
                name='ShortDesc'
                onChange={handelChange}
                type="text"
                required
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp" />
              <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="exampleFormControlTextarea1" className="form-label">Full Description</label>
              <textarea
                value={formdata.FullDesc}
                name='FullDesc'
                onChange={handelChange}

                className="form-control"
                id="exampleFormControlTextarea1"
                rows="3"></textarea>
            </div>

            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">Img Url</label>
              <input
                value={formdata.ImgUrl}
                name='ImgUrl'
                onChange={handelChange}
                type="url"
                required
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp" />
              <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
            </div>


            <button type="submit" className="btn btn-primary">AddBlog</button>
          </form>
        </div>
      </div>


    </>
  )
}

export default AddBlog
