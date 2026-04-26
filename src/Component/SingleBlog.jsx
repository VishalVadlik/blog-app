import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { db } from '../Firebase';
import { getDoc, doc, collection } from 'firebase/firestore';
import Navbar from './Navbar';

const SingleBlog = () => {
  const { id } = useParams();
  const [data, setData] = useState({});
  const singledata = doc(db, 'blog', id);

  useEffect(() => {
    const singlefetch = async () => {
      const res = await getDoc(singledata);
      if (res.exists()) {
        setData(res.data());
      }
    };
    singlefetch();
  }, [id]);

  if (!data.Title) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
    <Navbar/>
      <div className="container" style={{ display: 'block', justifyContent: 'center', alignItems: "center" }}>
        <div className="right-data">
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
          <div className="left-img" style={{ display: 'flex', justifyContent: 'center', alignItems: "center" }} >
            <img
              style={{ width: '20%', padding: '20px', height: '290px' }}
              src={data.ImgUrl}
              alt="Mobile img" />

          </div>


          <h3>Title-: {data.Title}</h3>
          <h4>ShortDesc-: {data.ShortDesc}</h4>
          <h4>FullDesc-:{data.FullDesc}</h4>



        </div>
      </div>

    </>
  );
};

export default SingleBlog
