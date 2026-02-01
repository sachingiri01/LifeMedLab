import React, { useState ,useEffect} from 'react';
import {getcookies} from "../../../cookie_utilites";
import { useNavigate,Link } from 'react-router-dom';
const App = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [newHeading, setNewHeading] = useState('');
  const cookie = getcookies('User');
  const nevigate=useNavigate();
  const getdata=async()=>{
    
    if(!cookie) nevigate('/login');
    else{
        let res = await fetch(`http://localhost:3000/comment?email=${cookie.email}`);
        let data=await res.json();
        setComments(data);
    }
  }
  useEffect( () => {
   getdata(); 
  }, []);
  
  


  const handlePostComment = async() => {
    if (newComment.trim() !== '' && newHeading.trim() !== '') {
      const commentObject = { heading: newHeading, content: newComment };
      console.log(newHeading);
      const newi = {
        like: { length: 0 },
        post: {
            content: newComment,
            heading: newHeading
        }
    };
    
      setComments([...comments, newi]);
      console.log(newi.post.heading);
      let res=  fetch(`http://localhost:3000/comment?email=${cookie.email}&name=${cookie.name}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...commentObject})});
      setNewComment('');
      setNewHeading('');
      
    }
  };

  const handleDeleteComment = async(index) => {
      const updatedComments = comments.filter((_, i) => i !== index);
      setComments(updatedComments);
    console.log(comments[index]);
    let res=  fetch(`http://localhost:3000/comment/delete?email=${cookie.email}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(comments[index])});
  };

  return (
    <div className="min-h-screen bg-green-50 p-4 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-4">
            <img
              className="w-16 h-16 rounded-full"
              src="https://via.placeholder.com/150"
              alt="User profile"
            />
            <div>
              <h2 className="text-xl font-bold text-green-600">{cookie.name}</h2>
              <p className="text-gray-600">@life_{cookie.name}_medlabs</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-gray-700">Bio: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vel libero at felis dapibus gravida.</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
         <div className='flex justify-between items-center '>
         <h2 className="text-2xl font-bold text-green-600 mb-4">Comments</h2>
        <Link to={`/posts/${cookie.name}`}>  <button className='bg-green-500 px-2 py-2 hover:bg-green-600 font-semibold text-xl text-white rounded-lg'>View posts</button></Link>
         </div>
          <div className="mb-4">
            <div className='py-3 flex flex-col gap-2'>
              <input
                type="text"
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="Enter heading..."
                value={newHeading}
                onChange={(e) => setNewHeading(e.target.value)}
              />
            </div>
            <textarea
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              rows="4"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg font-serif hover:bg-green-700"
              onClick={handlePostComment}
            >
              Post Comment
            </button>
          </div>
          <div>
            {comments.length === 0 ? (
              <p className="text-gray-500">No comments yet.</p>
            ) : (
              <ul className="space-y-2">
                {comments.reverse(true).map((comment, index) => (
                   
                     <>
                    <li key={index} className="bg-green-100 p-4 rounded-lg flex flex-col">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-green-800">{comment.post.heading}</h3>
                      <div className='flex gap-1'>
                      <button
                        className="text-white hover:text-red-800 bg-red-500 px-2 py-1 h-8 text-nowrap rounded-xl "
                        onClick={() => handleDeleteComment(index)}>
                        Delete
                      </button>
                      <button className="text-white hover:text-red-800 bg-red-500 px-2 py-1 rounded-xl h-8 text-nowrap">{comment.like.length} Like</button>
                      </div>
                    </div>
                    <p className="text-gray-700 mt-2">{comment.post.content}</p>
                  </li>
                         </>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
