import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { db } from '../Firebase'
import { getAuth } from 'firebase/auth'
import { onSnapshot, collection, doc, deleteDoc } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Blog = () => {
  const auth = getAuth();

  const collRef = collection(db, 'blog');

  const [data, setData] = useState([]);

  useEffect(() => {
    const getdata = () => {
      onSnapshot(collRef, (snapshot) => {
        setData(snapshot.docs.map((doc) => ({

          ...doc.data(), id: doc.id

        })))
      })
    }
    getdata();
    console.log(data)
  }, []);

  const deletData = async (id) => {
    alert("Document will deleted forever..!")
    const data = doc(db, "blog", id)
    await deleteDoc(data);
    toast.success('🚫 Blog has been deleted ', {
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
      <Navbar />
      {
        data.map((data) => {
          return (

            <div className="container d-flex justify-content-center align-items-center flex-column m-2">

              <div className="container">
                <div className="user-content d-flex justify-content-center align-items-center p-2">
                  <img
                    style={{ height: '80px', borderRadius: '50%' }}
                    src={data.authoImg}
                    alt="User Img"
                  />
                  <h3 style={{ margin: '0px', padding: '10px' }}>
                    {data.authorName}
                  </h3>
                </div>
              </div>

              <div className="card mb-3 bg-secondary" style={{ maxWidth: '700px', padding: '10px' }}>
                <div className="row g-0">

                  <div className="col-md-4 d-flex justify-content-center align-items-center ">
                    <img
                      src={data.ImgUrl}
                      className="img-fluid rounded-start"
                      alt="phone img"
                      style={{ width: '70%' }}
                    />
                  </div>

                  <div className="col-md-8">
                    <div className="card-body text-white text-center">
                      <h2 className="card-title">{data.Title}</h2>
                      <h4 className="card-text">
                        {data.ShortDesc}
                      </h4>
                      <p className="card-text">
                        <small className="text-body-secondary">Last updated 3 mins ago</small>
                      </p>

                      <Link to={`/blog/${data.id}`} className="btn btn-primary mx-3">View More</Link>

                      <button
                        onClick={() => deletData(data.id)}
                        className="btn btn-danger">Delete</button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )
        })
      }

    </>
  )
}

export default Blog
