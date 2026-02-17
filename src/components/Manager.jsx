import React from "react"
import { useRef, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import eyeImg from "../assets/eye.png" 
import crosseye from "../assets/cross.png" 

function Manager() {

    const imgref = useRef()
    const passwordref = useRef()
    const [form, setform] = useState({ site:"", username:"", password:"" })
    const [passwordArray, setpasswordArray] = useState([])

    const getPasswords = async()=>{
         let req = await fetch("http://localhost:3000/") 
         let passwords = await req.json();
         setpasswordArray(passwords);       
    }

    const showPassword =()=>{
        // const eyeImg = {eyeImg} 
         
        console.log(imgref.current.src.toString().includes("cross.png") ,"showpassword")
        if(imgref.current.src.toString().includes("eye.png")){
            alert("want to show password")
            imgref.current.src = crosseye 
            passwordref.current.type = "text"
        }

        else{
            imgref.current.src = eyeImg 
            passwordref.current.type = "password"
        }
    }


    useEffect(()=>{
        getPasswords()
        // let  password = localStorage.getItem("password");
    },[]);

    const copytext =(text)=>{
        navigator.clipboard.writeText(text);
        console.log(text)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value})
         if(imgref.current.src.toString().includes(".cross.png")){         
            imgref.current.src = eyeImg 
        }

        // else{
        //     imgref.current.src = eyeImg 
        // }
    }


    const savepassword = async () => {
        await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

        setpasswordArray([ ...passwordArray, {...form, id: uuidv4()}])
        // localStorage.setItem("password", JSON.stringify([...passwordArray,  {...form, id: uuidv4()}]))
        await fetch("http://localhost:3000/",{ method : "POST",headers: {"content-type":"application/json"},body: JSON.stringify({...form, id: uuidv4()})})

        console.log( form,"this is form data")
        console.log(...passwordArray, form , "this is passwordarray data") 
    }


    const deletePassword =async(id)=>{
        console.log("item deleted")
        const updatedArray =passwordArray.filter(item=>item.id!==id);
        setpasswordArray( updatedArray)
        await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })

        // localStorage.setItem("password", JSON.stringify(updatedArray))
    }

    const editPassword =async(id)=>{
        console.log("item edited");
        await fetch("http://localhost:3000/",{method: "PUT", })
        // setform({...passwordArray.filter(item=>item.id===id)[0] , id : id }) 
        setform(...passwordArray.filter(item=>item.id===id)[0]) 
        setpasswordArray(passwordArray.filter(item=>item.id!==id))
    } 

    
    return (

        <>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div class="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
            <div className=" flex justify-center flex-col items-center">
                <h1 className=" text-4xl p-4 "> <span className="text-green-400"> &lt; </span> <span>pass</span>
                    <span className="text-green-400">Op/&gt; </span></h1>
                <p className="">Your Own Password Manager</p>
                <div className="flex flex-col gap-4 p-6 items-center"> 
                    <input value={form.site} placeholder="Enter Your site Name" name="site" onChange={handleChange} className="rounded-full  w-full border p-2 border-green-500" type="text" />
                    <div className="flex gap-4">
                        <input value={form.username} placeholder="Username" name="username" onChange={handleChange} className="rounded-full border p-2 border-green-500" type="text" />
                        <div className="relative">
                            <input ref={passwordref}  value={form.password} placeholder="Password" name="password" onChange={handleChange} className="rounded-full border p-2 border-green-500" type="password" />
                            <span className="absolute right-[9px] top-[8px] cursor-pointer " onClick={showPassword}> <img className="p-1" width={24} src={eyeImg} ref={imgref} alt="" /> </span>
                        </div>
                    </div>
                    <button onClick={savepassword}  className="bg-green-500 px-4 py-3 rounded-full w-fit border-green-900 hover:bg-green-300" >  Save Password</button>
                </div>
            </div>

            <div className="flex flex-col items-center">
                <div className="text-2xl text-bold p-4">Your Password </div>


                {passwordArray.length === 0 && <div>No Password to Show</div>}
                 {passwordArray.length != 0 &&  
                <table className=" table-auto w-[60vw] overflow-hidden border border-black rounded-lg">
                        <thead className="bg-green-600 text-white ">
                            <tr>
                                <th className="text-left py-2 px-4">Site</th>
                                <th className="text-left py-2 px-4" >Username</th>
                                <th className="text-left py-2 px-4" >Password</th>
                                <th className="text-left py-2 px-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-green-100">
                                {passwordArray.map((item,index)=>{
                                    return(

                                        <tr key={index}>
                                            <td className="py-1 border px-4"><a href="{item.site}" target= "_blank">{item.site}</a></td> 
                                            <td className="py-1 border cursor-pointer px-4" onClick={()=>{copytext(item.username)}}> {item.username} </td>
                                            <td className="py-1 border cursor-pointer px-4" onClick={()=>{copytext(item.password)}}>{item.password}</td>
                                            <td className="py-1 border px-4"> 
                                                
                                                <button className="px-4 mx-2 bg-green-400 rounded-full" onClick={()=>editPassword(item.id)}>edit</button> 
                                                <button className="px-4 mx-2 bg-green-500 rounded-full " onClick={()=>deletePassword(item.id)}>delete</button>     
                                                
                                            </td>
                                         </tr> 
                                    )
                                    
                                
                                })} 
                      </tbody>
                </table>
                    
                }

                
            </div>
           
        </>
    )
}

export default Manager

// import React from 'react'
// import { useRef, useState, useEffect } from 'react';
// import { ToastContainer, toast } from 'react-toastify';
// import { v4 as uuidv4 } from 'uuid';
// import 'react-toastify/dist/ReactToastify.css';

// const Manager = () => {
//     const ref = useRef()
//     const passwordRef = useRef()
//     const [form, setform] = useState({ site: "", username: "", password: "" })
//     const [passwordArray, setPasswordArray] = useState([])

//     const getPasswords = async () => {
//         let req = await fetch("http://localhost:3000/")
//         let passwords = await req.json()
//         setPasswordArray(passwords)
//     }


//     useEffect(() => {
//         getPasswords()
//     }, [])


//     const copyText = (text) => {
//         toast('Copied to clipboard!', {
//             position: "top-right",
//             autoClose: 5000,
//             hideProgressBar: false,
//             closeOnClick: true,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//         });
//         navigator.clipboard.writeText(text)
//     }

//     const showPassword = () => {
//         passwordRef.current.type = "text"
//         console.log(ref.current.src)
//         if (ref.current.src.includes("icons/eyecross.png")) {
//             ref.current.src = "icons/eye.png"
//             passwordRef.current.type = "password"
//         }
//         else {
//             passwordRef.current.type = "text"
//             ref.current.src = "icons/eyecross.png"
//         }

//     }

//     const savePassword = async () => {
//         if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

//             // If any such id exists in the db, delete it 
//             await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

//             setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
//             await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })

//             // Otherwise clear the form and show toast
//             setform({ site: "", username: "", password: "" })
//             toast('Password saved!', {
//                 position: "top-right",
//                 autoClose: 5000,
//                 hideProgressBar: false,
//                 closeOnClick: true,
//                 pauseOnHover: true,
//                 draggable: true,
//                 progress: undefined,
//                 theme: "dark",
//             });
//         }
//         else {
//             toast('Error: Password not saved!');
//         }

//     }

//     const deletePassword = async (id) => {
//         console.log("Deleting password with id ", id)
//         let c = confirm("Do you really want to delete this password?")
//         if (c) {
//             setPasswordArray(passwordArray.filter(item => item.id !== id))
            
//             await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })

//             toast('Password Deleted!', {
//                 position: "top-right",
//                 autoClose: 5000,
//                 hideProgressBar: false,
//                 closeOnClick: true, 
//                 draggable: true,
//                 progress: undefined,
//                 theme: "dark",
//             });
//         }

//     }

//     const editPassword = (id) => {
//         setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
//         setPasswordArray(passwordArray.filter(item => item.id !== id))
//     }


//     const handleChange = (e) => {
//         setform({ ...form, [e.target.name]: e.target.value })
//     }


//     return (
//         <>
//             <ToastContainer />
//             <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>
//             <div className=" p-3 md:mycontainer min-h-[88.2vh] ">
//                 <h1 className='text-4xl text font-bold text-center'>
//                     <span className='text-green-500'> &lt;</span>

//                     <span>Pass</span><span className='text-green-500'>OP/&gt;</span>

//                 </h1>
//                 <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>

//                 <div className="flex flex-col p-4 text-black gap-8 items-center">
//                     <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
//                     <div className="flex flex-col md:flex-row w-full justify-between gap-8">
//                         <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />
//                         <div className="relative">
//                             <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
//                             <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}>
//                                 <img ref={ref} className='p-1' width={26} src="icons/eye.png" alt="eye" />
//                             </span>
//                         </div>

//                     </div>
//                     <button onClick={savePassword} className='flex justify-center items-center gap-2 bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900'>
//                         <lord-icon
//                             src="https://cdn.lordicon.com/jgnvfzqg.json"
//                             trigger="hover" >
//                         </lord-icon>
//                         Save</button>
//                 </div>

//                 <div className="passwords">
//                     <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
//                     {passwordArray.length === 0 && <div> No passwords to show</div>}
//                     {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-10">
//                         <thead className='bg-green-800 text-white'>
//                             <tr>
//                                 <th className='py-2'>Site</th>
//                                 <th className='py-2'>Username</th>
//                                 <th className='py-2'>Password</th>
//                                 <th className='py-2'>Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody className='bg-green-100'>
//                             {passwordArray.map((item, index) => {
//                                 return <tr key={index}>
//                                     <td className='py-2 border border-white text-center'>
//                                         <div className='flex items-center justify-center '>
//                                             <a href={item.site} target='_blank'>{item.site}</a>
//                                             <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
//                                                 <lord-icon
//                                                     style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
//                                                     src="https://cdn.lordicon.com/iykgtsbt.json"
//                                                     trigger="hover" >
//                                                 </lord-icon>
//                                             </div>
//                                         </div>
//                                     </td>
//                                     <td className='py-2 border border-white text-center'>
//                                         <div className='flex items-center justify-center '>
//                                             <span>{item.username}</span>
//                                             <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
//                                                 <lord-icon
//                                                     style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
//                                                     src="https://cdn.lordicon.com/iykgtsbt.json"
//                                                     trigger="hover" >
//                                                 </lord-icon>
//                                             </div>
//                                         </div>
//                                     </td>
//                                     <td className='py-2 border border-white text-center'>
//                                         <div className='flex items-center justify-center '>
//                                             <span>{"*".repeat(item.password.length)}</span>
//                                             <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
//                                                 <lord-icon
//                                                     style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
//                                                     src="https://cdn.lordicon.com/iykgtsbt.json"
//                                                     trigger="hover" >
//                                                 </lord-icon>
//                                             </div>
//                                         </div>
//                                     </td>
//                                     <td className='justify-center py-2 border border-white text-center'>
//                                         <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
//                                             <lord-icon
//                                                 src="https://cdn.lordicon.com/gwlusjdu.json"
//                                                 trigger="hover"
//                                                 style={{ "width": "25px", "height": "25px" }}>
//                                             </lord-icon>
//                                         </span>
//                                         <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
//                                             <lord-icon
//                                                 src="https://cdn.lordicon.com/skkahier.json"
//                                                 trigger="hover"
//                                                 style={{ "width": "25px", "height": "25px" }}>
//                                             </lord-icon>
//                                         </span>
//                                     </td>
//                                 </tr>
//                             })}
//                         </tbody>
//                     </table>}
//                 </div>
//             </div>

//         </>
//     )
// }

// export default Manager