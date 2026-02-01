import React from "react";
import { Link,useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { getcookies } from "../../../cookie_utilites";
import { FaHeart, FaComment } from "react-icons/fa";



const ProfilePage = () => {
  const cookie = getcookies("User");
  const [post_data, setpost_data] = useState([]);
  const [user_post, setuser_post] = useState([]);
  const [showComment, setShowComment] = useState(false);
  const nevigate=useNavigate();
  const com = useRef(null);
  const [ch, setch] = useState(false);
  const [like, setlike] = useState(true);
  let orderPosts = [];
  let user_order = [];


  const getdata = async () => {
    if (!cookie) nevigate("/login");
    else {
      let res = await fetch(`http://localhost:3000/all_posts`);
      let res_personal = await fetch(
        `http://localhost:3000/user_post?email=${cookie.email}&name=${cookie.name}`
      );
      let data = await res.json();
      let user_data = await res_personal.json();

      setpost_data(data);
      setuser_post(user_data);
    }
  };
  useEffect(() => {
    getdata();
  }, [ch]);

  const make_array = (this_array, this_new_array) => {
    this_array.forEach((item) => {
      if(item){
      let name = item.name;
      let email = item.email;

      item.posts.forEach((epost) => {

        // console.log(epost);
        let post_each = {
          name: name,
          email: email,
          post: epost.post,
          like: epost.like,
          comment: epost.comment,
        };

        this_new_array.push(post_each);
      });
    }
    });
  };

  make_array(post_data, orderPosts);
  make_array(user_post, user_order);
  const handleCommentToggle = () => {
    setShowComment(!showComment);
  };
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  useEffect(() => {
    orderPosts = shuffleArray(orderPosts);
  }, [])
  
  const nevigatecomment=()=>{
    nevigate(`/blog/${cookie.name}`);
  }
  const check_like = (datap, email) => {
    if (datap.like.includes(email)) {
      setlike(true);
      datap.like = datap.like.filter((item) => item !== email);
      return true;
    } else {
      setlike(false);
      datap.like.push(email);
      return false;
    }
  };

  const handlecomment = () => {
    // console.log("comment");
  };
  const make_post = (item) => {
    const handlelike = async (item) => {
      check_like(item, cookie.email);

      let res = fetch(
        `http://localhost:3000/like?email=${cookie.email}&name=${cookie.name}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...item }),
        }
      );
      getdata();
    };
  

    return (
      <div className="border border-green-500 bg-green-200 p-3 my-2 hover:border-2 w-auto hover:bg-green-300 rounded-lg text-wrap">
        <p className="w-full font-serif text-lg mb-2 ">@life_{item.name}_medlabs</p>
        <div className="text-wrap flex-col">
          <p className=" text-gray-600 font-bold ">{item.post.heading}</p>
          <p className="text-gray-600 mb-2 text-wrap">{item.post.content}</p>
        </div>
        <div className="flex items-center justify-around">
          <div className="flex items-center">
            <FaHeart
              className="text-green-500 cursor-pointer mr-2 hover:invert"
              onClick={() => handlelike(item)}
            />
            <p className="text-gray-500">
              {item.like.length}{" "}
              {item.like.includes(cookie.email) ? "unlike" : "like"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            {" "}
            <FaComment
              className="text-blue-500 hover:invert cursor-pointer"
              onClick={() => handleCommentToggle(item)}
            />
            <p className="text-gray-500"> {item.comment.length} comments </p>
            {/* <div ref={com} style={{display:showComment?'block':'none'}} className="">
           <textarea  onClick={handlecomment} placeholder="Add your comment here..."></textarea>
          </div>  */}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-2 max-[500px]:grid-cols-1 justify-center">
    
      <div className="p-8">
        <div className="flex items-center mb-4 text-wrap">
        <img
              className="w-16 h-16 rounded-full"
              src="https://via.placeholder.com/150"
              alt="User profile"
            />
          <div className="ml-4 text-wrap">
            <h1 className="text-2xl font-bold">{cookie.name}</h1>
            <p className="text-gray-600">@life_{cookie.name}_medlabs</p>
          </div>
        </div>
        <p className="text-lg mb-5  max-w-[600px]">
          Bio: Working as medical lab profession in this company since the
          establisment year .
        </p>
        <button className="py-2 text-white font-semibold text-lg px-2 bg-green-500 rounded-xl hover:bg-green-600 mb-3" onClick={nevigatecomment} >Add comment here...</button>

        <div className=" grid grid-cols-2 gap-3 max-[1000px]:grid-cols-1 bg-green-100 rounded-lg py-2 px-2">{
            user_order.length<=0? <p className="text-gray-600">No post yet</p>: user_order.map((item) => make_post(item))
            }</div>
      </div>

      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">See Others' Posts</h2>

        <div className=" grid grid-cols-2 gap-3 max-[1000px]:grid-cols-1">{
            orderPosts.length<=0? <p className="text-gray-600">No post yet</p>:orderPosts.map((item) => make_post(item))}</div>
      </div>
    </div>
  );
};

export default ProfilePage;
