// import "./App.css"
// import './Speechly.css'
// const axios = require('axios');

import 'regenerator-runtime/runtime'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import useClipboard from "react-use-clipboard";
import { useEffect, useState } from "react";
import Items from '../../components/product/Items';
import SoundAnimation from '../../components/voice/SoundAnimation';
import { async } from 'regenerator-runtime';
import axios from 'axios';

const Speechly = ({ toprateslaes: { items } }) => {
    // const iconStyle={
    //     filter:"invert(1)"
    // }
    const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();
    // const [search,setSearch]=useState(transcript)
    const [query, setQuery] = useState("");
    const [textToCopy, setTextToCopy] = useState();
    const [filteredItems, setFiteredItems] = useState([])
    // const [textareaValue,setTextareaValue]=useState('')
    // const [isCopied, setCopied] = useClipboard(textToCopy, {
    // successDuration:1000
    // });

    useEffect(() => {
        const filtered = items.filter((item) =>
            (item.title || item.color).toLowerCase().includes(query.toLowerCase())
        );
        setFiteredItems(filtered)
        setQuery(transcript.trim())
    }, [transcript])
    const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-PAK' });

    if (!browserSupportsSpeechRecognition) {
        return null
    }
    // const filterCriteria = {
    //     color: 'blue',
    //     title: 'shirt'
    //   };
    //     const filteredItems = items.filter((item) =>
    //     item.title.toLowerCase().includes(query.toLowerCase())
    //   );
    // const filteredItems = items.filter((item) => {
    // if(query==''){
    //     return item;
    // }  else if(item.title.toLowerCase().includes(query.toLowerCase())){
    //     return item;
    // }  
    // })
    let words = transcript.split(' ')
    // const handleTextareaChange = (e) => {
    //     setTextareaValue(e.target.value);
    //   };
    // const handleInputChange = (e) => {
    //     setQuery(e.target.value);
    //   };
    //   const handleTextAreaClick = () => {
    //     setTextToCopy(transcript);
    //   };


    // try {
    // 	const response = await fetch(url, options);
    // 	const result = await response.text();
    // 	console.log(result);
    // } catch (error) {
    // 	console.error(error);
    // }
    // useEffect(()=>{
    // fetch('https://real-time-product-search.p.rapidapi.com/search?q=Nike%20shoes&country=us&language=en',
    //     fetch('https://api.escuelajs.co/api/v1/products')
    //     // {
    //     //     method: 'GET',
    //     //     // headers: {
    //     //     //     'X-RapidAPI-Key': 'bd864578f8mshaf369693cb5132ep18dd7cjsn2b1a4496fa21',
    //     //     //     'X-RapidAPI-Host': 'real-time-product-search.p.rapidapi.com'
    //     //     // }
    //     // }
    //     .then(res=>{
    //         console.log(res.json())
    //         // console.log(res.text())
    //     }).catch(err=>{
    //         console.log(err)
    //     })

    // },[])
    return (
        <>
            <div className="container text-center pt-32">
                <h2 className='font-bold text-3xl'>Search the products with your voice</h2>
                <br />
                {/* <p>A React hook that converts speech from the microphone to text and makes it available to your React
                    components.</p> */}

                {/* <textarea className="main-content" onClick={() =>  setTextToCopy(transcript)} */}
                <div className='mx-auto w-[95%] h-[50%]'>

                    {transcript && <textarea className={`main-content outline-none resize-none text-xl font-extrabold ${words % +2 !== 0 ? 'text-blue-400' : 'text-white'}  px-2 bg-black mb-4 p-1 w-[100%] h-[20%] `}
                        // onChange={(e)=>setQuery(e.target.value.trim())}
                        //   onChange={handleInputChange}

                        // {
                        //     ...words.map((word,index)=>{
                        //         const mystyle = index % 2 === 0 ? { color: 'white' } : { color: 'blue' };
                        //         return(
                        //             <span style={mystyle} key={index}>{word}</span>
                        //         )
                        //     })
                        // }
                        value={words.join(' ')}
                    >

                    </textarea>
                    }
                </div>
                {/* {transcript} */}
                {/* <textarea
          className="main-content"
          onClick={handleTextAreaClick}
          value={transcript}
          onChange={handleInputChange}
          readOnly
        /> */}

                <div className="btn-style gap-5 flex justify-center md:flex-wrap">

                    {/* <button onClick={setCopied} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>
                        {isCopied ? 'Copied!' : 'Copy to clipboard'}
                    </button> */}
                    {/* <button  onClick={startListening} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>Start Listening</button> */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-white cursor-pointer bg-blue-500 rounded-full p-2" onClick={startListening}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                    </svg>

                    {/* <button onClick={SpeechRecognition.stopListening} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>Stop Listening</button> */}
                    <img src="microphone-slash.webp" alt="" className='w-16 h-16 text-white bg-blue-500    rounded-full p-2 invert cursor-pointer' onClick={SpeechRecognition.stopListening} />
                </div>
                {/* <ul>
                    {
                        items.map((items)=>{
                            return(
                     items.filter((item)=>{
return(

                        
                        item.title.toLowerCase().includes(query).map((item)=>{
                            return(
                                <Items
                                    key={item.title}
                                />
                            )
                        })
)
                        })   
                            )}
                        )
                    }
                </ul> */}
                <ul className='grid grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 items-center gap-4 p-8'>
                    {/* {filteredItems.map((item) => (
            <Items key={item.id} {...item} {...item.title} {...item.text} {...item.price} {...item.img} />
          ))} */}
                    {filteredItems.map((item) => (
                        <div className="slide-in-elliptic-top-fwd">

                            <Items key={item.id} {...item} />
                        </div>
                    ))}
                </ul>

            </div>

        </>
    );
};

export default Speechly;